import 'server-only';
import fs from 'node:fs/promises';
import path from 'node:path';

// Where the project list lives inside the repository.
const PROJECTS_PATH = 'src/content/projects.json';
const UPLOADS_DIR = 'public/uploads';

/**
 * Two storage modes:
 * - GitHub mode (GITHUB_TOKEN + GITHUB_REPO set): every save is a commit to the
 *   repo through the GitHub API, and Vercel redeploys the site.
 * - Local mode (no token): reads and writes the files on disk. Handy for
 *   `npm run dev`; it does not work on Vercel, whose file system is read-only.
 */
export function storageMode() {
  return process.env.GITHUB_TOKEN && process.env.GITHUB_REPO ? 'github' : 'local';
}

const branch = () => process.env.GITHUB_BRANCH || 'main';

async function github(apiPath, init = {}) {
  const res = await fetch(`https://api.github.com/repos/${process.env.GITHUB_REPO}${apiPath}`, {
    ...init,
    cache: 'no-store',
    headers: {
      Accept: 'application/vnd.github+json',
      Authorization: `Bearer ${process.env.GITHUB_TOKEN}`,
      'X-GitHub-Api-Version': '2022-11-28',
      ...(init.headers || {}),
    },
  });
  if (!res.ok && res.status !== 404) {
    const body = await res.text();
    throw new Error(`GitHub API ${res.status}: ${body.slice(0, 200)}`);
  }
  return res;
}

async function githubRead(filePath) {
  const res = await github(`/contents/${filePath}?ref=${encodeURIComponent(branch())}`);
  if (res.status === 404) return { content: null, sha: undefined };
  const json = await res.json();
  return { content: Buffer.from(json.content, 'base64'), sha: json.sha };
}

async function githubWrite(filePath, buffer, message, sha) {
  await github(`/contents/${filePath}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      message,
      content: buffer.toString('base64'),
      branch: branch(),
      ...(sha ? { sha } : {}),
    }),
  });
}

const localPath = (p) => path.join(/*turbopackIgnore: true*/ process.cwd(), p);

export async function readProjects() {
  if (storageMode() === 'github') {
    const { content } = await githubRead(PROJECTS_PATH);
    return content ? JSON.parse(content.toString('utf8')) : [];
  }
  try {
    return JSON.parse(await fs.readFile(localPath(PROJECTS_PATH), 'utf8'));
  } catch (err) {
    if (err.code === 'ENOENT') return [];
    throw err;
  }
}

export async function writeProjects(projects, message) {
  const buffer = Buffer.from(JSON.stringify(projects, null, 2) + '\n');
  if (storageMode() === 'github') {
    // Fetch the latest sha right before writing so we never overwrite a newer commit blindly.
    const { sha } = await githubRead(PROJECTS_PATH);
    await githubWrite(PROJECTS_PATH, buffer, message, sha);
    return;
  }
  await fs.writeFile(localPath(PROJECTS_PATH), buffer);
}

/** Saves an uploaded image and returns its public URL path (e.g. /uploads/x.png). */
export async function saveImage(fileName, buffer) {
  const filePath = `${UPLOADS_DIR}/${fileName}`;
  if (storageMode() === 'github') {
    await githubWrite(filePath, buffer, `Upload project image ${fileName}`);
  } else {
    await fs.mkdir(localPath(UPLOADS_DIR), { recursive: true });
    await fs.writeFile(localPath(filePath), buffer);
  }
  return `/uploads/${fileName}`;
}
