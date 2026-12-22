# PU-Genuineness-Portal

Periyar University Certificate Genuineness Verification Portal — local presentation build with student application submission, combined simulated payment, staff verification workflow, admin approval with digitally signed PDF + QR verification, and public registry lookup.

## Scripts

- `npm start` — Starts the local private MySQL instance, Node HTTP server, and opens the browser.
- `npm run build` — Rebuilds `public/main.js` from `app.jsx` using `esbuild`.
- `npm test` — Runs end-to-end integration tests against a disposable running instance.
