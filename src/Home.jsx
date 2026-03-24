import HomeNavigation from "./Components/HomeNavigation";
import HomeMuseumBanner from "./Components/HomeMuseumBanner";
import HomeFeaturedExhibits from "./Components/HomeFeaturedExhibits";
import HomeAboutTheMuseum from "./Components/HomeAboutTheMuseum";

function Home() {
  return (
    <div className="bg-[#f8f3e7] text-gray-900 min-h-screen">
      <HomeNavigation />

      <HomeMuseumBanner />

      <section className="py-12 px-6">
        <HomeFeaturedExhibits />
      </section>

      <section className="py-12 px-6 bg-[#f8f3e7] rounded-lg shadow-lg">
        <HomeAboutTheMuseum />
      </section>
    </div>
  );
}

export default Home;
