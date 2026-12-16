import { notFound } from 'next/navigation';
import { requireAdmin } from '@/lib/auth';
import { readProjects } from '@/lib/store';
import AdminHeader from '../../AdminHeader';
import ProjectForm from '../ProjectForm';


export default async function EditProjectPage({ params }) {
  await requireAdmin();
  const { id } = await params;
  const project = (await readProjects()).find((p) => p.id === id);
  if (!project) notFound();

  return (
    <>
      <AdminHeader />
      <main className="admin-main">
        <div className="admin-eyebrow">PROJECTS / EDIT</div>
        <h1 className="admin-title">{project.title}</h1>
        <ProjectForm project={project} />
      </main>
    </>
  );
}
