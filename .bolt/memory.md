# Project memory

## Product intent & audience

- Single-page portfolio web app for Sude Arslan, a computer engineering student; Turkish-language content.
- Audience: recruiters, collaborators, general visitors; content sourced from her existing site (sudears1an.github.io) and CV.
- Core sections: hero with 3D animation, about, projects (interactive selector with per-project GitHub links), skills (visual indicators), education/certifications timeline, contact.
- Extras: downloadable CV link, GitHub/LinkedIn links. No phone number shown anywhere (explicit privacy requirement).

## Brand personality & voice

- Modern, personal, tech-forward; confident but student-authentic tone.

## Visual design & UX direction

- Palette history: original orange/black/fuchsia → "midnight tech" (navy/mint/lime/blue) → current (v3): kömür siyahı base with krem, mercan kırmızısı, kobalt mavisi, and limon sarısı accents. User has twice requested palette changes, indicating active color experimentation.
- Dark and light themes with toggle; contrast maintained across palette swaps.
- 3D hero animation: moving scan light, live animated data bars, floating status panel; project cards have continuous scan-line animation.
- AI-generated professional-style imagery allowed; lucide-react icons for logos/icons.

## Decisions, constraints & rationale

- Framework: Vite + React (JSX, Tailwind, lucide-react per global instructions in `.bolt/prompt`).
- No database/backend — static, data hardcoded/locally sourced.
- No contact phone number on the site (privacy).
- Per-project GitHub access (user request): each project card has a distinct "GitHub'da incele" button. Real repo names could not be verified (loaded dynamically on GitHub profile, not indexed), so links open GitHub search filtered by project/technology name rather than guessed repo URLs. User offered to supply real repo URLs for direct replacement.
- Build/quality checks run after each redesign pass; latest palette + GitHub-link change passed.

## Open questions & assumptions

- CV download assumed handled via link (real PDF vs placeholder unconfirmed).
- GitHub/LinkedIn URLs assumed current from her existing site.
- Real repo URLs for the four projects pending from user; search-based links are a temporary stand-in.
- Exact 3D implementation library still not recorded in memory.