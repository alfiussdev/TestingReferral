import { redirect } from 'next/navigation';
import { isAuthenticated } from '@/lib/auth';
import AdminSidebar from '@/components/AdminSidebar';
import CategoriesManager from '@/components/CategoriesManager';

export default async function CategoriesPage() {
  const authenticated = await isAuthenticated();
  if (!authenticated) {
    redirect('/admin/login');
  }

  return (
    <div className="flex">
      <AdminSidebar />
      <main className="flex-1 p-8">
        <CategoriesManager />
      </main>
    </div>
  );
}
