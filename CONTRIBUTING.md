# Contributing

Thanks for your interest in improving the 404 Templates project!

## How to contribute

- File an issue with context (screenshots, links, steps to reproduce if a bug).
- For a new template: create a folder `templates/NNN-template-name` including `index.html`, `style.css`, and optional `script.js`.
- Follow the style guide below and add your template to the gallery `index.html` and `README.md` list.

## Style guide

- Keep HTML semantic and accessible (labels/alt text/aria where appropriate).
- Mobile-first, responsive design; prefer CSS over JS.
- Use the existing `assets/css/base.css` and `assets/js/base.js` for shared styling and watermark.
- Include comments marking customization sections.
- Keep external libs lightweight and loaded from CDNs when needed.

## PR checklist

- [ ] Folder named `templates/NNN-your-template-name`
- [ ] Works locally by opening `index.html`
- [ ] Includes watermark block in HTML
- [ ] Added to gallery list in root `index.html`
- [ ] Added to `README.md` Template list
- [ ] No large binary assets or fonts committed

## Development

Open `index.html` in a browser. No build step is required for this repo.

