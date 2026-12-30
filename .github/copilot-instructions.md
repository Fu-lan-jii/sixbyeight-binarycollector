# Repository instructions

- Every new `index-vN.html` version must submit grid data to Supabase.
- Include `<script src="supabase-client.js"></script>` before the page's main inline script.
- Call `window.supabaseCollector.insert(pattern)` for submissions.
- Use `public.patterns` and the existing `supabase-client.js` configuration.
- Keep browser `localStorage` behavior as a local fallback.
- Do not add another Supabase project URL, publishable key, or `/api/samples` endpoint.
- For V4 and later, submission data must be encoded as exactly 49 characters: first 48 binary grid characters plus one denary digit character in the `pattern` column.
