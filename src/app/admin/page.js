import Link from 'next/link';
import { requireAdmin } from '@/lib/auth';
import { readProjects, storageMode } from '@/lib/store';
import { deleteProject, moveProject, togglePublished } from './actions';
import AdminHeader from './AdminHeader';
import ConfirmButton from './ConfirmButton';


const NOTICES = {
  saved: 'Saved.',
  deleted: 'Project deleted.',
};

export default async function AdminHome({ searchParams }) {
  await requireAdmin();
  const { notice } = await searchParams;

  let projects = [];
  let loadError = null;
  try {
    projects = await readProjects();
  } catch (err) {
    loadError = err.message;
  }

  const live = projects.filter((p) => p.published !== false).length;

  return (
    <>
      <AdminHeader />
      <main className="admin-main">
        <div className="admin-page-head">
          <div>
            <div className="admin-eyebrow">PROJECTS</div>
            <h1 className="admin-title">Your work</h1>
            <p className="admin-muted">{projects.length} projects, {live} shown on the site.</p>
          </div>
          <Link href="/admin/projects/new" className="admin-btn admin-btn-primary">+ Add project</Link>
        </div>

        {notice && NOTICES[notice] && (
          <p className="admin-alert admin-alert-ok" role="status">
            {NOTICES[notice]}
            {storageMode() === 'github' && ' Your live site updates when Vercel finishes redeploying (about a minute).'}
          </p>
        )}
        {loadError && <p className="admin-alert admin-alert-error">Could not load projects: {loadError}</p>}

        {projects.length === 0 && !loadError ? (
          <div className="admin-empty">
            <p>No projects yet.</p>
            <Link href="/admin/projects/new" className="admin-btn admin-btn-primary">Add your first project</Link>
          </div>
        ) : (
          <ol className="admin-list">
            {projects.map((p, i) => (
              <li key={p.id} className="admin-row">
                <div className={`admin-thumb project-visual ${p.visualClass || 'pv-01'}`}>
                  {p.imageUrl ? <img src={p.imageUrl} alt="" /> : <span>{String(i + 1).padStart(2, '0')}</span>}
                </div>
                <div className="admin-row-info">
                  <div className="admin-row-title">
                    {p.title}
                    {p.published === false && <span className="admin-badge">HIDDEN</span>}
                  </div>
                  <div className="admin-muted admin-small">{p.subtitle}</div>
                  <div className="admin-tags">{(p.technologies || []).map((t) => <span key={t}>{t}</span>)}</div>
                </div>
                <div className="admin-row-actions">
                  <form action={moveProject}>
                    <input type="hidden" name="id" value={p.id} />
                    <input type="hidden" name="direction" value="up" />
                    <button className="admin-icon-btn" disabled={i === 0} aria-label={`Move ${p.title} up`}>↑</button>
                  </form>
                  <form action={moveProject}>
                    <input type="hidden" name="id" value={p.id} />
                    <input type="hidden" name="direction" value="down" />
                    <button className="admin-icon-btn" disabled={i === projects.length - 1} aria-label={`Move ${p.title} down`}>↓</button>
                  </form>
                  <form action={togglePublished}>
                    <input type="hidden" name="id" value={p.id} />
                    <button className="admin-btn admin-btn-ghost">{p.published === false ? 'Show' : 'Hide'}</button>
                  </form>
                  <Link href={`/admin/projects/${p.id}`} className="admin-btn">Edit</Link>
                  <form action={deleteProject}>
                    <input type="hidden" name="id" value={p.id} />
                    <ConfirmButton message={`Delete "${p.title}"? This cannot be undone from the dashboard.`}>Delete</ConfirmButton>
                  </form>
                </div>
              </li>
            ))}
          </ol>
        )}
      </main>
    </>
  );
}
