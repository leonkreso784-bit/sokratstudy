/** Accounts unused for 12 months are erased with all their rows (privacy policy, storage limitation). */
export const RETENTION_SQL = `DELETE FROM account WHERE last_seen_at < now() - interval '12 months'`;
