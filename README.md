StarBacks — simple static page

What this repo contains
- index.html — main page
- styles.css — site styles
- script.js — behaviour: thumbnails change main image and the green circle background
- imagens/* — images used by the site (logo, fundo.jpg, thumb*.png, img*.png)

Ready for GitHub Pages
1. The site is a static HTML/CSS/JS project and can be published on GitHub Pages from this repository's root (root-level files supported).
2. Recommended branch: `main` or `gh-pages`. Create/push branch then enable Pages in repository settings.
3. Confirm `index.html` is at the repository root. GitHub Pages will serve this automatically.

Notes & checks
- All image references use relative paths under `imagens/`.
- `script.js` attaches click + keyboard handlers to `.botao-menu` thumbnails and updates the `.imagem-copo` and `.circulo` background color.
- If you don't want the external Botpress scripts (in the head), remove the two <script> lines in `index.html`.

How to preview locally
- Open `index.html` in a browser (no server required).

If you'd like, I can:
- add a GitHub Action to automatically publish to the `gh-pages` branch on push,
- or create a small 1-line deploy script and a sample `package.json` if you'd prefer automated publishing.
