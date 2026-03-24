function HomeAboutTheMuseum() {
    return (
      <div className="bg-[#fcf9f2] py-12 px-4 md:px-12">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center">

        <div className="md:w-2/5">
          <img
            src="/images/museum-interior.jpg"
            alt="Luxor Museum Interior"
            className="rounded-lg shadow-lg"
          />
        </div>

        <div className="md:w-3/5 mt-6 md:mt-0 md:pl-12">
          <h2 className="text-4xl font-bold text-gray-800 mb-6">
            About Luxor Museum
          </h2>
          <p className="text-gray-700 text-lg leading-relaxed">
            The Luxor Museum showcases a carefully curated collection of
            artifacts from Ancient Thebes, offering visitors a spacious and
            quiet experience unlike larger museums.
          </p>
          <p className="text-gray-700 text-lg leading-relaxed mt-4">
            Opened in 1975, it houses remarkable statues, jewelry,
            pottery, and pieces from Tutankhamun’s tomb. The Mummy
            Hall, featuring two royal mummies, is a key highlight.
          </p>
          <p className="text-gray-700 text-lg leading-relaxed mt-4">
            With its modern layout and stunning lighting, the museum
            provides an immersive journey through Egypt’s history.
          </p>
        </div>
      </div>
    </div>
    );
  }
  
  export default HomeAboutTheMuseum;
  
  