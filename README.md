# Tharwah L&D Hub

Internal workspace for the Learning & Development team at Tharwah Academy.

- `index.html` is the Hub (sign in with a Tharwah email).
- `apply.html` is the public expert registration form. Applicants can only send; they see nothing of the Hub.
- `supabase/schema.sql` creates the database, access rules and file storage.
- `.github/workflows/keepalive.yml` pings the database every 3 days so the free project does not pause.

No client, applicant or team data lives in this repository. All data is in Supabase and protected by row-level security.
