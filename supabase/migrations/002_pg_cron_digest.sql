-- Optional: Schedule daily 8:00 AM IST (= 02:30 UTC) digest email via pg_cron + pg_net.
-- Replace <PROJECT_REF> and <CRON_SECRET> before running in Supabase SQL Editor.
-- First enable pg_cron and pg_net in Supabase Dashboard -> Database -> Extensions.

/*
select cron.schedule(
  'admissions-daily-digest-8am-ist',
  '30 2 * * *',
  $$
  select
    net.http_post(
      url := 'https://<PROJECT_REF>.supabase.co/functions/v1/daily-digest',
      headers := jsonb_build_object(
        'Content-Type', 'application/json',
        'x-cron-secret', '<CRON_SECRET>'
      ),
      body := '{}'::jsonb
    ) as request_id;
  $$
);
*/
