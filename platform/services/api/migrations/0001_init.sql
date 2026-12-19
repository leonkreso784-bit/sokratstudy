-- Sokrat study backend, schema 1. Pseudonymous: no names, emails, AAI identity or IP addresses.
-- Every row hangs off account with ON DELETE CASCADE, so erasing an account is one DELETE.
CREATE TABLE IF NOT EXISTS account (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at timestamptz NOT NULL DEFAULT now(),
  last_seen_at timestamptz NOT NULL DEFAULT now(),
  recovery_hash text UNIQUE
);
CREATE TABLE IF NOT EXISTS session (
  token_hash text PRIMARY KEY,
  account_id uuid NOT NULL REFERENCES account(id) ON DELETE CASCADE,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS session_account ON session(account_id);
CREATE SEQUENCE IF NOT EXISTS sync_seq;
-- Times from the phone are ISO 8601 UTC strings with milliseconds (Date.toISOString), so text order is time order.
CREATE TABLE IF NOT EXISTS card_state (
  account_id uuid NOT NULL REFERENCES account(id) ON DELETE CASCADE,
  card_id text NOT NULL,
  fsrs text NOT NULL,
  due_at text NOT NULL,
  last_review_at text NOT NULL,
  seq bigint NOT NULL,
  PRIMARY KEY (account_id, card_id)
);
CREATE INDEX IF NOT EXISTS card_state_seq ON card_state(account_id, seq);
CREATE TABLE IF NOT EXISTS review_log (
  account_id uuid NOT NULL REFERENCES account(id) ON DELETE CASCADE,
  uid text NOT NULL,
  card_id text NOT NULL,
  at text NOT NULL,
  rating smallint NOT NULL,
  elapsed_ms integer NOT NULL,
  log text NOT NULL,
  seq bigint NOT NULL,
  PRIMARY KEY (account_id, uid)
);
CREATE INDEX IF NOT EXISTS review_log_seq ON review_log(account_id, seq);
CREATE TABLE IF NOT EXISTS exam (
  account_id uuid NOT NULL REFERENCES account(id) ON DELETE CASCADE,
  course_id text NOT NULL,
  at text,
  updated_at text NOT NULL,
  seq bigint NOT NULL,
  PRIMARY KEY (account_id, course_id)
);
CREATE INDEX IF NOT EXISTS exam_seq ON exam(account_id, seq);
CREATE TABLE IF NOT EXISTS report (
  id bigserial PRIMARY KEY,
  account_id uuid NOT NULL REFERENCES account(id) ON DELETE CASCADE,
  card_id text NOT NULL,
  note text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE TABLE IF NOT EXISTS pro_interest (
  account_id uuid PRIMARY KEY REFERENCES account(id) ON DELETE CASCADE,
  created_at timestamptz NOT NULL DEFAULT now()
);
