# Adieb Haarmode

Website for Adieb Haarmode, a hair salon in Assen, the Netherlands.

**Live:** <https://adiebhaarmode.nl>

![Home page of the Adieb Haarmode website](docs/screenshot.webp)

## Features

- Home, services and contact pages, plus a custom 404 page
- Dutch, English and Arabic, with right-to-left layout for Arabic
- Responsive layout, with separate phone images on the services and contact pages
- SEO: meta descriptions, Open Graph tags, sitemap and robots file

## Tech stack

HTML, CSS and JavaScript, without a framework or build step

## Run locally

```bash
git clone https://github.com/Raadwajeeh/adiebhaarmode.git
cd adiebhaarmode
python -m http.server 8000
```

Open <http://localhost:8000>.

## Project structure

```text
adiebhaarmode/
├── index.html        Home
├── services.html     Services
├── contact.html      Contact and opening hours
├── 404.html
├── style.css
├── main.js           Translations and interaction
├── images/           Hero, gallery, services and logo
└── docs/             Style guide (Arabic) and screenshot
```

Texts are stored per language in the `translations` object in `main.js`. Add new text in all three languages.

## Rights

The name, logo and photos belong to Adieb Haarmode and may not be reused.
