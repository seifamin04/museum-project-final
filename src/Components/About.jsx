import React from "react";
import HomeNavigation from "./HomeNavigation"; 

function About() {
  const contributors = [
    {
      name: "Seif Ahmed",
      role: "System Developer",
      image: "public/images/seif230598.jpg",
    },
    {
      name: "Ahmed Moharam",
      role: "System Developer",
      image: "public/images/Ahmed236150.jpg",
    },
    {
      name: "Seif Allah Mohamed",
      role: "System Developer",
      image: "/images/contributors/sara.jpg",
    },
    {
      name: "Omar Osama",
      role: "System Developer",
      image: "/images/contributors/omar.jpg",
    }
  ];

  return (
    <div className="bg-[#f5efe0] text-gray-800 min-h-screen">
      {/* HomeNavigation at the top */}
      <HomeNavigation />

      {/* Header with background image */}
      <div
        className="bg-cover bg-center text-white py-52 text-center relative"
        style={{ backgroundImage: "url(/images/luxor-temple-exterior.jpg)" }}
      >
        <div className="absolute inset-0 bg-black bg-opacity-50"></div>
        <div className="relative z-10">
          <h1 className="text-5xl font-bold mb-4 text-gray-200">About Us</h1>
          <p className="text-lg text-gray-200">
            Telling our inspiring story from the very beginning to our days
          </p>
        </div>
      </div>

      {/* Content section */}
      <div className="px-6 py-10 space-y-12 text-lg leading-relaxed">
        {/* Museum Introduction */}
        <section>
          <h2 className="text-3xl font-bold mb-2 text-yellow-600">Museum Introduction</h2>
          <p className="text-gray-800">
            The Luxor Museum, situated on the east bank of the Nile, is home to some of the most
            important artifacts from Ancient Thebes. Since its establishment in 1975, it has stood
            as a beacon of ancient Egyptian heritage.
          </p>
          <p className="text-gray-800 mt-2">
            Unlike other museums in Egypt, the Luxor Museum offers a highly curated and focused collection
            of pieces mainly uncovered in Luxor and Karnak. Its architectural design allows for a peaceful,
            uncluttered experience that gives each artifact space to shine.
          </p>
        </section>

        {/* Mission and Vision */}
        <section>
          <h2 className="text-3xl font-bold mb-2 text-yellow-600">Mission & Vision</h2>
          <p className="text-gray-800">
            <strong>Mission:</strong> To preserve and showcase Egypt's ancient cultural heritage through
            interactive exhibits and educational programs. We aim to inspire curiosity and foster understanding
            of Egypt’s past through carefully curated experiences for both locals and tourists.
          </p>
          <p className="text-gray-800 mt-2">
            <strong>Vision:</strong> To be a world-leading museum that bridges ancient history with modern learning.
            We strive to set a new standard for accessibility, cultural preservation, and immersive engagement
            with one of the world’s oldest civilizations.
          </p>
        </section>

        {/* Collection Overview */}
        <section>
          <h2 className="text-3xl font-bold mb-2 text-yellow-600">Collection Overview</h2>
          <p className="text-gray-800">
            Our collection features mummies, statues, scrolls, and reliefs that speak to the grandeur and
            sophistication of ancient Egyptian society. From life-size sculptures of deities and kings to delicate
            papyri and funerary items, each object reflects the craftsmanship and spiritual beliefs of the era.
          </p>
          <p className="text-gray-800 mt-2">
            Highlights include pieces from the New Kingdom and the Amarna period—particularly those tied to
            Pharaoh Akhenaten and his revolutionary monotheistic reign. The museum also includes items recovered
            from Tutankhamun’s tomb and rediscovered statues from the cachette at Karnak Temple.
          </p>
        </section>

        {/* Contributors */}
        <section>
          <h2 className="text-3xl font-bold mb-6 text-center text-yellow-600">Meet the Team</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {contributors.map((person, index) => (
              <div key={index} className="bg-[#f8f3e7] p-4 rounded-lg shadow-md">
                <img
                  src={person.image}
                  alt={person.name}
                  className="w-24 h-24 mx-auto rounded-full object-cover mb-4 border border-gray-300"
                />
                <h3 className="text-lg font-semibold text-yellow-600">{person.name}</h3>
                <p className="text-gray-600">{person.role}</p>
              </div>
            ))}
          </div>
          <p className="text-gray-700 text-center mt-6">
            This digital system was proudly designed and implemented by our dedicated student development team
            as part of a university project. We combined creativity with historical accuracy to create a meaningful
            user experience for all museum visitors.
          </p>
        </section>
      </div>
    </div>
  );
}

export default About;
