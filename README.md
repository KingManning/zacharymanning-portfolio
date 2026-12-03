# Zachary Manning — Developer Portfolio

Personal portfolio website showcasing my professional experience, technical skills, education, and software development projects.

**Website:** [zacharymanning.dev](https://zacharymanning.dev)

## Tech Stack

- **HTML5** — Website structure and content
- **CSS3** — Styling and responsive design
- **JavaScript** — Active navigation and linked project expansion
- **Cloudflare Pages** — Static hosting and CDN
- **GitHub** — Version control and automated deployment integration

The website uses no frontend frameworks, backend services, or runtime dependencies.
It is intentionally designed to be lightweight, fast, and accessible.

## Project Structure

```text
/
├── index.html          - Portfolio
├── assets/
│   ├── css/
│   │   ├── reset.css
│   │   └── style.css
│   ├── images/
│   └── js/
│       ├── navigation.js - Progressive navigation enhancements
│       └── theme.js      - Colour theme selection
├── favicon.svg
├── .gitignore
├── .gitattributes
├── LICENSE
└── README.md
```

## Local Development

Clone the repository and open `index.html` in a browser.
Alternatively, use a local HTTP server to test the website, particularly its root-relative links.
No installation or build process is required.

University project groups use native disclosures and start collapsed. Navigation and disclosures remain usable without JavaScript. The blank portrait placeholder is decorative (`alt=""`); replace this with descriptive alternative text when adding the real portrait.

## Deployment

The website is hosted on Cloudflare Pages, integrated directly with GitHub.
Changes pushed to the `main` branch automatically trigger a production deployment.
No custom GitHub Actions or deployment secrets are required.

Social sharing metadata in `index.html` uses `https://zacharymanning.dev/` as the canonical URL and temporarily points to the blank portrait SVG. Before release, replace the on-page portrait and the `og:image` / `twitter:image` URLs with the real photo in JPEG or PNG format. Update the image MIME type, dimensions and alternative text to match. The SVG is a development placeholder, not a verified social preview image. The X/Twitter card uses the compact `summary` layout; use `summary_large_image` if a separate landscape share image is added later. Check the deployed preview after the final photo is available.

## License

The source code is licensed under the [MIT License](LICENSE).

Personal content, photographs, branding, and other non-code assets are excluded from this license unless otherwise stated.

---

© 2026 Zachary Manning. All rights reserved for personal content.

## Asset credits and credentials

- [Asset credits page](asset-credits.html): public acknowledgements and licence links, linked from the portfolio disclaimer.
- [Asset register](ASSET_CREDITS.md): file mapping, original sources, usage terms, changes made after the licence review, and remaining qualifications.
- [Credential records](CREDENTIALS.md): official verification links and badge artwork notes.

Lucide, Devicon, Octicons, Duke and Mermaid licence notices are included alongside their assets. LinkedIn uses unmodified official PNGs; Jira uses its official SVG. Docker and draw.io remain text links because their logo policies require permission. The original SQL database icon is also covered by the repository’s MIT licence; other non-code assets remain excluded unless separately stated. Brand marks and credential badges remain subject to their owners’ terms.

The site is currently described as a personal, non-commercial portfolio. This describes its current purpose, not registered charity status or an exemption from intellectual-property rules. Revisit that wording if its purpose changes.
