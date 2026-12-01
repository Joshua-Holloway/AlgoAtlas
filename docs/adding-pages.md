# Adding a topic page

The shell, category pages and search use a single catalogue. You do not need to modify the navigation or router to add an ordinary topic.

## Example: linear search

1. Find the existing entry with id linear-search in src/content/topics.ts. For a new topic, append an entry with a unique kebab-case ID, a section, group, title, description and difficulty.
2. Create src/pages/topics/LinearSearchPage.tsx. Export a React component that accepts a topic prop of type Topic (from ../../content/topics).
3. Use TopicPage from ../../components/TopicPage as the outer layout. Pass the topic prop. You can add your own content as children, pass a visualisation prop, or use lessonSections (an array of objects with id, title and content as React nodes).
4. In src/pages/topicPages.ts, import your new component and register it against the exact catalogue ID, linear-search. Once registered, the catalogue and search open your lesson rather than the planned-topic placeholder.
5. Put pure TypeScript logic in src/algorithms/searching/linearSearch.ts. Keep it independent of React. Write tests before adding animations. Add a visualisation component separately and pass it into the page when ready.
6. Open http://localhost:5173/#/algorithms/linear-search (or use the port printed by Vite). Check navigation, search, desktop and narrow layouts, and keyboard focus.
7. Run npm run build and npm run lint, then commit on your feature branch.

## Suggested lesson content

- Problem and prerequisites
- How it works, with a hand-worked example
- Interactive visualisation (when available)
- Your TypeScript implementation and meaningful variants
- Best, average and worst-case complexity, including assumptions
- Edge cases, limitations, practical uses and exercises

Use a different component for each topic. A new catalogue entry without a registered component is intentionally marked Planned. Do not register a lesson until you are comfortable presenting its contents as available.

## Other types of pages

For a top-level utility rather than a topic, add a page component, extend navigation and route handling in App.tsx, and use the shared panel/button/page-heading styles. The existing UtilityPage provides honest placeholders for future tools.
