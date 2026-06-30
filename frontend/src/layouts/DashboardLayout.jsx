import { Outlet } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const DashboardLayout = () => {
  return (
    <div className="min-vh-100 d-flex flex-column bg-dark">
      <Navbar />
      <main className="content flex-fill">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};

export default DashboardLayout;
