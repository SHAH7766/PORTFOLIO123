# Salon demo sites

Three demo salon websites with made-up names. The built files live in `public/demo/` and open at `/demo/navelle`, `/demo/zaribelle` and `/demo/ivorelle`.

To change one, edit it here, build it, then copy the result into `public/demo/<name>/`:

- navelle: `npm ci && npm run build`, copy `out/`
- zaribelle: `npm ci && npx vite build --base=/demo/zaribelle/`, copy `dist/`
- ivorelle: `npm ci && npx vite build --base=/demo/ivorelle/`, copy `dist/`
