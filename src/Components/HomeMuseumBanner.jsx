import { useNavigate } from "react-router-dom";

function HomeMuseumBanner() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  return (
    <div
    className="relative w-full h-[500px] bg-cover bg-center flex flex-col items-center justify-center text-white text-center"
    style={{
      backgroundImage: `url('/images/luxor-museum-exterior.jpg')`,
    }}
  >
    <div className="absolute inset-0 bg-black bg-opacity-50"></div>
  
    <div className="relative z-10">
      <h1 className="text-5xl font-extrabold drop-shadow-lg">
        Luxor Museum
      </h1>
      <p className="text-lg mt-3 drop-shadow-md">
        Discover the Treasures of Ancient Thebes
      </p>
      {token && (
        <button onClick={() => navigate("/book-ticket")} className="mt-5 px-8 py-3 bg-yellow-500 hover:bg-yellow-600 text-black font-bold rounded-full transition duration-300 ease-in-out shadow-lg">
          Book a Ticket
        </button>
      )}
    </div>
  </div>
  );
}

export default HomeMuseumBanner;
