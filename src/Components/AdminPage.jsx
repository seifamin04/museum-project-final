import HomeNavigation from "./HomeNavigation";

function AdminPage() {
  return (
    <div className="bg-[#f5efe0] min-h-screen">
      <HomeNavigation />
      <div className="mx-auto px-4 py-12 max-w-4xl">
        <h1 className="text-3xl font-bold text-yellow-600 mb-4">Admin Dashboard</h1>
        <p className="text-gray-700 text-lg">Welcome to the admin panel. Admin-only content will go here once the backend supports it.</p>
      </div>
    </div>
  );
}

export default AdminPage;
