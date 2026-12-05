# Zachary Manning — Developer Portfolio

Personal portfolio website showcasing my professional experience, technical skills, education, and software development projects.

**Planned website:** [zacharymanning.dev](https://zacharymanning.dev) — not yet live.

## Tech Stack

- **HTML5** — Website structure and content
- **CSS3** — Styling and responsive design
- **JavaScript** — Active navigation and linked project expansion
- **Cloudflare Pages** — Planned static hosting and CDN
- **GitHub** — Version control and planned deployment integration

The website uses no frontend framework, backend service or build step. Google Fonts
serves the typefaces, and Mermaid 12.4.1 is loaded from jsDelivr at runtime for the
optional workflow diagram. Core content and navigation do not depend on Mermaid.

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
Alternatively, use a local HTTP server to test the website and its assets.
No installation or build process is required.

University project groups use native disclosures and start collapsed. Navigation and disclosures remain usable without JavaScript. The blank portrait placeholder is decorative (`alt=""`); replace this with descriptive alternative text when adding the real portrait.

The mobile menu supports Tab, Enter, Space and Escape; without JavaScript its links
remain visible. The optional workflow diagram is intentionally hidden on narrow screens
because its horizontal layout becomes unreadable. Reduced-motion preferences stop
its animated edges.

## Deployment

The website is not deployed yet. The intended hosting is Cloudflare Pages with
GitHub integration. Once configured, pushes to the selected production branch can
trigger deployment. Confirm the domain, branch and deployment settings during setup.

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
