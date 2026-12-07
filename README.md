# DevOps Fieldnotes — 12-week learning website

A responsive, multi-page learning companion for the supplied GeeksforGeeks 24-session DevOps & Cloud Engineering roadmap.

## What's included

- `index.html` — editorial landing page and programme overview.
- `roadmap.html` — 12-week, 72-day study calendar with week filtering, topic search, expandable daily notes and a browser-local completion tracker.
- `projects.html` — nine projects from the supplied roadmap, five proposed extension projects, and a separate final capstone. Each project includes its purpose, build notes, stack, evidence checklist and success criteria.
- `security.html` — six-module defensive cybersecurity / DevSecOps companion curriculum.
- `resources.html` — searchable, filterable library of official documentation and reputable practice resources.
- `assets/css/styles.css` — shared responsive design system and page styling.
- `assets/js/data.js` — curriculum, session notes, weekly plan, projects, security modules and resource catalogue.
- `assets/js/site.js` — shared navigation, page rendering, project diagrams, search/filter behaviour and local progress tracking.
- `assets/images/datacenter-hero.webp` — optimised, original hero image.
- `WEBFLOW-GUIDE.md` — page, class and CMS mapping for recreating or maintaining the site in Webflow.

## Run locally

The site is static and does not require a build step or backend.

From this folder run:

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000` in your browser.

You can also deploy the folder as a static site using GitHub Pages, Netlify, Cloudflare Pages or another static host. Keep the relative folder structure intact.

## Study-plan assumptions

The source roadmap contains 24 sessions and recommends a suggested pace of 2–3 sessions per week over approximately 8–12 weeks. This version follows the requested 12-week plan by assigning two core sessions per week. Each session is split across three days:

1. Understand the concepts and draw the system.
2. Complete a guided lab and record observations.
3. Build a small artefact, test it and document the result.

That creates six study days per week and 72 daily learning blocks. Day 6 also closes the weekly project milestone and review. The five added projects are extension tracks developed in stages alongside the original curriculum. The final `CloudOps Atlas` capstone is separate and is intended for Week 12, Day 6.

## Content provenance

- The 8 phases, 24 original sessions, 9 original projects, technology stack and programme support details are based on the user-supplied GeeksforGeeks roadmap PDF and accompanying timetable text.
- Daily sequencing, expanded explanations, security exercises, the 5 extension projects and the capstone are proposed learning-plan additions.
- Resource links are curated to official documentation or well-known educational/security resources. Check current service availability, access requirements and pricing before using cloud labs.

## Important safety and cost notes

Only test systems you own or have explicit permission to assess. Use deliberately vulnerable applications only in local or approved training environments. Never commit real credentials or put secrets in container images. Check AWS pricing, set budgets/alerts where available and destroy temporary resources after cloud exercises.

## Editing the content

Most curriculum content lives in `assets/js/data.js`. Update session notes, project information, weekly milestones or learning resources there. Shared layout and interaction logic lives in `assets/js/site.js`; visual styling lives in `assets/css/styles.css`.
