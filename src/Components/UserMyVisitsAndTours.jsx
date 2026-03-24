

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { clearAuthAndRedirect } from "../utils/authUtils";

function UserBookings() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(false);
  const userEmail = localStorage.getItem("userEmail");
  const token = localStorage.getItem("token");
  const navigate = useNavigate();

  const fetchBookings = async () => {
    if (!userEmail || !token) {
      console.log("User not logged in or token missing.");
      return;
    }

    setLoading(true);
    try {
      const response = await fetch(
        `http://localhost:5000/api/booking/bookings?email=${userEmail}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      // Handle invalid/expired session
      if (response.status === 401 || response.status === 403) {
        clearAuthAndRedirect(navigate);
        return;
      }

      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
      }

      const data = await response.json();
      setBookings(data);
    } catch (error) {
      console.error("Failed to fetch bookings:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="mb-8">
      <h2 className="text-2xl font-semibold text-yellow-600 mb-4">My Bookings</h2>
      <button
        onClick={fetchBookings}
        className="mb-4 px-6 py-2 bg-yellow-500 text-black font-semibold rounded hover:bg-yellow-600 transition"
      >
        Retrieve My Bookings
      </button>

      {loading && <p className="text-gray-600">Loading bookings...</p>}

      {bookings.length > 0 ? (
        <ul className="space-y-3">
          {bookings.map((booking, index) => (
            <li key={index} className="bg-[#f8f3e7] p-4 rounded shadow-md">
              <p className="text-gray-700">
                <strong>Email:</strong> {booking.email}
              </p>
              <p className="text-gray-700">
                <strong>Visit Option:</strong> {booking.visitOption}
              </p>
              <p className="text-gray-700">
                <strong>Child Ticket:</strong> {booking.childTicket ? "Yes" : "No"}
              </p>
              {booking.childTicket && (
                <p className="text-sm text-gray-500">
                  <strong>Child Quantity:</strong> {booking.childQuantity}
                </p>
              )}
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-gray-600">No bookings available.</p>
      )}
    </section>
  );
}

export default UserBookings;
