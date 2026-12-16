import './admin.css';

// Every admin page depends on the login cookie and live data.
export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'Dashboard — Ahmad Zaid',
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }) {
  return <div className="admin">{children}</div>;
}
