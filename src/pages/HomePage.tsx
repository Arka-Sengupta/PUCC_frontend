import HeroCarousel from "../components/common/HeroCarousel";
import PuccStatisticsCards from "../components/common/PuccStatisticsCards";
import DashboardCharts from "../components/dashboard/DashboardCharts";
import ImportantLinks from "../components/common/ImportantLinks";
import "../assets/styles/important-links.css"; // For consistent section title styles

const HomePage = () => {
  return (
    <div className="home-page-layout bg-light" style={{ minHeight: "100vh" }}>
      {/* Hero Carousel */}
      <header className="hero-section shadow-sm">
        <HeroCarousel />
      </header>

      {/* Main Content Area */}
      <main className="container-fluid px-0">
        
        {/* Statistics Cards */}
        <section className="statistics-section py-5">
          <PuccStatisticsCards />
        </section>

        {/* Dashboard Analytics Section */}
        <section className="charts-section py-5 bg-white shadow-sm border-top border-bottom">
           <div className="container">
              <h2 className="important-title mb-4">
                 Dashboard Analytics
              </h2>
           </div>
           
           <DashboardCharts />
        </section>

        {/* Important Links Section */}
        <section className="links-section">
          <ImportantLinks />
        </section>

      </main>
    </div>
  );
};

export default HomePage;