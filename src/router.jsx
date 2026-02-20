import { createHashRouter, Navigate } from 'react-router-dom';
import FrontendLayout from './layout/FrontendLayout';
import ProtectedRoute from './components/ProtectedRoute';
// Frontend pages
import Home from './views/front/Home';
import Products from './views/front/Products';
import SingleProduct from './views/front/SingleProduct';
import Cart from './views/front/Cart';
import Checkout from './views/front/Checkout';
import Login from './views/front/Login';
import NotFound from './views/front/NotFound';
// Admin pages
import AdminProducts from './views/admin/AdminProducts';
import AdminProductDetail from './views/admin/AdminProductDetail';
import AdminLayout from './layout/AdminLayout';
import AdminOrders from './views/admin/AdminOrders';

export const router = createHashRouter([
  // -------------------------
  //  FRONTEND ROUTES
  // -------------------------
  {
    path: '/',
    element: <FrontendLayout />,
    children: [
      { index: true, element: <Navigate to="/login" replace /> },
      { path: 'home', element: <Home /> },
      { path: 'products', element: <Products /> },
      { path: 'products/:id', element: <SingleProduct /> },
      { path: 'cart', element: <Cart /> },
      { path: 'checkout', element: <Checkout /> },
      { path: 'login', element: <Login /> },
      { path: '*', element: <NotFound /> },
    ],
  },
  // -------------------------
  // ADMIN ROUTES (PROTECTED)
  // -------------------------
  {
    path: '/admin',
    element: (
      <ProtectedRoute>
        {' '}
        <AdminLayout />{' '}
      </ProtectedRoute>
    ),
    children: [
      {
        index: true,
        element: <Navigate to="products" replace />,
      },
      { path: 'products', element: <AdminProducts /> },
      { path: 'products/:id', element: <AdminProductDetail /> },
      {
        path: 'order',
        element: <AdminOrders />,
      },
      {
        path: '*',
        element: <NotFound />,
      },
    ],
  },
]);
