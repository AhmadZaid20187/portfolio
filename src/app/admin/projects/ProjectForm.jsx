'use client';

import { useActionState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { saveProject } from '../actions';

const VISUALS = [
  { value: 'pv-01', label: 'Green' },
  { value: 'pv-02', label: 'Violet' },
  { value: 'pv-03', label: 'Magenta' },
];

// Turn a saved project into the flat values the form fields use.
function toValues(project) {
  if (!project) return { published: true, visualClass: 'pv-01' };
  const cs = project.caseStudy || {};
  return {
    title: project.title,
    subtitle: project.subtitle,
    description: project.description,
    technologies: (project.technologies || []).join(', '),
    liveUrl: project.liveUrl || '',
    githubUrl: project.githubUrl || '',
    visualClass: project.visualClass || 'pv-01',
    visualLabel: project.visualLabel || '',
    currentImageUrl: project.imageUrl || '',
    overview: cs.overview,
    problem: cs.problem,
    solution: cs.solution,
    features: (cs.features || []).join('\n'),
    technology: cs.technology,
    learned: cs.learned,
    published: project.published !== false,
  };
}

function Field({ label, name, hint, error, values, textarea, rows = 3, ...props }) {
  const Tag = textarea ? 'textarea' : 'input';
  return (
    <label className="admin-field">
      <span>{label}</span>
      <Tag name={name} defaultValue={values[name] ?? ''} rows={textarea ? rows : undefined}
        aria-invalid={error ? 'true' : undefined} {...props} />
      {hint && !error && <small className="admin-muted">{hint}</small>}
      {error && <small className="admin-error">{error}</small>}
    </label>
  );
}

export default function ProjectForm({ project }) {
  const router = useRouter();
  const [state, action, pending] = useActionState(saveProject, {
    errors: {},
    message: null,
    values: toValues(project),
  });

  // New project saved: go back to the list.
  useEffect(() => {
    if (state.isNew && state.id) router.push('/admin?notice=saved');
  }, [state, router]);

  const values = state.project ? toValues(state.project) : state.values;
  const errors = state.errors || {};
  const originalId = state.project?.id || project?.id || '';

  return (
    // The key remounts the form after each save so fields show the latest values.
    <form action={action} className="admin-form admin-project-form" key={JSON.stringify(values)}>
      <input type="hidden" name="originalId" value={originalId} />
      <input type="hidden" name="currentImageUrl" value={values.currentImageUrl || ''} />

      {state.message && <p className="admin-alert admin-alert-ok" role="status">{state.message}</p>}
      {errors.form && <p className="admin-alert admin-alert-error" role="alert">{errors.form}</p>}

      <fieldset>
        <legend>Card</legend>
        <Field label="Title *" name="title" values={values} error={errors.title} required maxLength={80} />
        <Field label="Subtitle" name="subtitle" values={values} maxLength={120}
          hint="One line under the title, e.g. “Livestock Marketplace & Booking Platform”." />
        <Field label="Short description" name="description" values={values} textarea rows={3} />
        <Field label="Technologies" name="technologies" values={values}
          hint="Separate with commas: Next.js, MongoDB, Tailwind CSS" />
        <div className="admin-grid-2">
          <Field label="Live demo URL" name="liveUrl" type="url" placeholder="https://"
            values={values} error={errors.liveUrl} />
          <Field label="GitHub URL" name="githubUrl" type="url" placeholder="https://github.com/…"
            values={values} error={errors.githubUrl} />
        </div>
      </fieldset>

      <fieldset>
        <legend>Image</legend>
        <div className="admin-grid-2">
          <label className="admin-field">
            <span>Background colour (used when there is no image)</span>
            <select name="visualClass" defaultValue={values.visualClass || 'pv-01'}>
              {VISUALS.map((v) => <option key={v.value} value={v.value}>{v.label}</option>)}
            </select>
          </label>
          <Field label="Label on the card" name="visualLabel" values={values} maxLength={40}
            hint="Shown on the coloured card, e.g. QURBANIHAT.APP" />
        </div>
        {values.currentImageUrl && (
          <div className="admin-current-image">
            <img src={values.currentImageUrl} alt="Current project screenshot" />
            <label className="admin-check">
              <input type="checkbox" name="removeImage" /> Remove this image
            </label>
          </div>
        )}
        <label className="admin-field">
          <span>{values.currentImageUrl ? 'Replace screenshot' : 'Screenshot (optional)'}</span>
          <input type="file" name="image" accept="image/png,image/jpeg,image/webp,image/gif" />
          {errors.image ? <small className="admin-error">{errors.image}</small>
            : <small className="admin-muted">PNG, JPG, WebP or GIF, up to 2 MB. A 16:10 image looks best.</small>}
        </label>
      </fieldset>

      <fieldset>
        <legend>Case study</legend>
        <Field label="Overview" name="overview" values={values} textarea />
        <Field label="Problem" name="problem" values={values} textarea />
        <Field label="Solution" name="solution" values={values} textarea />
        <Field label="Features" name="features" values={values} textarea rows={4} hint="One feature per line." />
        <Field label="Technology" name="technology" values={values} textarea rows={2} />
        <Field label="What I learned" name="learned" values={values} textarea />
      </fieldset>

      <label className="admin-check">
        <input type="checkbox" name="published" defaultChecked={values.published !== false} />
        Show this project on the site
      </label>

      <div className="admin-form-actions">
        <button className="admin-btn admin-btn-primary" type="submit" disabled={pending}>
          {pending ? 'Saving…' : project ? 'Save changes' : 'Add project'}
        </button>
        <Link href="/admin" className="admin-btn admin-btn-ghost">Back to projects</Link>
      </div>
    </form>
  );
}
