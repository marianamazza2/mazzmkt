// Daily job (Vercel Cron, vercel.json) that sends emails 2, 3 and 4 of the auditor sequence.
// Email 1 (the report) is sent by api/auditor.ts right after the analysis.
//
// Who gets them: only contacts who ticked the commercial box (comercial = true), who have not
// unsubscribed (unsubscribed_at) and whose sequence was not stopped by hand (sequence_stopped:
// Mariana sets it in Supabase when someone replies or books a call). If the same email analysed
// several sites, only the most recent analysis continues. Contacts older than 30 days are ignored.
//
// Protected with CRON_SECRET (Vercel sends it as a Bearer token). Without it, nothing runs.

import { sendEmail } from "./_lib/email/send.js";
import { renderSequenceEmail, type SequenceStep } from "./_lib/email/templates.js";
import { unsubscribeUrl } from "./_lib/email/links.js";
import { reportFromStored, siteName, type ContactRow } from "./_lib/email/contacts.js";
import { supabase } from "./_lib/supabase.js";

export const config = { maxDuration: 60 };

// Days after the analysis for each email (decided by Mariana on 23/12/2026)
const DUE_DAYS: Record<2 | 3 | 4, number> = { 2: 2, 3: 6, 4: 10 };
const DAY_MS = 24 * 60 * 60 * 1000;
// The job runs once a day: half a day of slack so "day 2" does not slip to day 3
const SLACK_MS = DAY_MS / 2;
const MAX_PER_RUN = 50;

type Recent = { id: string; email: string; creado_en: string };

export async function GET(request: Request) {
  const secret = process.env.CRON_SECRET;
  if (!secret || request.headers.get("authorization") !== `Bearer ${secret}`) {
    return new Response("Unauthorized", { status: 401 });
  }
  if (!process.env.EMAIL_LINK_SECRET) {
    console.error("email-sequence: EMAIL_LINK_SECRET missing; no commercial emails without an unsubscribe link");
    return Response.json({ sent: 0, error: "no_link_secret" }, { status: 500 });
  }

  const since = new Date(Date.now() - 30 * DAY_MS).toISOString();
  const [candidates, recent] = await Promise.all([
    supabase<ContactRow[]>(
      `auditor_contactos?select=id,creado_en,email,web,comercial,resultado,emails_sent` +
        `&comercial=eq.true&sequence_stopped=eq.false&unsubscribed_at=is.null` +
        `&emails_sent=gte.1&emails_sent=lte.3&creado_en=gte.${since}&order=creado_en.asc`,
    ),
    supabase<Recent[]>(`auditor_contactos?select=id,email,creado_en&creado_en=gte.${since}&order=creado_en.desc`),
  ]);

  // Most recent analysis per email
  const latest = new Map<string, string>();
  for (const r of recent) if (!latest.has(r.email)) latest.set(r.email, r.id);

  let sent = 0;
  let failed = 0;
  for (const c of candidates) {
    if (sent + failed >= MAX_PER_RUN) break;
    if (latest.get(c.email) !== c.id) continue;
    const step = (c.emails_sent + 1) as 2 | 3 | 4;
    if (Date.now() - new Date(c.creado_en).getTime() < DUE_DAYS[step] * DAY_MS - SLACK_MS) continue;
    const report = reportFromStored(c.resultado);
    const link = unsubscribeUrl(c.id);
    if (!report || !link) continue;

    // Claim the step first, so two overlapping runs never send the same email twice
    const claimed = await supabase<unknown[]>(`auditor_contactos?id=eq.${c.id}&emails_sent=eq.${step - 1}`, {
      method: "PATCH",
      body: { emails_sent: step, last_email_at: new Date().toISOString() },
      prefer: "return=representation",
    });
    if (!claimed?.length) continue;

    const email = renderSequenceEmail(step as SequenceStep, report, siteName(report, c.web), link);
    const ok = await sendEmail({ to: c.email, ...email, unsubscribeUrl: link });
    if (ok) {
      sent++;
    } else {
      failed++;
      // Give the step back so tomorrow's run tries again
      await supabase(`auditor_contactos?id=eq.${c.id}&emails_sent=eq.${step}`, {
        method: "PATCH",
        body: { emails_sent: step - 1 },
      }).catch((error) => console.error("email-sequence: could not release step", c.id, error));
    }
  }

  console.log(`email-sequence: ${sent} sent, ${failed} failed, ${candidates.length} candidates`);
  return Response.json({ sent, failed });
}
