# Jeffery Oliver portfolio site: Cloudflare Pages setup

## Upload the site
1. Sign in to the Cloudflare dashboard and open **Workers & Pages**.
2. Create a new **Pages** project and choose the option to **upload assets** (direct upload). Menu names can change, so look for the upload option if these labels differ.
3. Name the project. The name becomes your free address, for example `jefferyoliver.pages.dev`.
4. Drag this whole folder (or the zip) into the upload area and deploy.

## Before or after the first upload
- **Your photo:** save it as `assets/img/headshot.jpg` (square, at least 600 x 600 px). In `index.html`, change `headshot-placeholder.svg` to `headshot.jpg`.
- Replace `YOUR-SITE.pages.dev` in `robots.txt` and `sitemap.xml` with your real address or custom domain.
- Optional: add a custom domain and turn on Web Analytics in the project settings.

## Adding samples and screenshots
Every spot waiting for a sample is a dashed box marked "Sample to be added." A comment in the HTML above each box shows the code to paste.

- **YouTube videos:** paste the YouTube embed from the comment and swap in the video ID.
- **PDFs:** put the file in `samples/` and use the PDF embed from the comment.
- **Storyline or Rise courses:** publish for Web, put the output folder inside `samples/courses/`, and embed its `index.html`. The `_headers` file relaxes the security policy for that folder only, because course players need inline scripts.
- **Project screenshots:** card and case study images currently use illustrations in `assets/img/` (`card-*.svg`). Replace a card image by saving a screenshot in `assets/img/` and updating the `src` on that card and case study page.
- Cloudflare Pages has a per-file size limit (about 25 MB as of this build). Host long videos on YouTube.

## Files
- `index.html`: home page (Home, Examples, Resume, Samples, Connect)
- `projects.html`: all case studies and samples
- `one-design-plan.html`, `closing-the-30-day-gap.html`, `new-user-workflow.html`: case studies
- `elearning.html`, `demo-videos.html`: sample pages (waiting for samples)
- `404.html`, `_headers`, `robots.txt`, `sitemap.xml`
- `assets/`: stylesheet, script, images; `samples/`: design document PDF and future samples
