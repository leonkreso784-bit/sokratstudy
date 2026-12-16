-- Schema 2: invite codes for the closed beta. Only the SHA-256 of a code is stored, so a database leak reveals no codes.
-- label is a pseudonymous tag such as 'veleri-01', never a person's name (the schema promises no names).
CREATE TABLE IF NOT EXISTS invite (
  code_hash text PRIMARY KEY,
  label text NOT NULL,
  max_uses integer NOT NULL DEFAULT 1,
  uses integer NOT NULL DEFAULT 0,
  revoked boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now()
);
-- Nullable: accounts made before the beta have no invite and keep working.
ALTER TABLE account ADD COLUMN IF NOT EXISTS invite_hash text REFERENCES invite(code_hash);
