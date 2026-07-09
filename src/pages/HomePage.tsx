import HeroCarousel from "../components/common/HeroCarousel";
import PuccStatisticsCards from "../components/common/PuccStatisticsCards";
import DashboardCharts from "../components/dashboard/DashboardCharts";
import ImportantLinks from "../components/common/ImportantLinks";
import IndiaMap from "../components/common/IndiaMap";

const HomePage = () => {
  return (
    <div className="container-fluid mt-4">
      <HeroCarousel />

      <div className="mt-5">
        <PuccStatisticsCards />
      </div>

      <div className="mt-5">
        <DashboardCharts />
      </div>

      <div className="mt-5">
        <ImportantLinks />
      </div>
    </div>
  );
};

export default HomePage;