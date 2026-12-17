# Tharwah L&D Hub

Internal workspace for the Learning & Development team at Tharwah Academy.

- `index.html` is the Hub (sign in with a Tharwah email).
- `ideas.html` is أثر, the public Ideas Hub for the whole Academy: a Tharwah email only, no password. It is a copy of `index.html`
  (copy it again after every change) and only talks to the database through the functions in `supabase/ideas-public.sql`.
- `apply.html` is the public expert registration form. Applicants can only send; they see nothing of the Hub.
- `supabase/schema.sql` creates the database, access rules and file storage.
- `.github/workflows/keepalive.yml` pings the database every 3 days so the free project does not pause.

No client, applicant or team data lives in this repository. All data is in Supabase and protected by row-level security.

## Demo version (no sign-in)

`demo.html` is a public demo with invented sample data only. It never talks to the database:
changes stay in the visitor's own browser, and the reset button (top right) restores the samples.
The eye icon switches between the roles (Team lead, Team member, Management, Other team) and opens the
candidate form in demo mode (`apply.html?demo=1`), where nothing is submitted.

`demo.html` is `index.html` with the Supabase script replaced by:

```html
<script>window.HUB_DEMO=true</script>
<script src="demo-data.js"></script>
```

Regenerate it after any change to `index.html`.

In the live Hub, team leads also get the eye icon to preview what each role sees. It changes only the
screen: the database rules (row-level security) still decide what each account can read and write.
