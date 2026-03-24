
function UserFavourites() {
    return (
      <section className="mb-8">
        <h2 className="text-2xl font-semibold text-yellow-600 mb-4">Favorite Exhibits</h2>
        <ul className="space-y-4">
          <li className="flex justify-between bg-[#f8f3e7] p-4 rounded-md shadow-md">
            <span className="text-gray-600">Mummy of Ahmose I</span>
            <span className="text-sm text-gray-500">March 2025</span>
          </li>
          <li className="flex justify-between bg-[#f8f3e7] p-4 rounded-md shadow-md">
            <span className="text-gray-600">Scarab Amulet</span>
            <span className="text-sm text-gray-500">February 2025</span>
          </li>
        </ul>
      </section>
    );
  }
  
  export default UserFavourites;