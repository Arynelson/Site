# Ary Hauffe Neto · Portfolio

Personal portfolio of Ary Hauffe Neto, AI-first builder. Live at <https://arynelson.github.io/Site/>.

Static HTML, CSS and JavaScript, no build step, served by GitHub Pages.

## Structure

- `index.html`: the single page (hero, work, path, how I work, contact)
- `css/site.css`: design tokens and styles
- `js/garden.js`: hero rain garden (canvas), animated pipeline diagrams, contact ripples; honours `prefers-reduced-motion` and the "Pause rain" control
- `js/main.js`: header state and active nav link
- `assets/CV/`: CV PDFs (EN, PT, IT)
- `PRODUCT.md`: product context for design work

## Run locally

```sh
python -m http.server 5173
```

Then open <http://localhost:5173>.
