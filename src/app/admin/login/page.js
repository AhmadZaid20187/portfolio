import { redirect } from 'next/navigation';
import { isAdminConfigured, isLoggedIn } from '@/lib/auth';
import LoginForm from './LoginForm';

export default async function LoginPage() {
  if (await isLoggedIn()) redirect('/admin');

  return (
    <div className="admin-login">
      <div className="admin-card">
        <div className="admin-eyebrow">ADMIN / SIGN IN</div>
        <h1 className="admin-title">Dashboard</h1>
        {isAdminConfigured() ? (
          <LoginForm />
        ) : (
          <p className="admin-alert admin-alert-error">
            The dashboard is locked because <code>ADMIN_PASSWORD</code> is not set. Add it to your
            environment variables (see the README) and restart or redeploy.
          </p>
        )}
      </div>
    </div>
  );
}
