import { useState } from "react";
import { FaFileUpload } from "react-icons/fa";
import { ImProfile } from "react-icons/im";
import { FaGears } from "react-icons/fa6";
import { MdHomeRepairService, MdDashboard } from "react-icons/md";
import {AiOutlinePrinter} from "react-icons/ai";
import { useRef } from "react";
import {
  Link,
  useNavigate,
  useLocation,
} from "react-router-dom";

import {
  FaHome,
  FaSignInAlt,
  FaBars,
  FaChevronDown,
  FaSignOutAlt,
} from "react-icons/fa";

import "bootstrap/dist/js/bootstrap.bundle.min.js";

import "../../assets/styles/navbar.css";

import LoginModal from "./LoginModel";

import PuccMenuBar from "./PuccMenuBar";

import type { LoggedInUser } from "./LoginModel";

const Navbar = () => {

  const navigate = useNavigate();
  const location = useLocation();

  // =========================
  // STATES
  // =========================

  const [menuOpen, setMenuOpen] =
    useState<boolean>(false);

  const [openDropdown, setOpenDropdown] =
    useState<string | null>(null);


    // =========================
  // DROPDOWN HOVER LOGIC
  // =========================
  const hideTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleMouseEnter = (name: string) => {
    if (hideTimeoutRef.current) {
      clearTimeout(hideTimeoutRef.current);
      hideTimeoutRef.current = null;
    }
    setOpenDropdown(name);
  };

  const handleMouseLeave = () => {
    hideTimeoutRef.current = setTimeout(() => {
      setOpenDropdown(null);
    }, 200);
  };

  // Update your existing toggleDropdown to clear timeouts as well (for clicks)
  const toggleDropdown = (name: string) => {
    if (hideTimeoutRef.current) clearTimeout(hideTimeoutRef.current);
    setOpenDropdown(openDropdown === name ? null : name);
  };

  // =========================
  // USER STATE
  // =========================

  const [user, setUser] =
    useState<LoggedInUser | null>(() => {

      const token =
        sessionStorage.getItem("token");

      const username =
        sessionStorage.getItem("username");

      const role =
        sessionStorage.getItem("userType");

      const pucCenterCode =
        sessionStorage.getItem("pucCenterCode") ?? "";

      if (token && username && role) {

        return {
          id: 0,
          username,
          role,
          token,
          isLoggedIn: true,
          pucCenterCode,
        };
      }

      return null;
    });

  // =========================
  // TOGGLE DROPDOWN
  // =========================

  // const toggleDropdown = (
  //   name: string
  // ) => {

  //   setOpenDropdown(
  //     openDropdown === name
  //       ? null
  //       : name
  //   );
  // };

  // =========================
  // LOGIN SUCCESS
  // =========================

  const handleLoginSuccess = (
    loggedInUser: LoggedInUser
  ) => {

    setUser(loggedInUser);
  };

  // =========================
  // LOGOUT
  // =========================

  const handleLogout = () => {

    sessionStorage.clear();

    setUser(null);

    navigate("/");
  };

  // =========================
  // IF USER LOGGED IN AND ON DASHBOARD
  // SHOW MENUBAR ONLY
  // =========================

  const isDashboardRoute = location.pathname.includes("-dashboard");

  if (user && isDashboardRoute) {

    return (
      <PuccMenuBar
        role={user.role}
        onLogout={handleLogout}
      />
    );
  }

  // =========================
  // NORMAL NAVBAR
  // =========================

  return (
    <>

      {/* OVERLAY */}

      {menuOpen && (

        <div
          className="menu-overlay"
          onClick={() =>
            setMenuOpen(false)
          }
        />

      )}

      {/* NAVBAR */}

      <div className="pucc-navbar">

        <div className="container-fluid">

          <nav className="navbar navbar-expand-lg">

            {/* MOBILE BUTTON */}

            <button
              className="navbar-toggler"
              type="button"
              onClick={() =>
                setMenuOpen(!menuOpen)
              }
            >
              <FaBars />
            </button>

            {/* MENU */}

            <div
              className={`collapse navbar-collapse ${
                menuOpen
                  ? "show"
                  : ""
              }`}
            >

              {/* CLOSE BUTTON */}

              <button
                className="close-btn"
                onClick={() =>
                  setMenuOpen(false)
                }
              >
                ✕
              </button>

              <ul className="navbar-nav mx-auto pucc-menu">

                {/* HOME */}

                <li className="nav-item menu-heading">

                  <Link
                    to="/"
                    className="nav-link"
                    title="Home Page"
                  >
                    <FaHome size={"0.77em"} />
                    Home
                  </Link>

                </li>

                {/* REGISTER */}

                <li className="nav-item menu-heading">

                  <Link
                    to="/register-puc-center"
                    className="nav-link d-flex align-items-center gap-0"
                  >
                    <ImProfile size="0.77em"/>
                    Register PUC Centre
                  </Link>

                </li>

                {/* UPLOAD */}

                <li className="nav-item menu-heading">

                  <Link
                    to="/upload-docs"
                    className="nav-link d-flex align-items-center gap-0"
                  >
                    <FaFileUpload size="0.77em"/>
                    Upload Documents
                  </Link>

                </li>
                {/* APPLICATION SLIP */}
                <li className="nav-item menu-heading">
                  <Link
                    to="/application-slip"
                    className="nav-link d-flex align-items-center gap-0"
                  >
                    <AiOutlinePrinter size="0.77em"/>
                    Application Slip
                  </Link>

                </li>
                
                {/* ONLINE SERVICES */}
                <li 
                  className="nav-item menu-heading dropdown"
                  onMouseEnter={() => handleMouseEnter("online")}
                  onMouseLeave={handleMouseLeave}
                >
                  <button
                    type="button"
                    className="nav-link dropdown-toggle border-0 bg-transparent"
                    onClick={() => toggleDropdown("online")}
                  >
                    <FaGears size={"0.77em"} />
                    Online Services
                    <FaChevronDown className="dropdown-icon" />
                  </button>
                  <ul
                    className={`dropdown-menu modern-dropdown ${
                      openDropdown ===
                      "online"
                        ? "show"
                        : ""
                    }`}
                  >

                    <li>
                      <Link
                        className="dropdown-item"
                        to="/puc-certificate"
                      >
                        PUC Certificate
                      </Link>
                    </li>
                    <li>
                      <Link
                        className="dropdown-item"
                        to="/online-pucc-payment"
                      >
                        Online Payment for PUCC Center
                      </Link>
                    </li>
                    <li>
                      <Link
                        className="dropdown-item"
                        to="/online-vehicle-payment"
                      >
                        Online Payment for vehicle owner for expiry of PUCC certificate
                      </Link>
                    </li>
                    <li>
                      <Link
                        className="dropdown-item"
                        to="/fine-reciepts"
                      >
                        Download Fine Reciepts
                      </Link>
                    </li>
                    {/*Application Tracker*/}
                    <li>

                      <Link
                        to="/application-tracker"
                        className="dropdown-item"
                      >
                          Application Tracker
                      </Link>

                    </li>

                  </ul>

                </li>

                {/* OTHER SERVICES */}
                <li 
                  className="nav-item menu-heading dropdown"
                  onMouseEnter={() => handleMouseEnter("otherservices")}
                  onMouseLeave={handleMouseLeave}
                >
                  <button
                    type="button"
                    className="nav-link dropdown-toggle border-0 bg-transparent"
                    onClick={() => toggleDropdown("otherservices")}
                  >
                    <MdHomeRepairService size={"0.77em"}/>
                    Other Services
                    <FaChevronDown className="dropdown-icon" />
                  </button>
                  <ul
                    className={`dropdown-menu modern-dropdown ${
                      openDropdown ===
                      "otherservices"
                        ? "show"
                        : ""
                    }`}
                  >

                    <li>
                      <Link
                        className="dropdown-item gap"
                        to="/puc-center-list"
                        onClick={() => {
                          setMenuOpen(false);
                          setOpenDropdown(
                            null
                          );
                        }}
                      >
                        {/* <CiBoxList size={"1.2em"} /> */}
                        PUC Center List
                      </Link>
                    </li>

                    <li>
                      <Link
                        className="dropdown-item"
                        to="/arai-equipment"
                        onClick={() => {
                          setMenuOpen(false);
                          setOpenDropdown(
                            null
                          );
                        }}
                      >
                        ARAI Approved
                        Equipment
                      </Link>
                    </li>

                    <li>
                      <Link
                        className="dropdown-item"
                        to="/notification-forms"
                        onClick={() => {
                          setMenuOpen(false);
                          setOpenDropdown(
                            null
                          );
                        }}
                      >
                        Notification and
                        State Forms
                      </Link>
                    </li>

                    <li>
                      <Link
                        className="dropdown-item"
                        to="/contactus"
                        onClick={() => {
                          setMenuOpen(false);
                          setOpenDropdown(
                            null
                          );
                        }}
                      >
                        Contact Us
                      </Link>
                    </li>

                    <li>
                      <Link
                        className="dropdown-item"
                        to="/contactus"
                        onClick={() => {
                          setMenuOpen(false);
                          setOpenDropdown(
                            null
                          );
                        }}
                      >
                        Help
                      </Link>
                    </li>

                  </ul>
                </li>

                {/* LOGIN OR DASHBOARD */}

                {user ? (
                  <li className="nav-item menu-heading d-flex flex-row align-items-center">
                    <button
                      className="nav-link btn"
                      onClick={() => {
                        switch (user.role) {
                          case "ADMIN": navigate("/admin-dashboard"); break;
                          case "PCB_VERIFIER": navigate("/pcb-verifier-dashboard"); break;
                          case "SITE_VERIFIER": navigate("/site-verifier-dashboard"); break;
                          case "CASHIER": navigate("/cashier-dashboard"); break;
                          case "PUC_CENTER_USER": navigate("/pucc-dashboard"); break;
                          default: navigate("/");
                        }
                      }}
                      title="Dashboard"
                    >
                      <MdDashboard size={"0.8em"} /> Dashboard
                    </button>
                    <button
                      className="nav-link btn ms-2"
                      onClick={handleLogout}
                      title="Logout"
                    >
                      <FaSignOutAlt size={"0.8em"} /> Logout
                    </button>
                  </li>
                ) : (
                  <li className="nav-item menu-heading">
                    <button
                      className="nav-link btn "
                      data-bs-toggle="modal"
                      data-bs-target="#loginModal"
                      title="Login"
                    >
                      <FaSignInAlt />                    
                    </button>
                  </li>
                )}

              </ul>

            </div>

          </nav>

        </div>

      </div>

      {/* LOGIN MODAL */}

      <LoginModal
        onLoginSuccess={
          handleLoginSuccess
        }
      />

    </>
  );
};

export default Navbar;