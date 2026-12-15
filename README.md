# Holbrook Truck Repairs

Next.js App Router starter with TypeScript, Tailwind CSS, and a Coming Soon page for `holbrooktruckrepairs.com`.

## Local development

Use Node.js 24 and npm.

```sh
npm ci
npm run dev
```

Open `http://localhost:3000`. Before opening a pull request, run `npm run lint`, `npm run typecheck`, and `npm run build`.

## Contact form email

The Contact form sends service inquiries to `service@holbrooktruckrepair.com` through Resend. Verify a sending domain in [Resend](https://resend.com/docs/dashboard/domains/introduction), then create a sending API key and set:

- `RESEND_API_KEY` to the sending API key.
- `CONTACT_FROM_EMAIL` to a sender on the verified domain, such as `Holbrook Truck Repair <website@your-verified-domain.com>`.

Use `.env.local` for local development. In Netlify, set both variables in the Functions scope for the deploy context that serves the site, then redeploy. [Netlify function environment variables](https://docs.netlify.com/build/functions/environment-variables/)

## Branches and deployment

Use `main` for production and branch from `develop` when starting a module. Open a pull request back into `develop` for review, then merge reviewed changes into `main` when ready to release.

Import the GitHub repository in Netlify and select `main` as the production branch. If only `develop` has been pushed, you can select it for the Coming Soon launch and switch to `main` once it is available.

The checked-in configuration sets the build command and publish directory. Netlify detects Next.js automatically. After the first deploy, add `holbrooktruckrepairs.com` under Domain management and follow Netlify’s DNS instructions for your registrar.
