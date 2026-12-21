-- Schema 4: the Sokrat Study account (Supabase Auth, the token's `sub`) as an identity for a Sokrat account.
-- Nullable and unique: old accounts have none until they link; a Study user gets one account.
ALTER TABLE account ADD COLUMN IF NOT EXISTS study_user_id text UNIQUE;
