import Link from 'next/link';
import { logout } from './actions';
import { storageMode } from '@/lib/store';

export default function AdminHeader() {
  const mode = storageMode();
  return (
    <header className="admin-header">
      <Link href="/admin" className="admin-brand">AZ <span>/ DASHBOARD</span></Link>
      <div className="admin-header-right">
        <span className={`admin-badge ${mode === 'github' ? 'is-ok' : ''}`}
          title={mode === 'github' ? 'Saves are committed to GitHub' : 'Saves are written to files on this machine'}>
          {mode === 'github' ? 'SAVING TO GITHUB' : 'LOCAL FILES'}
        </span>
        <Link href="/" className="admin-link" target="_blank">View site ↗</Link>
        <form action={logout}>
          <button className="admin-btn admin-btn-ghost" type="submit">Sign out</button>
        </form>
      </div>
    </header>
  );
}
