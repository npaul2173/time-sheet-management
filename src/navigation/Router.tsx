import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import Login from '@/pages/auth/login';
import { HomePage } from '../pages/Home.page';

const router = createBrowserRouter([
  {
    path: '/',
    element: <HomePage />,
  },
  {
    path: '/login',
    element: <Login />,
  },
]);

export function Router() {
  return <RouterProvider router={router} />;
}
