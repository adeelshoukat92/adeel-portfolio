# Adeel Shoukat: portfolio

React, Vite and Tailwind CSS.

```
npm install
npm run dev      # local server
npm run lint
npm run build    # output in dist/
```

## Where things are

- `src/data/portfolio.js`: all text, links, projects and services. Most updates only need this file.
- `src/index.css`: colors, font, animations and two custom utilities.
- `src/components/sections/`: one file per page section, ordered in `src/App.jsx`.
- `src/components/ui/`: shared pieces such as buttons, headings and project images.

## Adding a project

Add an entry to `projects` or `moreProjects`. For a screenshot, save it in `public/projects/` as
`<name>-720.webp` and `<name>-1440.webp`, then set `image: '<name>'`.
