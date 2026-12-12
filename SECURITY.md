# Security policy

Sokrat Study is used by real students and stores their accounts and study progress, so we take security reports
seriously and are grateful for them.

## Reporting a vulnerability

**Please don't open a public issue.** Email **[sokrat@sokratstudy.com](mailto:sokrat@sokratstudy.com)** with:

- what you found and where (URL, file, or endpoint),
- how to reproduce it,
- what an attacker could do with it.

You'll get an answer within a few days. Once it's fixed, we're happy to credit you here if you'd like.

Please only test against your own account. Don't access, change or delete other people's data, and don't run
load tests or automated scanners against the live site.

## What's in scope

- The website at [www.sokratstudy.com](https://www.sokratstudy.com) and the code in this repository.
- The database rules (Row-Level Security policies, RPCs) in `supabase/` and the Edge Functions in
  `supabase/functions/`.
- The MCP connector at `www.sokratstudy.com/mcp`.

## How the app is protected

- The browser only ever holds the **public** Supabase key, which is public by design. What any request may read or
  write is decided by **Row-Level Security** in the database, not by the frontend.
- Privileged operations (for example deleting an account) run only in **Edge Functions**, and they take the user's
  identity from the verified token, never from the request body.
- A strict **Content Security Policy** forbids inline scripts, and every external script is pinned with an
  **SRI hash**.
- Everything that comes from content or users is **escaped** before it reaches the page.
