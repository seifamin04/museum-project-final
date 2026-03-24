// import HomeNavigation from "./HomeNavigation";
// import UserWelcome from "./UserWelcome";
// import UserFavourites from "./UserFavourites";
// import UserBookings from "./UserMyVisitsAndTours"; // updated file
// import UserMessages from "./UserNotifications";     // updated file


// function UserDashboard() {
//   return (
//     <div className="bg-[#f5efe0] min-h-screen"> {/* System-wide background color */}
//       {/* HomeNavigation at the top */}
//       <HomeNavigation />

//       {/* Page content */}
//       <div className="mx-auto px-4 py-6">
//         <UserWelcome />
//         <UserFavourites />
//         <UserBookings />
//         <UserMessages />
//       </div>
//     </div>
//   );
// }

// export default UserDashboard;


import { useNavigate } from "react-router-dom";
import HomeNavigation from "./HomeNavigation";
import UserWelcome from "./UserWelcome";
import UserFavourites from "./UserFavourites";
import UserBookings from "./UserMyVisitsAndTours";
import UserMessages from "./UserNotifications";

function UserDashboard() {
  const navigate = useNavigate();
  
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("userEmail");
    localStorage.removeItem("userRole");
    navigate("/login");
  };

  return (
    <div className="bg-[#f5efe0] min-h-screen">
      <HomeNavigation />
      
      <div className="mx-auto px-4 py-6">
        <UserWelcome />
        <UserFavourites />
        <UserBookings />
        <UserMessages />
        
        {/* Logout Button on the Dashboard */}
        <button 
          onClick={handleLogout} 
          className="bg-red-500 px-6 py-3 rounded text-white mt-6"
        >
          Logout
        </button>
      </div>
    </div>
  );
}

export default UserDashboard;

