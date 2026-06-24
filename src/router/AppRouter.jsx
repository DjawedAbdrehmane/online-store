import { lazy, Suspense } from 'react';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import MainLayout from '../layouts/MainLayout';
import AuthLayout from '../layouts/AuthLayout';
import Spinner from '../components/Spinner/Spinner';

// --- Lazy-loaded page components (code splitting) ---
const HomePage = lazy(() => import('../features/home/HomePage'));
const ProductListingPage = lazy(() => import('../features/products/ProductListingPage'));
const ProductDetailPage = lazy(() => import('../features/products/ProductDetailPage'));
const CartPage = lazy(() => import('../features/cart/CartPage'));
const LoginPage = lazy(() => import('../features/auth/LoginPage'));
const RegisterPage = lazy(() => import('../features/auth/RegisterPage'));

// Suspense wrapper
function SuspenseFallback() {
  return <Spinner size={48} />;
}

function LazyPage({ children }) {
  return <Suspense fallback={<SuspenseFallback />}>{children}</Suspense>;
}

// --- Route Configuration ---
const router = createBrowserRouter([
  {
    path: '/',
    element: <MainLayout />,
    children: [
      {
        index: true,
        element: (
          <LazyPage>
            <HomePage />
          </LazyPage>
        ),
      },
      {
        path: 'shop',
        element: (
          <LazyPage>
            <ProductListingPage />
          </LazyPage>
        ),
      },
      {
        path: 'shop/:collection',
        element: (
          <LazyPage>
            <ProductListingPage />
          </LazyPage>
        ),
      },
      {
        path: 'product/:slug',
        element: (
          <LazyPage>
            <ProductDetailPage />
          </LazyPage>
        ),
      },
      {
        path: 'cart',
        element: (
          <LazyPage>
            <CartPage />
          </LazyPage>
        ),
      },
    ],
  },
  {
    element: <AuthLayout />,
    children: [
      {
        path: 'login',
        element: (
          <LazyPage>
            <LoginPage />
          </LazyPage>
        ),
      },
      {
        path: 'register',
        element: (
          <LazyPage>
            <RegisterPage />
          </LazyPage>
        ),
      },
    ],
  },
  {
    path: '*',
    element: <MainLayout />,
    children: [
      {
        path: '*',
        element: (
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            minHeight: '50vh',
            gap: '1rem',
            textAlign: 'center',
            padding: '2rem',
          }}>
            <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: '2.25rem' }}>
              404
            </h1>
            <p style={{ color: '#888' }}>
              The page you're looking for doesn't exist.
            </p>
            <a
              href="/"
              style={{
                padding: '0.75rem 1.5rem',
                backgroundColor: '#EC4899',
                color: '#fff',
                borderRadius: '9999px',
                textDecoration: 'none',
                fontSize: '0.875rem',
                fontWeight: '500',
              }}
            >
              Go Home
            </a>
          </div>
        ),
      },
    ],
  },
]);

export default function AppRouter() {
  return <RouterProvider router={router} />;
}
