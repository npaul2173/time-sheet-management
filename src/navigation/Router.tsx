import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { AuthProvider } from '@/context/authContext';
import AppLayout from '@/layouts/AppLayout';
import Login from '@/pages/auth/login';
import { DashboardScreen } from '@/pages/dashboard';
import { HomePage } from '../pages/Home.page';
import { ProtectedRoute } from './protectedRoute';

const router = createBrowserRouter([
  {
    path: '/login',
    element: <Login />, // public
  },
  {
    element: <ProtectedRoute element={<AppLayout />} />, // 👈 wrap layout with auth check
    children: [
      {
        path: '/',
        element: <HomePage />,
      },
      {
        path: '/home',
        element: <DashboardScreen />,
      },
    ],
  },
]);

export function Router() {
  return (
    <AuthProvider>
      <RouterProvider router={router} />
    </AuthProvider>
  );
}
