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
│       └── navigation.js - Progressive navigation enhancements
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

Additional language icons in `assets/images/languages/` are from [Devicon](https://github.com/devicons/devicon), with its MIT licence included in that folder.

Tool icon sources (retrieved 28 November 2026):

- `tools/git.svg`: [official Git logomark](https://git-scm.com/community/logos), by Jason Long, licensed under [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/). Artwork unchanged.
- `tools/vs code.svg`: `vscode.svg` from the [official VS Code icon download](https://code.visualstudio.com/assets/branding/visual-studio-code-icons.zip); see [Microsoft's usage guidelines](https://code.visualstudio.com/brand).
- `tools/github.svg`: reused the existing GitHub Invertocat asset from `social-icons/GitHub_Invertocat_Black.svg`; see [GitHub's brand resources](https://brand.github.com/).
- `ai-tools/github copilot.svg`: [GitHub's Octicons Copilot icon](https://github.com/primer/octicons/blob/main/icons/copilot-24.svg), with its MIT licence in `ai-tools/octicons-LICENSE`.
- `ai-tools/claude.svg`: Claude symbol supplied as SVG in [Anthropic's documentation](https://platform.claude.com/docs/en/manage-claude/oauth-apps/linked-billing/link-button#logo-file). Artwork unchanged; represents Claude in the Claude Code entry.
- `ai-tools/chatgpt codex.svg`: reused the existing `OAI_OpenAI-Blossom_Black.svg` artwork. This is the OpenAI blossom, not a separate Codex product logo.

Paths above are relative to `assets/images/`. Brand marks belong to their respective owners and are not covered by this repository's MIT licence.
