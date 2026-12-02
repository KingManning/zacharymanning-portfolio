# Asset credits and licences

Reviewed: 30 November 2026.

This register records the sources and usage basis for the assets currently distributed with the portfolio. Third-party artwork is excluded from the repository’s MIT licence unless expressly identified below. Open-source copyright licences do not grant third-party trademark rights.

Visitor-facing attribution is available on [Asset credits](asset-credits.html). Keep it in sync with this register.

## Devicon language and format icons

C#, CSS, HTML, JavaScript, JSON, Markdown and PHP icons are from Devicon. Copyright (c) 2015 konpa. Artwork unchanged.

[Devicon](https://github.com/devicons/devicon) · [MIT licence](./assets/images/languages/devicon-LICENSE)

## Git

Git Logo by Jason Long, licensed under Creative Commons Attribution 3.0 Unported (CC BY 3.0). Artwork unchanged.

[Original artwork](https://git-scm.com/community/logos) · [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/)

## GitHub Copilot

The Copilot icon is from GitHub Octicons. Copyright (c) 2026 GitHub Inc. Distributed under the MIT licence; trademark rights remain with GitHub.

[Octicons source](https://github.com/primer/octicons/blob/main/icons/copilot-24.svg) · [MIT licence](./assets/images/ai-tools/octicons-LICENSE)

## GitHub and LinkedIn

GitHub and the Invertocat are trademarks of GitHub, Inc. LinkedIn and the [in] logo belong to LinkedIn. The social icons link to my profiles; the GitHub tools icon links to GitHub. Their artwork is not covered by this site’s MIT licence.

[GitHub brand rules](https://brand.github.com/foundations/logo) · [LinkedIn brand rules](https://brand.linkedin.com/in-logo)

## Visual Studio Code

The Visual Studio Code icon belongs to Microsoft. The unchanged icon links to the official product website and is subject to Microsoft’s brand guidelines.

[Official icon download](https://code.visualstudio.com/assets/branding/visual-studio-code-icons.zip) · [Usage guidelines](https://code.visualstudio.com/brand)

## C++

The C++ logo was created by Jeremy Kratz for the Standard C++ Foundation. It is used unchanged to identify the C++ language, under the Foundation’s published permission.

[Official artwork](https://github.com/isocpp/logos) · [Terms of use](https://isocpp.org/home/terms-of-use)

## Python

Python and the Python logos are trademarks or registered trademarks of the Python Software Foundation. Zachary Manning uses them under the Foundation’s published permission for referring to the Python programming language. This does not imply endorsement.

[Official artwork](https://www.python.org/community/logos/) · [Trademark policy](https://www.python.org/psf/trademarks/)

## OpenAI

The OpenAI blossom, OpenAI, ChatGPT and Codex marks belong to OpenAI. The blossom identifies OpenAI services used in my work; it is not a separate Codex logo. The artwork is unchanged and retains its internal clear space.

[Brand guidelines and usage terms](https://openai.com/brand/)

## Lucide theme icons

The sun and moon SVGs used by the theme toggle are Lucide icons. The moon icon is derived from the Feather project. The applicable MIT and ISC licence notices are included with the icons.

[Lucide source](https://github.com/lucide-icons/lucide) · [Licence](./assets/images/theme-icons/LUCIDE-LICENSE)

## Credential badges

The Microsoft Certified Fundamentals and GitHub Foundations badge artwork belongs to its respective issuer. The badges accompany my credentials and links to their verification records; they do not imply sponsorship. These images are excluded from this site’s MIT licence.

[View credentials](./index.html#credentials) · [Microsoft credential sharing](https://learn.microsoft.com/en-us/credentials/certifications/cred-share-validate) · [GitHub certification information](https://learn.github.com/credentials)

## Site illustrations and stylesheet reset

The technical diagrams, initials favicon and blank photo placeholder were created for this portfolio. The SQL database icon is an original drawing, released under the repository’s MIT licence. The CSS reset is adapted from Eric Meyer’s public-domain reset.

[Site licence](./LICENSE) · [Eric Meyer’s reset](https://meyerweb.com/eric/tools/css/reset/)

## File mapping

Paths are relative to `assets/images/`.

| Files | Source / terms |
| --- | --- |
| `languages/csharp.svg`, `css3.svg`, `html5.svg`, `javascript.svg`, `json.svg`, `markdown.svg`, `php.svg` | Devicon; MIT notice in `languages/devicon-LICENSE`. Each is the corresponding `icons/<name>/<name>-original.svg` in the Devicon repository. |
| `languages/c++.svg` | isocpp/logos `cpp_logo.svg`; artwork paths match after normalising whitespace. Foundation terms apply. |
| `languages/python.svg` | PSF two-snakes artwork; original download URL was not recorded. PSF source and policy are linked above. No artwork changes in this pass. |
| `languages/sql.svg` | Original drawing created for this portfolio on 30 November 2026; MIT. |
| `tools/git.svg` | Official orange Git logomark; Jason Long, CC BY 3.0. |
| `tools/vs code.svg` | `vscode.svg` from Microsoft’s official icon ZIP; brand terms. |
| `tools/github.svg`, `social-icons/GitHub_Invertocat_Black.svg`, `social-icons/GitHub_Invertocat_White.svg` | GitHub brand assets; brand terms. White file is retained but not directly referenced by the page. |
| `social-icons/LinkedIn_InBug.svg` | LinkedIn [in] mark; brand terms. Existing download provenance was not recorded. Black and white rendering only. |
| `ai-tools/github copilot.svg` | GitHub Octicons `copilot-24.svg`; notice in `ai-tools/octicons-LICENSE`. |
| `ai-tools/chatgpt codex.svg` | Existing `OAI_OpenAI-Blossom_Black.svg`, renamed without artwork edits; OpenAI brand terms. |
| `theme-icons/sun.svg`, `theme-icons/moon.svg` | Lucide icons; the moon icon is derived from Feather. Licence notices in `theme-icons/LUCIDE-LICENSE`. |
| `certificates/microsoft-certified-fundamentals-badge.svg`, `certificates/github-foundations.svg` | Issuer-controlled artwork; see credential register and qualification below. |
| `ai-motifs.svg`, `computing-motifs.svg`, `portrait-placeholder.svg`, plus root `favicon.svg` | Created for this site; excluded from the source-code licence unless separately stated. |

## Changes made following the audit

- Added the missing, unmodified Devicon MIT notice. The existing Octicons MIT notice is retained.
- Removed the Java coffee-cup SVG. Java is a text label. [Oracle recommends Duke under BSD as an alternative](https://www.oracle.com/a/ocom/docs/java-licensing-logo-guidelines-1908204.pdf), but plain text is clearer at this list’s small size.
- Removed the Claude symbol SVG. Claude Code remains a text label. The former SVG came from documentation for a linked-billing button, not general portfolio usage permission.
- Checked [Anthropic’s brand-guidelines skill](https://github.com/anthropics/skills/blob/main/skills/brand-guidelines/SKILL.md). It supplies typography and colours; section 6 of its [Apache 2.0 licence](https://github.com/anthropics/skills/blob/main/skills/brand-guidelines/LICENSE.txt) does not grant trademark rights. No skill content or logo was copied into the site. [Claude Code’s legal guidance](https://code.claude.com/docs/en/legal-and-compliance) also refers logo use to Anthropic’s trademark rules.
- Replaced the previous SQL image with a new original SVG. The previous drawing matched vscode-icons artwork, whose collection uses CC BY-SA 4.0 for icons. The previous asset is not included in the current site; it remains in Git history. Anyone redistributing that historical version should retain its [source](https://github.com/vscode-icons/vscode-icons/blob/master/icons/file_type_sql.svg), credit the vscode-icons contributors, and comply with [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/).
- Kept social icons black/white; hover and keyboard focus use a green outline instead of recolouring the marks.
- Linked the GitHub and Visual Studio Code tool icons to their official sites.
- Added Python trademark marking and ownership acknowledgement, plus OpenAI acknowledgement. Removed the OpenAI CSS scaling/cropping treatment to preserve the supplied clear space.

## Credential artwork and remaining limits

The owner requested that the existing Microsoft and GitHub credential badges remain. [CREDENTIALS.md](CREDENTIALS.md) records their verification links and source guidance. No independent redistribution licence for these exact badge SVG files was established by this audit. Their retention is not a claim that a general-purpose artwork licence has been granted. Use issuer-provided artwork for the actual earned credentials and review any conditions attached to it.

Publicly available artwork, a non-commercial description, or a removal-on-request statement does not replace required permission. No direct permission requests were sent to rights holders. The register records the published terms checked, not a legal clearance.

Before adding a professional photo, confirm that the photographer’s permission covers website display and social-sharing previews. Revisit the non-commercial description if the site starts selling services, running ads or otherwise changes purpose.

For rights concerns, [contact Zachary on LinkedIn](https://www.linkedin.com/in/zachary-manning-64b93733a/) or [open a repository issue](https://github.com/KingManning/zacharymanning-portfolio/issues/new).
