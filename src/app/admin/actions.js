'use server';

import crypto from 'node:crypto';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { checkPassword, createSession, destroySession, requireAdmin } from '@/lib/auth';
import { readProjects, writeProjects, saveImage, storageMode } from '@/lib/store';

const VISUALS = ['pv-01', 'pv-02', 'pv-03'];
const IMAGE_TYPES = { 'image/png': 'png', 'image/jpeg': 'jpg', 'image/webp': 'webp', 'image/gif': 'gif' };
const MAX_IMAGE_BYTES = 2 * 1024 * 1024;

/* ---------- auth ---------- */

export async function login(_prev, formData) {
  if (!checkPassword(formData.get('password') || '')) {
    return { error: 'Wrong password.' };
  }
  await createSession();
  redirect('/admin');
}

export async function logout() {
  await destroySession();
  redirect('/admin/login');
}

/* ---------- helpers ---------- */

const text = (formData, key) => String(formData.get(key) ?? '').trim();
const lines = (value) => value.split('\n').map((s) => s.trim()).filter(Boolean);

function slugify(value) {
  return value.toLowerCase().normalize('NFKD').replace(/[^\w\s-]/g, '')
    .trim().replace(/[\s_]+/g, '-').replace(/-+/g, '-').slice(0, 60);
}

function validUrl(value) {
  if (!value) return null;
  try {
    const url = new URL(value);
    return url.protocol === 'http:' || url.protocol === 'https:' ? url.toString() : undefined;
  } catch {
    return undefined;
  }
}

function afterChange() {
  revalidatePath('/');
  revalidatePath('/admin');
}

function savedMessage() {
  return storageMode() === 'github'
    ? 'Saved to GitHub. Your live site updates when Vercel finishes redeploying (about a minute).'
    : 'Saved.';
}

/* ---------- create / update ---------- */

export async function saveProject(_prev, formData) {
  await requireAdmin();

  const originalId = text(formData, 'originalId');
  const title = text(formData, 'title');
  const errors = {};
  if (!title) errors.title = 'Title is required.';

  const liveUrl = validUrl(text(formData, 'liveUrl'));
  const githubUrl = validUrl(text(formData, 'githubUrl'));
  if (liveUrl === undefined) errors.liveUrl = 'Enter a full URL starting with https://';
  if (githubUrl === undefined) errors.githubUrl = 'Enter a full URL starting with https://';

  const image = formData.get('image');
  const hasImage = image && typeof image === 'object' && image.size > 0;
  if (hasImage) {
    if (!IMAGE_TYPES[image.type]) errors.image = 'Use a PNG, JPG, WebP or GIF image.';
    else if (image.size > MAX_IMAGE_BYTES) errors.image = 'Image must be 2 MB or smaller.';
  }

  // Echo the submitted text back so the form keeps what was typed after an error.
  const submitted = Object.fromEntries(
    [...formData.entries()].filter(([k, v]) => typeof v === 'string' && !k.startsWith('$'))
  );
  submitted.published = formData.get('published') === 'on';

  if (Object.keys(errors).length) return { errors, message: null, values: submitted };

  try {
    const projects = await readProjects();
    const existingIndex = originalId ? projects.findIndex((p) => p.id === originalId) : -1;
    if (originalId && existingIndex === -1) {
      return { errors: { form: 'This project no longer exists. It may have been deleted.' }, values: submitted };
    }
    const existing = existingIndex >= 0 ? projects[existingIndex] : null;

    // Make a unique id (used as the React key and in the admin URL).
    let id = existing?.id || slugify(title) || `project-${Date.now()}`;
    if (!existing) {
      const base = id;
      for (let n = 2; projects.some((p) => p.id === id); n++) id = `${base}-${n}`;
    }

    let imageUrl = text(formData, 'currentImageUrl') || null;
    if (formData.get('removeImage') === 'on') imageUrl = null;
    if (hasImage) {
      const ext = IMAGE_TYPES[image.type];
      const name = `${id}-${crypto.randomBytes(4).toString('hex')}.${ext}`;
      imageUrl = await saveImage(name, Buffer.from(await image.arrayBuffer()));
    }

    const visualClass = VISUALS.includes(text(formData, 'visualClass')) ? text(formData, 'visualClass') : 'pv-01';

    const project = {
      id,
      title,
      subtitle: text(formData, 'subtitle'),
      description: text(formData, 'description'),
      visualClass,
      visualLabel: text(formData, 'visualLabel') || `${title.toUpperCase().replace(/\s+/g, '')}.APP`,
      technologies: text(formData, 'technologies').split(',').map((s) => s.trim()).filter(Boolean),
      liveUrl,
      githubUrl,
      caseStudy: {
        overview: text(formData, 'overview'),
        problem: text(formData, 'problem'),
        solution: text(formData, 'solution'),
        features: lines(text(formData, 'features')),
        technology: text(formData, 'technology'),
        learned: text(formData, 'learned'),
      },
      imageUrl,
      published: formData.get('published') === 'on',
    };

    if (existing) projects[existingIndex] = project;
    else projects.push(project);

    await writeProjects(projects, `${existing ? 'Update' : 'Add'} project: ${title}`);
    afterChange();
    return { errors: {}, message: savedMessage(), id, project, isNew: !existing };
  } catch (err) {
    console.error(err);
    return { errors: { form: `Could not save: ${err.message}` }, message: null, values: submitted };
  }
}

/* ---------- list actions ---------- */

export async function deleteProject(formData) {
  await requireAdmin();
  const id = text(formData, 'id');
  const projects = await readProjects();
  const project = projects.find((p) => p.id === id);
  if (!project) return;
  await writeProjects(projects.filter((p) => p.id !== id), `Delete project: ${project.title}`);
  afterChange();
  redirect(`/admin?notice=deleted`);
}

export async function moveProject(formData) {
  await requireAdmin();
  const id = text(formData, 'id');
  const direction = text(formData, 'direction') === 'up' ? -1 : 1;
  const projects = await readProjects();
  const i = projects.findIndex((p) => p.id === id);
  const j = i + direction;
  if (i === -1 || j < 0 || j >= projects.length) return;
  [projects[i], projects[j]] = [projects[j], projects[i]];
  await writeProjects(projects, `Reorder projects: move ${projects[j].title} ${direction < 0 ? 'up' : 'down'}`);
  afterChange();
  redirect(`/admin?notice=saved`);
}

export async function togglePublished(formData) {
  await requireAdmin();
  const id = text(formData, 'id');
  const projects = await readProjects();
  const project = projects.find((p) => p.id === id);
  if (!project) return;
  project.published = project.published === false;
  await writeProjects(projects, `${project.published ? 'Show' : 'Hide'} project: ${project.title}`);
  afterChange();
  redirect(`/admin?notice=saved`);
}
