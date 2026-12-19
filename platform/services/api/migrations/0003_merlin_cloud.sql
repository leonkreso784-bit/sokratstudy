-- Schema 3: cloud Merlin sync (docs/plan/CLOUD-MERLIN.md). Opt-in, read-only, and only for accounts the operator enables
-- (account.merlin_enabled, set with `pnpm invites merlin-enable <label>`).
ALTER TABLE account ADD COLUMN IF NOT EXISTS merlin_enabled boolean NOT NULL DEFAULT false;
-- merlin_link.ciphertext is AES-256-GCM (iv = fresh 96 bits per write, key = Worker secret MERLIN_KEK, additional data
-- binds account_id, kind and year). Plaintext secrets never reach this database. Every row cascades with the account.
CREATE TABLE IF NOT EXISTS merlin_link (
  account_id uuid NOT NULL REFERENCES account(id) ON DELETE CASCADE,
  kind text NOT NULL CHECK (kind IN ('calendar', 'token')),
  year text NOT NULL,
  ciphertext bytea NOT NULL,
  iv bytea NOT NULL,
  -- pending (stored, not synced yet), ok, relogin (Merlin refused the secret: the student reconnects), error
  status text NOT NULL DEFAULT 'pending',
  created_at timestamptz NOT NULL DEFAULT now(),
  last_sync_at timestamptz,
  -- A short machine code (invalidtoken, http, network, backoff), never Merlin text, a URL or a token.
  last_error text,
  -- After a 429/503 from Merlin the cron leaves this account alone until this time.
  next_sync_after timestamptz,
  PRIMARY KEY (account_id, kind, year)
);
CREATE INDEX IF NOT EXISTS merlin_link_sync ON merlin_link(last_sync_at);
-- uid is 'ical:<UID>' for calendar links and 'merlin:<event id>' for the app token, so each source cleans up only its own rows.
-- The key includes year: the same calendar UID can appear in two academic years.
CREATE TABLE IF NOT EXISTS merlin_deadline (
  account_id uuid NOT NULL REFERENCES account(id) ON DELETE CASCADE,
  uid text NOT NULL,
  year text NOT NULL,
  title text NOT NULL,
  course text NOT NULL DEFAULT '',
  due_at timestamptz NOT NULL,
  url text NOT NULL DEFAULT '',
  kind text NOT NULL DEFAULT 'other',
  PRIMARY KEY (account_id, year, uid)
);
CREATE TABLE IF NOT EXISTS merlin_studies (
  account_id uuid NOT NULL REFERENCES account(id) ON DELETE CASCADE,
  year text NOT NULL,
  data jsonb NOT NULL,
  updated_at timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (account_id, year)
);
-- One manual sync per account per 10 minutes: claimed with INSERT ... ON CONFLICT ... WHERE at < now() - 10 minutes.
CREATE TABLE IF NOT EXISTS merlin_sync_lock (
  account_id uuid PRIMARY KEY REFERENCES account(id) ON DELETE CASCADE,
  at timestamptz NOT NULL
);
-- Attempts to connect a calendar link or token (at most 6 per account per hour).
CREATE TABLE IF NOT EXISTS merlin_attempt (
  account_id uuid NOT NULL REFERENCES account(id) ON DELETE CASCADE,
  at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS merlin_attempt_account ON merlin_attempt(account_id, at);
-- Server-issued launch.php passports: only the sha-256 is stored, valid 15 minutes, deleted when used.
CREATE TABLE IF NOT EXISTS merlin_passport (
  passport_hash text PRIMARY KEY,
  account_id uuid NOT NULL REFERENCES account(id) ON DELETE CASCADE,
  expires_at timestamptz NOT NULL
);
CREATE INDEX IF NOT EXISTS merlin_passport_account ON merlin_passport(account_id);
