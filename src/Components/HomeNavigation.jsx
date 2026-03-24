// import { Link } from "react-router-dom";

// function HomeNavigation() {
//   return (
//     <nav className="bg-gray-800 text-white p-3 flex justify-between items-center">
//       <div className="flex items-center">
//         <img src="/images/museum-logo.png" alt="Museum Logo" className="h-12 w-40 mr-2" />
//       </div>
//       <div className="flex space-x-4">
//         <Link to="/" className="hover:underline">Home</Link>
//         <Link to="/exhibits" className="hover:underline">Exhibits</Link>
//         <Link to="/about" className="hover:underline">About</Link>
//         <Link to="/contact-us" className="hover:underline">Contact</Link>
//         <Link to="/login" className="bg-blue-500 px-3 py-1 rounded">Login</Link>
//       </div>
//     </nav>
//   );
// }

// export default HomeNavigation;


// import { Link, useNavigate } from "react-router-dom";

// function HomeNavigation() {
//   const navigate = useNavigate();
//   const token = localStorage.getItem("token");  // Check if token is available (user logged in)

//   const handleLogout = () => {
//     localStorage.removeItem("token");
//     localStorage.removeItem("userEmail");
//     navigate("/login");  // Redirect to the login page after logging out
//   };

//   return (
//     <nav className="bg-gray-800 text-white p-3 flex justify-between items-center">
//       <div className="flex items-center">
//         <img src="/images/museum-logo.png" alt="Museum Logo" className="h-12 w-40 mr-2" />
//       </div>
//       <div className="flex space-x-4">
//         <Link to="/" className="hover:underline">Home</Link>
//         <Link to="/exhibits" className="hover:underline">Exhibits</Link>
//         <Link to="/about" className="hover:underline">About</Link>
//         <Link to="/contact-us" className="hover:underline">Contact</Link>

//         {/* If user is logged in, show Account Icon; otherwise, show Login */}
//         {token ? (
//           <div className="relative">
//             <button className="flex items-center text-white" onClick={() => navigate("/user-dashboard")}>
//               <i className="fas fa-user-circle text-2xl"></i> {/* Replace with an actual icon */}
//             </button>
//             <button onClick={handleLogout} className="ml-4 bg-red-500 px-3 py-1 rounded text-white">Logout</button>
//           </div>
//         ) : (
//           <Link to="/login" className="bg-blue-500 px-3 py-1 rounded">Login</Link>
//         )}
//       </div>
//     </nav>
//   );
// }

// export default HomeNavigation;


import { Link, useNavigate } from "react-router-dom";

function HomeNavigation() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const userEmail = localStorage.getItem("userEmail");
  const userName = userEmail ? userEmail.split("@")[0] : "Guest";

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("userEmail");
    localStorage.removeItem("userRole");
    navigate("/login");
  };

  const userRole = localStorage.getItem("userRole");

  return (
    <nav className="bg-gray-800 text-white p-3 flex justify-between items-center">
      <div className="flex items-center">
        <img src="/images/museum-logo.png" alt="Museum Logo" className="h-12 w-40 mr-2" />
      </div>
      <div className="flex space-x-4">
        <Link to="/" className="hover:underline">Home</Link>
        <Link to="/exhibits" className="hover:underline">Exhibits</Link>
        <Link to="/about" className="hover:underline">About</Link>
        <Link to="/contact-us" className="hover:underline">Contact</Link>

        {token ? (
          <div className="flex items-center gap-4">
            <Link to="/book-ticket" className="hover:underline">Book Ticket</Link>
            {userRole?.trim() === "admin" && (
              <Link to="/admin" className="hover:underline">Admin</Link>
            )}
            <Link to="/user-dashboard">
              <img
                src="/images/account.png"
                alt={`${userName}'s avatar`}
                className="w-8 h-8 rounded-full border-2 border-white cursor-pointer"
              />
            </Link>
            <button onClick={handleLogout} className="bg-red-500 px-3 py-1 rounded hover:bg-red-600">
              Logout
            </button>
          </div>
        ) : (
          <Link to="/login" className="bg-blue-500 px-3 py-1 rounded">Login</Link>
        )}
      </div>
    </nav>
  );
}

export default HomeNavigation;
