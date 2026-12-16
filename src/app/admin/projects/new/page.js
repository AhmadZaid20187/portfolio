import { requireAdmin } from '@/lib/auth';
import AdminHeader from '../../AdminHeader';
import ProjectForm from '../ProjectForm';

export default async function NewProjectPage() {
  await requireAdmin();
  return (
    <>
      <AdminHeader />
      <main className="admin-main">
        <div className="admin-eyebrow">PROJECTS / NEW</div>
        <h1 className="admin-title">Add a project</h1>
        <ProjectForm />
      </main>
    </>
  );
}
