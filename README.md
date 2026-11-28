# Muhammad — Web Developer & Selected Work

Muhammad’s independent web development portfolio features responsive websites, storefronts, and interactive applications. ZIPSTERS opens the gallery with desktop and mobile captures of the live Henleys campaign.

[Live portfolio](https://pobgare.github.io/portfolio/)

## Local preview

Open `index.html` directly or run a static server from this directory. For example, `python -m http.server 8000 --bind 127.0.0.1` serves the portfolio at `http://127.0.0.1:8000/`. The site uses plain HTML, CSS, and JavaScript. Its fonts and images are hosted alongside the page.

## Selected work

| Project | Context | Preview | Source |
| --- | --- | --- | --- |
| ZIPSTERS | Menswear storefront demo | [Live website](https://zipsters-demo.vercel.app/) | [GitHub](https://github.com/PobGare/zipsters) |
| IRONFORGE | Fitness and performance concept | [Live website](https://pobgare.github.io/ironforge/) | [GitHub](https://github.com/PobGare/ironforge) |
| LUMÉA | Beauty studio concept | [Live website](https://pobgare.github.io/lumea/) | [GitHub](https://github.com/PobGare/lumea) |
| NEXORA | Interactive shopping concept | [Live website](https://pobgare.github.io/nexora/) | [GitHub](https://github.com/PobGare/nexora) |
| ShawtySlayz | Fashion storefront concept | [Live website](https://shawtyslayz.vercel.app/) | [GitHub](https://github.com/PobGare/shawtyslayz) |
| TechNova | Technology institute concept | [Live website](https://pobgare.github.io/technova/) | [GitHub](https://github.com/PobGare/technova) |

## Editing the portfolio

- `index.html` contains the introduction, navigation, skills, contact layout, and sharing metadata.
- `portfolio-data.js` holds the project records, contact details, and social destinations.
- `script.js` renders cards and their native project dialogs, selects active navigation, and builds inquiry links.
- `style.css` defines typography, color, spacing, mobile layouts, and project compositions.
- `assets/projects/` contains responsive WebP previews, the current mobile screenshot, and the social sharing image. `assets/fonts/` contains the self-hosted DM Sans and Instrument Serif fonts with their licenses.

### Updating client feedback

Edit each review’s `quote`, `name`, and optional `business` in the `testimonials` array in `portfolio-data.js`. Names and quotes support Unicode, including Urdu. Fictional entries use `sample: true` and appear only in local development. After confirming the reviewer’s identity, attribution, and quote, set `sample: false` and `verified: true` on the genuine entry. Published hosts show only verified, named reviews. The section stays hidden when none qualify.

### Adding a full-stack project

When MEHRÉ Atelier is ready, add its actual screenshots under `assets/projects/` and append one object to `PORTFOLIO_DATA.projects`. Array order controls the gallery. A lone card expands to fill the final desktop row. Setting `featured: true` gives an entry its own spread.

| Field | Content |
| --- | --- |
| `name` | Required display name |
| `category`, `type`, `year` | Category, project context, and year as strings |
| `description`, `summary` | A one-line gallery caption and an optional longer overview |
| `featured`, `tone` | Optional feature flag and image mat color. Available tones are sand, charcoal, rose, olive, clay, and slate |
| `screenshots` | Object with optional `desktop`, `mobile`, and `dashboard` arrays. Each image has `src` and descriptive `alt`. Supply `width`, `height`, and a width-based `srcset` when available |
| `technologies` | Object with optional `frontend`, `backend`, and `database` arrays |
| `authentication`, `api`, `admin` | Strings or arrays describing implemented functionality |
| `highlights` | Three to five verified features, when available |
| `liveUrl`, `githubUrl` | Full public demo and source URLs, when available |

The first desktop image serves as the cover. The gallery falls back to a mobile or dashboard image when necessary. A featured entry can pair its desktop cover with its first mobile capture. The dialog shows all supplied screenshots and technology groups. Omit fields that do not apply.

The layout adapts to the project list automatically. Adding a project requires edits to the data and image assets only.
