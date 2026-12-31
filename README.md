# sixbyeight-binarycollector

6x8 binary grid collection system for an experimental project.

## Version features

- [`index-v1.html`](index-v1.html) - The original collector: draw or erase 48 binary cells, save patterns locally, and copy or download the collected `0`/`1` grid text. [GitHub Pages](https://fu-lan-jii.github.io/sixbyeight-binarycollector/index-v1.html)
- [`index-v2.html`](index-v2.html) - Adds Draw/Erase modes, keyboard navigation, sample labels and collection targets, theme switching, progress tracking, undo, and export controls. [GitHub Pages](https://fu-lan-jii.github.io/sixbyeight-binarycollector/index-v2.html)
- [`index-v3.0.html`](index-v3.0.html) - Adds saved-sample thumbnails, list/grid export layouts, undo/delete controls, and a polished light/dark interface while collecting patterns locally. [GitHub Pages](https://fu-lan-jii.github.io/sixbyeight-binarycollector/index-v3.0.html)
- [`index-v3.1.html`](index-v3.1.html) - Reworks the interface into a neon synthwave theme with animated glow effects, a matrix-style display, and enhanced pointer and keyboard interactions. [GitHub Pages](https://fu-lan-jii.github.io/sixbyeight-binarycollector/index-v3.1.html)
- [`index-v4.0.html`](index-v4.0.html) - Introduces digit classification: users choose a drawn digit from `0`-`9` and submit the 48-cell pattern with its denary label. [GitHub Pages](https://fu-lan-jii.github.io/sixbyeight-binarycollector/index-v4.0.html)
- [`index-v4.1.html`](index-v4.1.html) - Adds an animated Matrix-style background, cyber-industrial styling, digit keycaps, and a live grid readout with light/dark themes. [GitHub Pages](https://fu-lan-jii.github.io/sixbyeight-binarycollector/index-v4.1.html)
- [`index-v4.2.html`](index-v4.2.html) - Refines the collector into a soft pastel workspace with a drawing canvas, digit selector, live preview, and compact submission controls. [GitHub Pages](https://fu-lan-jii.github.io/sixbyeight-binarycollector/index-v4.2.html)
- [`index-v4.3.html`](index-v4.3.html) - Redesigns the app as a tactile monochrome hardware tool with sharp architectural panels, mechanical keycaps, technical microcopy, and concise status feedback. [GitHub Pages](https://fu-lan-jii.github.io/sixbyeight-binarycollector/index-v4.3.html)
- [`index-v4.4.html`](index-v4.4.html) - Provides a retro-arcade wireframe interface with an obsidian canvas, neon magenta/amber/cobalt effects, transparent glass matrix cells, and a top How It Works toggle. [GitHub Pages](https://fu-lan-jii.github.io/sixbyeight-binarycollector/index-v4.4.html)
- [`index-v5.0.html`](index-v5.0.html) - Adds automatic digit recognition: it predicts the drawn number after each stroke, shows confidence, and submits the detected digit and 48 binary values. [GitHub Pages](https://fu-lan-jii.github.io/sixbyeight-binarycollector/index-v5.0.html)

## Supabase setup

All versions submit 6x8 grids to the Supabase `public.patterns` table. The pages use the publishable key in `supabase-client.js` and keep browser `localStorage` data as a fallback.

Run [supabase/setup.sql](supabase/setup.sql) in the Supabase SQL editor once. It creates the table when needed and grants the anonymous role permission to insert patterns.

When creating a new `index-vN.html` version, load `supabase-client.js` and submit its pattern through `window.supabaseCollector.insert(...)`. Keep `localStorage` as a local fallback. Do not create a separate Supabase URL/key or API endpoint for the new version.

For V4 and later, each Supabase row stores one 49-character `pattern`: the first 48 characters are `0`/`1` grid values and the final character is a denary digit from `0` to `9`.