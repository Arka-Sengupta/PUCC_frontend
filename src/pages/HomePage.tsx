import HeroCarousel from "../components/common/HeroCarousel";
import PuccStatisticsCards from "../components/common/PuccStatisticsCards";
import DashboardCharts from "../components/dashboard/DashboardCharts";
import ImportantLinks from "../components/common/ImportantLinks";
import SocialDrawer from "../components/common/SocialDrawer";
import ChatBot from "../components/common/ChatBot";
import "../assets/styles/important-links.css";

const HomePage = () => {
  return (
    <div className="home-page-layout bg-light" style={{ minHeight: "100vh" }}>
      
      <header className="hero-section shadow-sm">
        <HeroCarousel />
      </header>

      <main className="container-fluid px-0">

        <section className="statistics-section py-5">
          <PuccStatisticsCards />
        </section>
        <aside>
          <ChatBot />
        </aside>
        <aside>
          <SocialDrawer />
        </aside>

        <section className="charts-section py-5 bg-white shadow-sm border-top border-bottom">
           <div className="container">
              <h2 className="important-title mb-4">
                 Dashboard Analytics
              </h2>
           </div>
           
           <DashboardCharts />
        </section>

        <section className="links-section">
          <ImportantLinks />
        </section>

      </main>
    </div>
  );
};

export default HomePage;
