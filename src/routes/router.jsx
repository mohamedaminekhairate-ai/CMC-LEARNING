import { createBrowserRouter } from 'react-router-dom';
import ProtectedRoute from './ProtectedRoute';
import RoleGuard from './RoleGuard';
import { MainLayout } from '../components/MainLayout';

// Feature Pages (Converted to JS/JSX)
import { LoginPage } from '../features/auth/pages/LoginPage';
import { RegisterPage } from '../features/auth/pages/RegisterPage';
import { CoursesPage } from '../features/courses/pages/CoursesPage';
import { CourseDetailsPage } from '../features/courses/pages/CourseDetailsPage';
import { ForumPage } from '../features/forum/pages/ForumPage';
import { AdminDashboard } from '../features/admin/pages/AdminDashboard';

const Dashboard = () => (
  <div className="p-8">
    <h1 className="text-3xl font-bold mb-6">Dashboard Summary</h1>
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <div className="card">
        <h3 className="text-slate-500 text-sm font-medium">Enrolled Courses</h3>
        <p className="text-3xl font-bold">12</p>
      </div>
      <div className="card">
        <h3 className="text-slate-500 text-sm font-medium">Resources Downloaded</h3>
        <p className="text-3xl font-bold">45</p>
      </div>
      <div className="card">
        <h3 className="text-slate-500 text-sm font-medium">Forum Activity</h3>
        <p className="text-3xl font-bold">128</p>
      </div>
    </div>
  </div>
);

export const router = createBrowserRouter([
  {
    path: '/login',
    element: <LoginPage />,
  },
  {
    path: '/register',
    element: <RegisterPage />,
  },
  {
    path: '/',
    element: <ProtectedRoute />,
    children: [
      {
        element: <MainLayout />,
        children: [
          { path: '/', element: <Dashboard /> },
          { path: '/courses', element: <CoursesPage /> },
          { path: '/courses/:id', element: <CourseDetailsPage /> },
          { path: '/forum', element: <ForumPage /> },
          {
            element: <RoleGuard allowedRoles={['Admin']} />,
            children: [
              { path: '/admin', element: <AdminDashboard /> },
            ],
          },
        ],
      },
    ],
  },
]);
