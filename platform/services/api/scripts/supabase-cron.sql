-- The schedule for the Edge Function sokrat-api (the Worker's cron triggers). Run once per project, after the function
-- answers. Staging: only for a test, then unschedule; nothing there should sync or erase by itself.
-- First put the two values in the Vault, by hand, never in a file:
--   select vault.create_secret('https://<ref>.supabase.co/functions/v1/sokrat-api/internal/cron', 'sokrat_api_cron_url');
--   select vault.create_secret('<INTERNAL_CRON_SECRET>', 'sokrat_api_cron_secret');
-- The secret can only start a run. Database roles can see it while pg_net has the request queued, so it opens nothing else.
CREATE EXTENSION IF NOT EXISTS pg_cron;
CREATE EXTENSION IF NOT EXISTS pg_net;

SELECT cron.schedule(j.name, j.at, format($$
  SELECT net.http_post(
    url := (SELECT decrypted_secret FROM vault.decrypted_secrets WHERE name = 'sokrat_api_cron_url'),
    headers := jsonb_build_object('Content-Type', 'application/json',
      'x-internal-secret', (SELECT decrypted_secret FROM vault.decrypted_secrets WHERE name = 'sokrat_api_cron_secret')),
    body := jsonb_build_object('job', %L)) $$, j.job))
FROM (VALUES ('sokrat-api-sync', '*/15 * * * *', 'sync'), ('sokrat-api-daily', '30 3 * * *', 'daily')) AS j(name, at, job);

-- Off again: SELECT cron.unschedule('sokrat-api-sync'); SELECT cron.unschedule('sokrat-api-daily');
