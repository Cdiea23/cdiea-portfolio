# CDIEA Portfolio — Render Web Service

This project serves the existing `index.html` portfolio using a small Node.js + Express server.

## Render settings

Create **New → Web Service**, connect the GitHub repository containing these files, then use:

- **Language / Runtime:** Node
- **Build Command:** `npm install`
- **Start Command:** `npm start`

Leave the port setting at its default. Render supplies the `PORT` environment variable automatically.

The `/health` endpoint can be used for a quick check. The contact form still uses the FormSubmit service configured in `index.html`; its first-use email activation may be required.
