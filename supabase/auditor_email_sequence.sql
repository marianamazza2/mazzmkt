-- Auditor email sequence (task x2, 23/12/2026). Run once in the Supabase SQL editor,
-- after auditor_contactos.sql and before the code that sends the emails goes live.
--
-- emails_sent: how many emails of the sequence went out (1 = the report, up to 4).
-- last_email_at: when the last one went out.
-- unsubscribed_at: when the person unsubscribed (comercial is also set to false).
-- sequence_stopped: set it to true by hand (Table editor) when someone replies or books a call,
-- so they get no more sequence emails.

alter table public.auditor_contactos
  add column if not exists emails_sent smallint not null default 0,
  add column if not exists last_email_at timestamptz,
  add column if not exists unsubscribed_at timestamptz,
  add column if not exists sequence_stopped boolean not null default false;
