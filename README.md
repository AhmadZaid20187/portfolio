# Ahmad Zaid — Portfolio

Personal portfolio built with Next.js, plus a private dashboard at **`/admin`** for adding, editing, reordering and hiding projects without touching code.

## How the dashboard saves

Projects live in [`src/content/projects.json`](src/content/projects.json). Uploaded screenshots go in `public/uploads/`.

- **On Vercel (GitHub mode):** every save in the dashboard is a commit to this repo through the GitHub API. Vercel sees the commit and redeploys, so the live site updates in about a minute.
- **On your computer (local mode):** with no GitHub token set, saves are written straight to the files on disk, so you can try things with `npm run dev` and commit them yourself.

The badge in the dashboard header shows which mode is active.

## Setup on Vercel

Add these in **Vercel → your project → Settings → Environment Variables**, then redeploy:

| Variable | Value |
| --- | --- |
| `ADMIN_PASSWORD` | A long password you will use to sign in at `/admin`. |
| `AUTH_SECRET` | Optional. A long random string used to sign the login cookie. If unset, the password is used. Changing it signs everyone out. |
| `GITHUB_TOKEN` | A fine-grained personal access token (see below). |
| `GITHUB_REPO` | `AhmadZaid20187/portfolio` |
| `GITHUB_BRANCH` | Optional. The branch Vercel deploys from. Defaults to `main`. |

### Creating the GitHub token

1. Go to GitHub → **Settings → Developer settings → Personal access tokens → Fine-grained tokens → Generate new token**.
2. **Repository access:** *Only select repositories* → `portfolio`.
3. **Permissions → Repository permissions → Contents:** *Read and write*. Nothing else is needed.
4. Copy the token into `GITHUB_TOKEN` on Vercel.

## Local development

```bash
npm install
echo "ADMIN_PASSWORD=choose-a-password" > .env.local
npm run dev
```

Open http://localhost:3000 for the site and http://localhost:3000/admin for the dashboard.

## Notes

- Images must be PNG, JPG, WebP or GIF and 2 MB or smaller.
- A newly uploaded image only appears on the live site (and in the dashboard preview) after Vercel finishes the redeploy.
- Deleting a project removes it from the list; its uploaded image stays in `public/uploads/` and can be cleaned up by hand.
