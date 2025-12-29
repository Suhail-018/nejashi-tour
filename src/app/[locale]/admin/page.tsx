import { getDashboardStats, getAllRegistrations } from '@/actions/admin';
import { getGalleryItems } from '@/actions/gallery';
import { checkAuth } from '@/actions/auth';
import { redirect } from 'next/navigation';
import Link from 'next/link';

// Components (Inline for simplicity, but should be separated in real app)
function StatCard({ title, value, color }: { title: string, value: number | string, color: string }) {
  return (
    <div className={`bg-white p-6 rounded-lg shadow-sm border-l-4 ${color}`}>
      <h3 className="text-gray-500 text-sm font-medium uppercase">{title}</h3>
      <p className="text-3xl font-bold text-gray-800 mt-2">{value}</p>
    </div>
  );
}

export default async function AdminDashboard() {
  // 1. Check Auth
  const isAuthenticated = await checkAuth();
  if (!isAuthenticated) {
    redirect('/admin/login');
  }

  // 2. Fetch Data
  const statsRes = await getDashboardStats();
  const registrationsRes = await getAllRegistrations();
  const galleryRes = await getGalleryItems();

  const stats = statsRes.success ? statsRes.data : null;
  const registrations = registrationsRes.success ? registrationsRes.data : [];
  const galleryItems = galleryRes.success ? galleryRes.data : [];

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-7xl mx-auto">
        <header className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
          <div className="space-x-4">
            <Link href="/" className="text-gray-600 hover:text-gray-900">View Site</Link>
            {/* Logout button would go here */}
          </div>
        </header>

        {/* Stats Grid */}
        {stats && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <StatCard title="Total Registrations" value={stats.total} color="border-blue-500" />
            <StatCard title="Pending" value={stats.pending} color="border-yellow-500" />
            <StatCard title="Confirmed" value={stats.confirmed} color="border-green-500" />
          </div>
        )}

        {/* Registrations Table */}
        <div className="bg-white rounded-lg shadow overflow-hidden mb-8">
          <div className="px-6 py-4 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-800">Recent Registrations</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Contact</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Package</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {registrations?.map((reg: any) => (
                  <tr key={reg.id}>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-gray-900">{reg.fullName}</div>
                      <div className="text-sm text-gray-500">{reg.nationality}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">{reg.email}</div>
                      <div className="text-sm text-gray-500">{reg.phone}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-blue-100 text-blue-800">
                        {reg.packageType}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                        reg.status === 'CONFIRMED' ? 'bg-green-100 text-green-800' : 
                        reg.status === 'PENDING' ? 'bg-yellow-100 text-yellow-800' : 'bg-red-100 text-red-800'
                      }`}>
                        {reg.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {new Date(reg.createdAt).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      {reg.ticketUrl && (
                        <a href={reg.ticketUrl} target="_blank" rel="noopener noreferrer" className="text-indigo-600 hover:text-indigo-900 mr-4">
                          Ticket
                        </a>
                      )}
                      {/* Actions would be client components calling server actions */}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Gallery Section */}
        <div className="bg-white rounded-lg shadow overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-200 flex justify-between items-center">
            <h2 className="text-lg font-semibold text-gray-800">Gallery Items</h2>
            <button className="bg-blue-600 text-white px-4 py-2 rounded text-sm hover:bg-blue-700">
              Add New Item
            </button>
          </div>
          <div className="p-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
            {galleryItems?.map((item: any) => (
              <div key={item.id} className="border rounded-lg overflow-hidden">
                <div className="h-32 bg-gray-200 relative">
                  {item.type === 'IMAGE' ? (
                    <img src={item.url} alt="Gallery" className="w-full h-full object-cover" />
                  ) : (
                    <div className="flex items-center justify-center h-full text-gray-500">Video</div>
                  )}
                </div>
                <div className="p-2">
                  <p className="text-sm font-medium truncate">{item.category}</p>
                  <p className="text-xs text-gray-500">{new Date(item.createdAt).toLocaleDateString()}</p>
                </div>
              </div>
            ))}
            {galleryItems?.length === 0 && (
              <p className="text-gray-500 col-span-full text-center py-4">No gallery items found.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
