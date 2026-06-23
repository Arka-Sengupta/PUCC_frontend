import { Outlet } from "react-router-dom";

import HeaderTop from "../components/common/HeaderTop";
import HeaderMain from "../components/common/HeaderMain";
import Navbar from "../components/common/Navbar";
import Footer from "../components/common/Footer";

const PublicLayout = () => {
  return (
    <>
      <HeaderTop />
      <div className="pucc-sticky-header">
        <HeaderMain />
        <Navbar />
      </div>

      <main>
        <Outlet />
      </main>

      <Footer />
    </>
  );
};

export default PublicLayout;