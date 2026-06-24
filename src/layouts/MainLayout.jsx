import { Outlet } from 'react-router-dom';
import AnnouncementBar from '../components/AnnouncementBar/AnnouncementBar';
import Navbar from '../components/Navbar/Navbar';
import Footer from '../components/Footer/Footer';
import CartDrawer from '../components/CartDrawer/CartDrawer';

/**
 * Main Layout — wraps all public-facing pages
 * AnnouncementBar + Navbar + Page Content + Footer + CartDrawer overlay
 */
export default function MainLayout() {
  return (
    <>
      <AnnouncementBar />
      <Navbar />
      <div className="page-transition">
        <Outlet />
      </div>
      <Footer />
      <CartDrawer />
    </>
  );
}
