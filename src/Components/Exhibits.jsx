import React from "react";
import HomeNavigation from "./HomeNavigation"; 

const exhibits = [
    {
        title: "The Papyrus of Hunefer (Book of the Dead)",
        img: "public/images/papyrus-of-hunufer.jpg", 
        description:"The Papyrus of Hunefer is a beautifully illustrated scroll that depicts the journey of the soul through the afterlife. It includes the famous 'Weighing of the Heart' scene and shows the judgment process before Osiris.",
        facts: ["Discovered in the Tomb of Hunefer at Thebes","Dates back to the 19th Dynasty (c. 1275 BCE)","Shows Hunefer's journey in the afterlife, guided by gods and deities",
        ]
      }
      ,
  {
    title: "Mummy of Ahmose I",
    img: "public/images/MummyofAhmoseI.jpg",
    description:"The Mummy of Ahmose I was key in expelling the Hyksos and reunifying Egypt. His well-preserved remains offer insight into royal embalming techniques of the New Kingdom.",
    facts: ["Ahmose I was the founder of the 18th dynasty","The mummy was discovered in 1881 in Deir el-Bahari","Ahmose I is credited with expelling the Hyksos from Egypt",]
  },
  {
    title: "The Pectoral of Amenemhat II",
    img: "public/images/pectoral.jpg", 
    description:"The Pectoral of Amenemhat II was discovered in the tomb of Amenemhat II. It is made of gold and semi-precious stones and reflects the ancient Egyptian mastery in jewelry making..",
    facts: ["Found in the tomb of Amenemhat II","Made from gold and semi-precious stones","A symbol of the afterlife and eternity"]
  },
  {
    title: "Canopic Jars",
    img: "public/images/canopic-jars.jpeg",
    description: "Used in mummification rituals to store and preserve the viscera of their owner for the afterlife.",
    facts: ["Represented four protective deities", "Common in burial tombs", "Made from alabaster or pottery"]
  },
  {
    title: "Reliefs from Akhenaten's Temple",
    img: "public/images/akhnaton's-relief.jpg", 
    description:"These reliefs depict scenes from the reign of Akhenaten, focusing on his monotheistic worship of Aten and his family life.",
    facts: ["Depicts scenes of Akhenaten, his queen Nefertiti, and their daughters","Found at the Temple of Aten in Amarna, Egypt","Dates back to the 18th Dynasty (c. 1350 BCE)"
    ]
  },
  {
    title: "Scarab Amulet",
    img: "public/images/scarab-amulet.jpg",
    description: "A symbol of rebirth and protection, scarab amulets were widely used in ancient Egyptian daily life and burial practices.",
    facts: ["Symbol of transformation", "Common in jewelry", "Associated with the sun god Ra"]
  }
];

function ExhibitsPage() {
  return (
    <div className="min-h-screen bg-[#f8f3e7]">
      <HomeNavigation />
      <div className="p-6 pt-20">
        <h1 className="text-4xl font-bold text-center text-yellow-600 mb-12">Museum Exhibits</h1>

        {exhibits.map((item, index) => (
          <div
            key={index}
            className={`flex flex-col md:flex-row items-center mb-16 gap-6 ${index % 2 !== 0 ? "md:flex-row-reverse" : ""}`}
          >
            <img
              src={item.img}
              alt={item.title}
              className="w-full md:w-1/2 h-64 object-cover rounded-xl shadow-md border-4 border-yellow-500"
            />

            <div className="w-full md:w-1/2 bg-white p-6 rounded-xl shadow-lg border-l-4 border-yellow-400">
              <h2 className="text-2xl font-bold text-yellow-600 mb-2">{item.title}</h2>
              <p className="text-gray-700 mb-4">{item.description}</p>
              <ul className="list-disc pl-5 text-gray-600">
                {item.facts.map((fact, i) => (
                  <li key={i}>{fact}</li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ExhibitsPage;
