# Jeff Oliver: instructional design portfolio

Static site (plain HTML, CSS and a small script, no build step), served by GitHub Pages at https://gizmo12-go.github.io/. The same files deploy to Netlify at https://fascinating-figolla-d196d9.netlify.app/.

## Pages
- `index.html`: home (hero, about, stats, case studies, samples, experience)
- `projects.html`: all case studies and samples
- `one-design-plan.html`, `closing-the-30-day-gap.html`, `new-user-workflow.html`: case studies
- `elearning.html`, `instructor-led-training.html`, `demo-videos.html`: sample pages
- `404.html`: not-found page

## Assets
- `assets/css/site.css`: the whole design (Jost type, plum palette)
- `assets/fonts/`: Jost, self-hosted
- `assets/js/site.js`: phone menu, number counters, click-to-play videos
- `assets/img/`: screenshots, card images, headshot, hero background, `share-card.jpg` (link preview)
- `samples/`: PDF samples

## Notes
- `.nojekyll` makes GitHub Pages serve the files as they are.
- `_headers` holds security headers for Netlify; GitHub Pages ignores it.
- The canonical, link-preview, sitemap and robots addresses point to the Netlify site. If GitHub Pages becomes the main address, update them.
