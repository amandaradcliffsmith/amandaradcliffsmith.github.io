# amandaradcliffsmith.github.io

Website for **Stop Math Mimicking**, a Radcliff-Smith Consulting offering, live at <https://stopmathmimicking.com>.

It's a [Jekyll](https://jekyllrb.com/) site that GitHub Pages builds and publishes automatically on every push to `main`.

## Everyday edits

| To change… | Edit |
|---|---|
| Founder name, title, degree, and photo; contact email; LinkedIn/YouTube links | `_config.yml` (see the comments there) |
| The three moves (shown on Home and Workshops) | `_data/moves.yml` |
| Contact form questions (must match the Google Form) | `_data/contact_form.yml` |
| AWeber sign-up form (list, form ID, redirects) | `signup:` section of `_config.yml` |
| Page new subscribers see after signing up | `thanks.html` |
| Teacher testimonials (section appears once the list has entries) | `_data/testimonials.yml` |
| Talks and press (section on About appears once the list has entries) | `_data/talks.yml` |
| Menu links | `_data/navigation.yml` |
| Link preview image for LinkedIn and other sites | `_design/share-image.html`, then re-render (below) |
| Add an article | New file in `_posts/` named `YYYY-MM-DD-title.md` (copy the existing one) |

## Layout

- `_layouts/`: `default` (header and footer), `page` (plum page hero), and `post` (articles)
- `_includes/`: header, footer, wordmark, margin note, sign-up block, testimonials, the three moves, and the contact form
- Pages: `index.html`, `about.html`, `workshops.html`, `resources.html`, `contact.html`, and `404.html`
- `assets/css/style.css`: all styles, with brand colors and fonts as CSS variables at the top
- `CNAME`: the custom domain for GitHub Pages; don't remove it

## Share image

`assets/images/share.png` (1200 × 630) is the preview image people see when the site is shared on LinkedIn and other sites. It's set for every page in `_config.yml` under `defaults`. Its source is `_design/share-image.html`, which isn't published. After editing that file, re-render the image from this folder in PowerShell:

```powershell
& "C:\Program Files\Google\Chrome\Application\chrome.exe" --headless --hide-scrollbars --force-device-scale-factor=1 --window-size=1200,630 --virtual-time-budget=15000 --screenshot="$PWD\assets\images\share.png" "$PWD\_design\share-image.html"
```

LinkedIn caches previews. After changing the image, paste the site address into LinkedIn's Post Inspector (linkedin.com/post-inspector) to refresh it.

## Local preview (optional)

Needs Ruby and Bundler:

```bash
bundle install
bundle exec jekyll serve
```

Then open <http://localhost:4000>.
