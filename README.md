# Krish Gupta — Portfolio Website

A responsive, static personal portfolio built for Krish Gupta. The visual direction takes inspiration from the dark, minimal, one-page style of the Webflow **Brian** portfolio template, while the implementation here is custom HTML, CSS, and JavaScript.

## Run locally

No build step or package installation is required.

```bash
python -m http.server 8000
```

Open `http://localhost:8000` in your browser.

## Deploy

This is a static website. Upload the contents of this folder to any static host.

### GitHub Pages

1. Create a public repository for the website (for example, `krishgupta129.github.io` or `portfolio`).
2. Upload the contents of this folder, keeping `index.html` at the repository root.
3. Open **Settings → Pages** and publish from the `main` branch and `/ (root)`.
4. Add a custom domain later if desired.

### Netlify / Cloudflare Pages

Create a new static site and deploy this folder. No build command is needed; the publish directory is the folder root.

## Website contents

- Responsive hero and navigation
- About and education summary (B.Tech CSE, AI & ML; SRMIST; 9.3 CGPA; expected 2027)
- Skills grouped by programming, ML/AI, data science, development, databases, and tools
- Five selected project cards with live links and the common GitHub repositories link
- Husk Power Systems internship
- AI Forge, Hyperthon, and Google Cloud Study Jams recognition
- Eleven supplied certificates, with an in-page preview and a link to each original certificate
- Contact section with LinkedIn and email

## Update notes

- The hero uses a KG monogram and abstract technical illustration because a profile portrait was not supplied.
- Project GitHub buttons all point to `https://github.com/krishgupta129?tab=repositories`, as requested.
- MESPRIT and K-GPT descriptions are intentionally concise because no detailed project briefs were supplied. Replace or expand these paragraphs when the exact problem statement, features, and stack are confirmed.
- ASTRAX'26 performance is labelled as a curated-benchmark result, not as guaranteed real-world generalisation. The project is described as candidate prioritisation, not exoplanet confirmation.
- The certificates are the documents and images supplied for this portfolio. Original PDFs and image certificates are stored in `assets/certificates/original/`; preview images are in `assets/certificates/thumbs/`.

## Key links

- LinkedIn: https://www.linkedin.com/in/krish-gupta-45371533b/
- GitHub repositories: https://github.com/krishgupta129?tab=repositories
- ASTRAX'26: https://astrax26.streamlit.app/
- MESPRIT: https://mesprit.onrender.com/login
- K-GPT: https://k-gpt-model.streamlit.app/
- SplitPilot: https://pypi.org/project/splitpilot/
- DataCritic: https://pypi.org/project/datacritic/1.0.0/

## Design reference

Brian Portfolio Website Template: https://webflow.com/templates/html/brian-portfolio-website-template

This project is an independently implemented portfolio inspired by the reference's dark, minimal, responsive one-page presentation; it does not contain exported Webflow template source files.
