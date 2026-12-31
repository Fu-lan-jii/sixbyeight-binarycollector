# sixbyeight-binarycollector

6x8 binary grid collection system for an experimental project.

- `index-v5.0.html` recognizes drawn digits automatically and submits the detected digit.
- `index-v4.4.html` uses the retro-arcade wireframe interface.

## Supabase setup

All versions submit 6x8 grids to the Supabase `public.patterns` table. The pages use the publishable key in `supabase-client.js` and keep browser `localStorage` data as a fallback.

Run [supabase/setup.sql](supabase/setup.sql) in the Supabase SQL editor once. It creates the table when needed and grants the anonymous role permission to insert patterns.

When creating a new `index-vN.html` version, load `supabase-client.js` and submit its pattern through `window.supabaseCollector.insert(...)`. Keep `localStorage` as a local fallback. Do not create a separate Supabase URL/key or API endpoint for the new version.

For V4 and later, each Supabase row stores one 49-character `pattern`: the first 48 characters are `0`/`1` grid values and the final character is a denary digit from `0` to `9`.