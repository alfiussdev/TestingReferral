import { redirect } from 'next/navigation';
import { isAuthenticated } from '@/lib/auth';
import { ClickModel, ProductModel, CategoryModel } from '@/lib/models';
import AdminSidebar from '@/components/AdminSidebar';

export default async function DashboardPage() {
  const authenticated = await isAuthenticated();
  if (!authenticated) {
    redirect('/admin/login');
  }

  const stats = ClickModel.getStats();
  const products = ProductModel.getAll();
  const categories = CategoryModel.getAll();

  return (
    <div className="flex">
      <AdminSidebar />
      <main className="flex-1 p-8">
        <h1 className="text-3xl font-bold mb-8">Dashboard</h1>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white p-6 rounded-lg shadow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Total Products</p>
                <p className="text-3xl font-bold mt-2">{products.length}</p>
              </div>
              <div className="text-4xl">🎁</div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Total Clicks</p>
                <p className="text-3xl font-bold mt-2">{stats.totalClicks}</p>
              </div>
              <div className="text-4xl">👆</div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Total Categories</p>
                <p className="text-3xl font-bold mt-2">{categories.length}</p>
              </div>
              <div className="text-4xl">📁</div>
            </div>
          </div>
        </div>

        {/* Top Products */}
        <div className="bg-white p-6 rounded-lg shadow mb-8">
          <h2 className="text-2xl font-bold mb-4">Top Products by Clicks</h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-3 px-4">Product</th>
                  <th className="text-right py-3 px-4">Clicks</th>
                </tr>
              </thead>
              <tbody>
                {stats.clicksByProduct.length === 0 ? (
                  <tr>
                    <td colSpan={2} className="text-center py-4 text-gray-500">
                      No data yet
                    </td>
                  </tr>
                ) : (
                  stats.clicksByProduct.map((item: any) => (
                    <tr key={item.id} className="border-b hover:bg-gray-50">
                      <td className="py-3 px-4">{item.title_en}</td>
                      <td className="text-right py-3 px-4 font-semibold">
                        {item.clicks}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Clicks by Day */}
        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-2xl font-bold mb-4">Clicks by Day (Last 30 Days)</h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-3 px-4">Date</th>
                  <th className="text-right py-3 px-4">Clicks</th>
                </tr>
              </thead>
              <tbody>
                {stats.clicksByDay.length === 0 ? (
                  <tr>
                    <td colSpan={2} className="text-center py-4 text-gray-500">
                      No data yet
                    </td>
                  </tr>
                ) : (
                  stats.clicksByDay.map((item: any) => (
                    <tr key={item.date} className="border-b hover:bg-gray-50">
                      <td className="py-3 px-4">{item.date}</td>
                      <td className="text-right py-3 px-4 font-semibold">
                        {item.clicks}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
}
