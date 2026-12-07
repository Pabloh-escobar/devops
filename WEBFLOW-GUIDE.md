# Webflow structure guide

The supplied build is a semantic static HTML/CSS/JavaScript site with a Webflow-friendly class structure. It is not a published Webflow project and does not require Webflow to preview. Use this map to recreate it in Webflow Designer or to migrate the content into Webflow CMS.

## Global design tokens

| Token | Value | Use |
|---|---|---|
| Paper | `#F7F7F2` | Main page background |
| Paper 2 | `#EFEFE8` | Alternating sections |
| Ink | `#171B17` | Main text |
| Muted | `#717970` | Supporting text |
| Green | `#526D58` | Accent and primary action |
| Dark | `#171C18` | Editorial contrast sections |
| Border | `#DEDFD7` | Dividers and outlines |
| Heading font | Instrument Serif | Editorial display headings |
| Body font | DM Sans | Navigation and body copy |
| Utility font | DM Mono | Labels, indices and metadata |

## Page and component map

### Global components

- `site-header` → sticky navigation with `brand`, `nav-links`, `nav-cta` and mobile `menu-toggle`.
- `site-footer` → brand summary, footer navigation and programme disclaimer.
- `shell` → shared maximum-width container.
- `section-index` → numbered editorial section label.
- `eyebrow` → small uppercase section metadata.
- `button`, `button-dark`, `button-light`, `button-outline` → action styles.

### Home page (`index.html`)

1. `hero` — two-column headline and image composition.
2. `stat-band` — programme facts.
3. `intro-section` — editorial introduction.
4. `method-section` — six-day learning cadence.
5. `roadmap-preview` — weekly overview cards.
6. `project-preview-section` — featured original/extension projects.
7. `security-feature` — DevSecOps companion track.
8. `library-strip` — learning-library call to action.
9. `support-section` — portfolio review standard and course support information.
10. `closing-cta` — start-the-plan call to action.

### The Study (`roadmap.html`)

- `schedule-toolbar` contains week and topic controls.
- `progress-wrap` is the local completion meter.
- `week-block` is one CMS-like weekly item.
- `week-block-head` contains week number, theme, two sessions and outcome.
- `day-grid` holds six `day-card` items.
- Each `day-card` uses native `<details>` / `<summary>` for accessible expandable notes.
- `week-extension` lists the added-project milestones for the week.

### The Projects (`projects.html`)

- `project-group` separates the nine source projects, five added projects and final capstone.
- `project-card` is a reusable project detail item.
- `project-visual` contains a unique inline SVG flow diagram generated from project data.
- `project-detail` includes purpose, build instructions, stack, outputs and success criteria.

### DevSecOps (`security.html`)

- `security-principles` — four security principles.
- `security-pipeline` — delivery lifecycle control map.
- `security-module` — one of six learning blocks with topics, lab and evidence.
- `safe-lab-note` — ethical-testing and cloud-cost boundary.

### Learning Library (`resources.html`)

- `resource-toolbar` — keyword search and category filter.
- `resource-group` — one resource category.
- `resource-entry` — name, explanatory note, resource type and external link.

## Suggested Webflow CMS collections

For a native Webflow implementation, create the following CMS collections:

### Weeks
- Week number (Number)
- Theme (Plain text)
- Phase (Plain text)
- Session A (Reference → Sessions)
- Session B (Reference → Sessions)
- Weekly outcome (Plain text)
- Extension milestone (Plain text)
- Review checklist (Multi-reference or Rich text)

### Sessions
- Session number (Number)
- Session title (Plain text)
- Phase (Reference or Option)
- Focus (Plain text)
- Explanation / why it matters (Rich text)
- Concepts (Rich text or multi-reference)
- Lab notes (Rich text)
- Build brief (Rich text)
- Security lens (Rich text)
- Common mistakes (Rich text)
- Deliverable (Rich text)
- Self-check (Rich text)
- Resources (Multi-reference → Resources)

### Study Days
- Global day number (Number)
- Week (Reference → Weeks)
- Session (Reference → Sessions)
- Stage (Option: Understand / Practise / Build)
- Daily objective (Plain text)
- Daily activity (Rich text)
- Evidence / definition of done (Rich text)

### Projects
- Project number (Number)
- Project name (Plain text)
- Classification (Option: Original / Extension / Capstone)
- Session/week (Plain text or reference)
- Type (Plain text)
- Technology stack (Multi-reference or tags)
- Purpose (Rich text)
- Build brief (Rich text)
- Deliverables (Rich text)
- Success criteria (Rich text)
- Architecture diagram (Image or SVG asset)

### Security Modules
- Module number (Number)
- Name (Plain text)
- Weeks (Plain text)
- Why it matters (Rich text)
- Topics (Rich text)
- Lab (Rich text)
- Evidence (Rich text)
- Resource (Reference → Resources)

### Resources
- Resource name (Plain text)
- Category (Option)
- Type (Plain text)
- URL (Link)
- Description (Plain text)
- Source level (Option: Official / Educational / Practice lab)

## Responsive behaviour

- Desktop: asymmetrical editorial grids, wide image crops, 3-column project/day layouts and generous whitespace.
- Tablet: grids reduce to two columns and editorial gaps tighten.
- Mobile: navigation becomes an accessible menu; all content becomes single-column; day details use native disclosure controls; project diagrams remain horizontally contained.

## Webflow implementation notes

- Use semantic `Header`, `Nav`, `Main`, `Section`, `Article`, `Footer`, `H1`–`H3`, `Details` and `Summary` elements where possible.
- Keep the class names in the HTML/CSS when recreating the design system; they are intentionally descriptive.
- The 72-day progress tracker currently uses browser `localStorage`. In Webflow, retain custom JS in the page footer or replace it with a Memberstack/user-profile workflow if progress must synchronise across devices.
- Search and filters are client-side in this static version. For a CMS-backed Webflow site, use Finsweet Attributes or custom filtering bound to CMS items.
- No newsletter or contact backend is wired because no service credentials or destination were supplied. Do not represent a front-end-only form as a working subscription system.
