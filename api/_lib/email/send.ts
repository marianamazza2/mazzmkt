// Sends one email through Resend (REST API, no SDK). Domain avisos.mazzmkt.com is verified in Resend.
// Without RESEND_API_KEY (local development) nothing is sent: the email is only logged.

const FROM = "MAZZMKT <hola@avisos.mazzmkt.com>";
const REPLY_TO = "hola@mazzmkt.com";

export type Email = {
  to: string;
  subject: string;
  html: string;
  text: string;
  /** One-click unsubscribe URL (RFC 8058), sent as List-Unsubscribe headers */
  unsubscribeUrl?: string;
};

export async function sendEmail(email: Email): Promise<boolean> {
  const key = process.env.RESEND_API_KEY;
  if (!key) {
    console.log(`email (dry run, no RESEND_API_KEY): "${email.subject}"`);
    return true;
  }
  const headers: Record<string, string> = {};
  if (email.unsubscribeUrl) {
    headers["List-Unsubscribe"] = `<${email.unsubscribeUrl}>`;
    headers["List-Unsubscribe-Post"] = "List-Unsubscribe=One-Click";
  }
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: FROM,
        to: [email.to],
        reply_to: REPLY_TO,
        subject: email.subject,
        html: email.html,
        text: email.text,
        headers,
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) {
      console.error("email: Resend responded", res.status, await res.text().catch(() => ""));
      return false;
    }
    return true;
  } catch (error) {
    console.error("email: could not reach Resend", error);
    return false;
  }
}
