# personal-website

Live: https://barakshamailov.github.io/personal-website/

Personal portfolio of Barak Shamailov: experience, selected projects, skills, education, CV download and contact details.
Static HTML, CSS and JavaScript with no build step, deployed on GitHub Pages.

## Structure

```
index.html      page content (all sections)
style.css       design tokens and styles
script.js       navigation, scroll reveal, pipeline animation control, contact form (EmailJS)
assets/         CV PDF, favicon, social sharing image (1200x630)
classic/        the previous design (navy + cyan), kept so it can be restored
DESIGN.md       design system reference (colors, type, spacing, components)
```

## Previous design (`/classic/`)

The navy-and-cyan design from before the 2026 redesign is kept in `classic/` and can be viewed at `/classic/`.
It is marked `noindex`, so search engines show only the main page. To switch back to it:

1. Copy `classic/index.html`, `classic/style.css` and `classic/script.js` to the root, replacing the current files.
2. In the copied `index.html`, change `../assets/` to `assets/` and `href="favicon.svg"` to `href="assets/favicon.svg"`, then copy `classic/favicon.svg` to `assets/favicon.svg`.
3. Remove the `<meta name="robots" content="noindex">` line.

The classic page does not include the Volunteering and Languages sections.

## Run locally

```bash
python -m http.server 8765
# http://localhost:8765/
```

## Updating content

All content is plain HTML in `index.html`. When the CV changes:

1. Replace `assets/Barak_Shamailov_CV.pdf`.
2. Update the matching text in the hero, experience, projects and skills sections.
3. If the headline changes, also update the `og:` / `twitter:` description tags and regenerate `assets/og-image.png`.

## Tech

- HTML, CSS (custom properties, grid) and vanilla JavaScript
- Google Fonts: Geist and Geist Mono
- EmailJS for the contact form
- Inline SVG icons; no icon font or framework
- Dark and light themes: follows the system setting, with a toggle in the header that remembers the choice
- Respects `prefers-reduced-motion`; keyboard-accessible navigation; semantic landmarks

`docs/` holds private source material and is excluded via `.gitignore`.
