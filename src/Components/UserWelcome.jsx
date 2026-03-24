


import { useNavigate } from "react-router-dom";

function UserWelcome() {
  const navigate = useNavigate();
  const userEmail = localStorage.getItem("userEmail");

  // Extract the username before the @ symbol
  const userName = userEmail ? userEmail.split("@")[0] : null;

  return (
    <div className="flex justify-center items-center h-full"> {/* Centering the content */}
      <div className="text-center"> {/* Keep text and button centered */}
        <h2 className="text-2xl font-semibold text-yellow-600">
          {userName ? `Welcome Back, ${userName}!` : "Welcome Back!"}
        </h2>
        <p className="text-gray-600">We're happy to see you at the Luxor Museum.</p>

        {/* Book Ticket Button */}
        <button
          onClick={() => navigate("/book-ticket")}
          className="mt-5 px-8 py-3 bg-yellow-500 hover:bg-yellow-600 text-black font-bold rounded-full transition duration-300 ease-in-out shadow-lg"
        >
          Book a Ticket
        </button>
      </div>
    </div>
  );
}

export default UserWelcome;
