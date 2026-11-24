# Portfolio

React, TypeScript, and Vite. Node.js 20.19 or newer is required.

## Local development on Windows

From this folder in PowerShell:

```powershell
npm.cmd run dev
```

Open the local URL printed in the terminal (normally http://127.0.0.1:5173). Saved changes appear automatically. Press Ctrl+C in that terminal to stop the server.

`npm.cmd` works with PowerShell's default script restrictions.

## Editing

- `src/content.ts`: your name, biography, contact details, and projects.
- `src/App.tsx`: page structure and interactions.
- `src/styles.css` and `src/adaptation.css`: appearance and layout.
- `public/`: static assets.

## Checks

```powershell
npm.cmd test
npm.cmd run build
```

The production build is written to `dist/`.

## Vercel hosting

The Vercel configuration builds this Vite app with `npm run build` and serves `dist/`. SPA rewrites allow `/about` to open directly and refresh correctly; public assets, including the CV PDF, remain available at their existing URLs.

Deploy from this directory using the Vercel CLI, or import a Git repository in Vercel with the **Vite** framework preset. Local caches, environment files, and development logs are excluded from CLI uploads by `.vercelignore`.

Chat uses tawk.to independently of Vercel. Add the deployed portfolio URL to your tawk.to property and set `site.tawkEmbedUrl` as described below, then redeploy.

## Guest chat

The end-of-scroll chat button is prepared for tawk.to. Visitors do not need portfolio accounts; you receive and reply to conversations through your tawk.to dashboard or mobile app.

1. Create a tawk.to account and a property for this portfolio.
2. Open **Administration → Chat Widget** and copy the Widget Code.
3. Put only its `https://embed.tawk.to/PROPERTY_ID/WIDGET_ID` URL in `site.tawkEmbedUrl` in `src/content.ts`. This is a public widget URL, not a password or API secret.
4. Configure your availability and offline message form in the tawk.to dashboard, then test from a private browser window.

The script loads when a visitor clicks **Text me**. Until a valid widget URL is configured, the button stays in preview mode and cannot send messages. The chat service manages guest conversation history; this portfolio does not create visitor accounts or store messages itself.

## Reinstall dependencies

```powershell
npm.cmd ci --registry=https://registry.npmjs.org
```

If Node reports `UNABLE_TO_VERIFY_LEAF_SIGNATURE`, use the system certificate store with the installed Node.js version:

```powershell
$env:NODE_OPTIONS = '--use-system-ca'
npm.cmd ci --registry=https://registry.npmjs.org
```
