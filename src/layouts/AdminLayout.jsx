import { Outlet } from 'react-router-dom';
import Navbar from '@/components/layout/Navbar';
import AdminSidebar from '@/components/layout/AdminSidebar';

export default function AdminLayout() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <div className="flex flex-1">
        <AdminSidebar />
        <main className="container-page flex-1 py-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
