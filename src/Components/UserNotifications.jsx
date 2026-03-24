

import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { clearAuthAndRedirect } from "../utils/authUtils";

function UserMessages() {
  const [messages, setMessages] = useState([]);
  const userEmail = localStorage.getItem("userEmail");
  const token = localStorage.getItem("token");
  const navigate = useNavigate();

  useEffect(() => {
    if (!userEmail || !token) {
      console.log("User not logged in or missing token.");
      return;
    }

    const fetchMessages = async () => {
      try {
        const response = await fetch(`http://localhost:5000/api/contact/messages?email=${userEmail}`, {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`,
          },
        });

        if (response.status === 401 || response.status === 403) {
          clearAuthAndRedirect(navigate);
          return;
        }

        if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`);
        }

        const data = await response.json();
        setMessages(data);
      } catch (error) {
        console.error("Failed to fetch messages:", error);
        alert("Failed to fetch messages. Please try again later.");
      }
    };

    fetchMessages();
  }, [userEmail, token, navigate]);

  const deleteMessage = async (messageId) => {
    try {
      const response = await fetch(`http://localhost:5000/api/contact/message/${messageId}`, {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
      });

      if (response.status === 401 || response.status === 403) {
        clearAuthAndRedirect(navigate);
        return;
      }

      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
      }

      setMessages(messages.filter(msg => msg._id !== messageId));
    } catch (error) {
      console.error("Error deleting message", error);
      alert("Failed to delete the message. Please try again later.");
    }
  };

  return (
    <section className="mb-8">
      <h2 className="text-2xl font-semibold text-yellow-600 mb-4">My Messages</h2>
      {messages.length === 0 ? (
        <p className="text-gray-600">No messages yet.</p>
      ) : (
        <ul className="space-y-3">
          {messages.map((msg) => (
            <li key={msg._id} className="border-l-4 border-yellow-500 pl-4 bg-[#f8f3e7] py-2 rounded shadow flex justify-between items-center">
              <div>
                <p className="text-lg text-gray-700">{msg.message}</p>
              </div>
              <button
                onClick={() => deleteMessage(msg._id)}
                className="bg-yellow-500 text-white px-4 py-2 rounded-md hover:bg-yellow-600"
              >
                Delete
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

export default UserMessages;

