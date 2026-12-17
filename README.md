# Vaibhav PL — Creative Technology Portfolio

A Next.js portfolio starter based on the approved Template C / Hybrid Creative Technology direction with dark and light themes.

## Run locally
1. Install Node.js 20+.
2. Run `npm install`.
3. Run `npm run dev`.
4. Open http://localhost:3000.

## Deploy to Vercel
1. Push this folder to a new GitHub repository.
2. Import the repository into Vercel.
3. Framework preset: Next.js; build command: `npm run build`.
4. Deploy.

## Notes before public launch
- The portrait asset is in `public/vaibhav-portrait.webp`.
- Replace/confirm the resume PDF before adding a public download link.
- Contact form currently uses a mailto workflow. It opens the visitor's email app; it does not submit to a backend.
- GitHub project links are linked to the five repositories visible on the supplied profile screenshot. Confirm that each repository's README and live-demo URL are correct.
- The RBAC and InternBridge summaries are deliberately conservative because their full details were not present in the supplied resume.
- Add certificate verification links if available.
- Review public contact details before launch.
- Add a custom domain, analytics and backend only if needed.

## Architecture
This version is frontend-only. Vercel is sufficient for the current feature set. A Render backend is not required unless a server-side contact endpoint, database or other API is added later.
