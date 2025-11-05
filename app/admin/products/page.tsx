import { redirect } from 'next/navigation';
import { isAuthenticated } from '@/lib/auth';
import AdminSidebar from '@/components/AdminSidebar';
import ProductsManager from '@/components/ProductsManager';

export default async function ProductsPage() {
  const authenticated = await isAuthenticated();
  if (!authenticated) {
    redirect('/admin/login');
  }

  return (
    <div className="flex">
      <AdminSidebar />
      <main className="flex-1 p-8">
        <ProductsManager />
      </main>
    </div>
  );
}
