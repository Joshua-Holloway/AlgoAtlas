# Architecture

AlgoAtlas is a static React and TypeScript application built with Vite. There is no backend or database in the initial version.

## Presentation

- src/App.tsx: application shell, hash-based routes, navigation, search and shared footer.
- src/components/: reusable icons, technical artwork and topic layout.
- src/pages/: homepage, category listings, utility pages and lesson registration.
- src/content/topics.ts: central topic catalogue (ID, category, group, description, difficulty).
- src/pages/topicPages.ts: maps catalogue IDs to actual lesson components. Unregistered lessons are explicitly marked Planned.
- src/styles/tokens.css: design tokens. src/index.css and src/App.css: global and shell styles.

Hash routes (for example #/algorithms/linear-search) work on static hosting without server rewrite rules. Vite uses relative asset paths. Search is local and searches the catalogue; no external service is needed.

## Core logic and visualisation (future work)

Keep algorithms in src/algorithms/ and reusable data structures in src/data-structures/. They must not import React, CSS or browser APIs. Add independently testable implementations first. Use src/visualisations/ for execution traces, playback and rendering; do not make the renderer responsible for algorithm correctness. Benchmark uninstrumented algorithms separately from trace collection.

## Adding lessons

See adding-pages.md. The initial shell deliberately contains no algorithm implementations or finished educational lessons.
