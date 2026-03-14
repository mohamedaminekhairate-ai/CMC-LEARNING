import { Link, Outlet, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { logout } from '../features/auth/store/authSlice';
import { useAuth } from '../features/auth/hooks/useAuth';
import { LayoutDashboard, BookOpen, FileText, MessageSquare, Shield, LogOut, User } from 'lucide-react';

export const MainLayout = () => {
  const { user, isAdmin } = useAuth();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
  };

  const navItems = [
    { title: 'Dashboard', icon: <LayoutDashboard size={20} />, href: '/' },
    { title: 'Courses', icon: <BookOpen size={20} />, href: '/courses' },
    { title: 'Resources', icon: <FileText size={20} />, href: '/resources' },
    { title: 'Forum', icon: <MessageSquare size={20} />, href: '/forum' },
  ];

  if (isAdmin) {
    navItems.push({ title: 'Admin', icon: <Shield size={20} />, href: '/admin' });
  }

  return (
    <div className="flex h-screen bg-slate-50">
      <aside className="w-64 bg-white border-r border-slate-200 flex flex-col">
        <div className="p-6 border-b border-slate-200">
          <h2 className="text-xl font-bold text-indigo-600">CMC-Learning</h2>
        </div>
        <nav className="flex-1 p-4 space-y-2">
          {navItems.map((item) => (
            <Link
              key={item.href}
              to={item.href}
              className="flex items-center gap-3 px-4 py-2.5 text-slate-600 hover:bg-slate-100 hover:text-indigo-600 rounded-lg transition-colors font-medium"
            >
              {item.icon}
              {item.title}
            </Link>
          ))}
        </nav>
        <div className="p-4 border-t border-slate-200">
          <button
            onClick={handleLogout}
            className="flex items-center gap-3 px-4 py-2.5 w-full text-slate-600 hover:bg-red-50 hover:text-red-600 rounded-lg transition-colors font-medium"
          >
            <LogOut size={20} />
            Logout
          </button>
        </div>
      </aside>

      <main className="flex-1 flex flex-col overflow-hidden">
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-end px-8 gap-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600">
              <User size={18} />
            </div>
            <span className="font-medium text-slate-700">{user?.name}</span>
            <span className="text-xs bg-indigo-100 text-indigo-700 px-2 py-0.5 rounded-full uppercase font-bold">
              {user?.role}
            </span>
          </div>
        </header>

        <section className="flex-1 overflow-y-auto">
          <Outlet />
        </section>
      </main>
    </div>
  );
};
