-- Schema 5: "Tvoj termin" (docs/plan/EXAM-SITTING.md). The student's own group, time and room from a "Popis grupa" PDF.
-- data holds only { group, from, to, room, fileName, postedAt, deadlineUid }, or { listPosted, url, fileName, postedAt,
-- deadlineUid } when the list is a scan or does not name the student. The PDF, its text and other students' names are
-- never stored. file_key = sha-256 of (event id + file url + timemodified): each version of a file is read once.
CREATE TABLE IF NOT EXISTS merlin_sitting (
  account_id uuid NOT NULL REFERENCES account(id) ON DELETE CASCADE,
  year text NOT NULL,
  deadline_uid text NOT NULL,
  data jsonb NOT NULL,
  file_key text NOT NULL,
  updated_at timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (account_id, year, deadline_uid)
);
