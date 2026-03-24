import { useNavigate } from "react-router-dom";

function HomeFeaturedExhibits() {

  const navigate = useNavigate(); 

    const exhibits = [
      {
        id: 1,
        title: "Papyrus of Hunufer",
        description: "A scroll showing Hunefer’s path through the afterlife.",
        image: "public/images/papyrus-of-hunufer.jpg"
      },
      {
        id: 2,
        title: "Reliefs from Akhenaten's Temple",
        description: "Intricate carvings from the Amarna period.",
        image: "public/images/akhnaton's-relief.jpg"
      },
      {
        id: 3,
        title: "Mummy of Ahmose I",
        description: "The preserved remains of the founder of the 18th Dynasty.",
        image: "/images/MummyofAhmoseI.jpg"
      }
    ];
  
    return (
      <div className="p-6 text-center">
        <h2 className="text-3xl font-bold mb-2">Featured Exhibits</h2>
        <h4 className="text-xl font-bold mb-2">Discover some of the Museum's most well known Masterpeices</h4>
        <div className="grid md:grid-cols-3 gap-6">
          {exhibits.map((exhibit) => (
            <div key={exhibit.id} className="bg-white shadow-lg rounded-lg overflow-hidden">
              <img src={exhibit.image} alt={exhibit.title} className="w-full h-56 object-cover" />
              <div className="p-4">
                <h3 className="text-xl font-semibold">{exhibit.title}</h3>
                <p className="text-gray-600 mt-2">{exhibit.description}</p>
                <button className="mt-4 px-4 py-2 bg-gray-800 text-white font-semibold rounded hover:bg-blue-600"
                onClick={() => navigate("/exhibits")}>
                  View More
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }
  
  export default HomeFeaturedExhibits;
  