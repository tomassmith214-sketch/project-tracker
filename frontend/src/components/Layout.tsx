import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

import { useAuthStore } from '../store/auth.store';

export function Layout({ children }: { children: React.ReactNode }) {
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 4);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <header
        className={`sticky top-0 z-10 border-b bg-white transition-shadow duration-200 ${
          scrolled ? 'border-gray-200 shadow-sm' : 'border-transparent'
        }`}
      >
        <div className="mx-auto flex h-14 max-w-5xl items-center justify-between px-4 sm:px-6">
          <Link to="/projects" className="font-semibold text-gray-900 transition-colors hover:text-blue-600">
            Project Tracker
          </Link>
          <div className="flex items-center gap-4">
            <span className="hidden max-w-[200px] truncate text-sm text-gray-500 sm:block">{user?.email}</span>
            <button onClick={handleLogout} className="text-sm text-gray-600 transition-colors hover:text-red-600">
              Logout
            </button>
          </div>
        </div>
      </header>
      <main className="mx-auto max-w-5xl px-4 py-8">{children}</main>
    </div>
  );
}
