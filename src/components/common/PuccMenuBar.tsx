import "../../assets/styles/navbar.css";
import { Link } from "react-router-dom";
import { FaRupeeSign } from "react-icons/fa";
import { FaUserCheck } from "react-icons/fa";
import { GrDocumentVerified } from "react-icons/gr";
import { MdOutlineVerified } from "react-icons/md";
import { FaSignOutAlt } from "react-icons/fa";
import { MdDashboard } from "react-icons/md";
import { FaUserEdit } from "react-icons/fa";
import { useState, useRef, useEffect, useCallback } from "react";
import type { CSSProperties } from "react";
import { FaBars, FaChevronDown, FaUserCircle, FaPowerOff, FaCheckCircle, FaCar, FaWrench, FaIndustry, FaPlus, FaEnvelope, FaEdit, FaClock, FaFileAlt, FaCheck, FaBackward, FaForward, FaChevronLeft, FaChevronRight} from "react-icons/fa";
import { FaRegQuestionCircle } from "react-icons/fa";
import userManualPdf from "../../assets/PUC-UserManual.pdf";
import mobileApp from "../../assets/app/puc-center-app.apk";
import { IoLogoAndroid } from "react-icons/io";
import { MdMiscellaneousServices } from "react-icons/md";
import { TbReportSearch } from "react-icons/tb";
import { MdOutlineCancel } from "react-icons/md";
import { MdAutorenew } from "react-icons/md";
import { FaUserAltSlash } from "react-icons/fa";
import { SiTicktick } from "react-icons/si";
import { PiUserSwitch } from "react-icons/pi";
import { FaPlusSquare } from "react-icons/fa";
import { FaScroll } from "react-icons/fa";
import { MdEditLocationAlt } from "react-icons/md";
import { animate } from "framer-motion";

interface Props {
  role: string;
  onLogout: () => void;
}

const PuccMenuBar = ({ role, onLogout }: Props) => {
  const username = localStorage.getItem("username") || "User";

  const handleLogoutClick = () => {
    onLogout();
    localStorage.clear();
  };

  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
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

  const btnRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  const toggleDropdown = (name: string) => {
    setOpenDropdown((prev) => (prev === name ? null : name));
  };

  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);
  const scrollContainerRef = useRef<HTMLUListElement>(null);

  const checkScroll = useCallback(() => {
    if (scrollContainerRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollContainerRef.current;
      setCanScrollLeft(scrollLeft > 0);
      setCanScrollRight(Math.ceil(scrollLeft + clientWidth) < scrollWidth);
    }
  }, []);

  useEffect(() => {
    const timer = setTimeout(checkScroll, 100);
    window.addEventListener("resize", checkScroll);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("resize", checkScroll);
    };
  }, [checkScroll, role]);

  const scrollByAmount = (amount: number) => {
  const container = scrollContainerRef.current;
  
  if (container) {
    const start = container.scrollLeft;
    const end = start + amount;

    animate(start, end, {
      type: "spring", //can also use tween too
      stiffness: 50,   // Lower numbers = slower, gentler movement (Default is 100)
      damping: 5,     // Controls the friction. Higher numbers = less bouncy
      mass: 0.2,       // Makes the container feel heavier and glide longer
      
      onUpdate: (latestValue) => {
        container.scrollLeft = latestValue;
      }
    });
  }
};



  useEffect(() => {
    const handleInteraction = (e: Event) => {
      const target = e.target as HTMLElement;
      const insideAnyBtn = Object.values(btnRefs.current).some(
        (btn) => btn && btn.contains(target)
      );
      const insideMenu = target.closest(".modern-dropdown");
      const isLink = target.closest("a");
      if (!insideAnyBtn && (!insideMenu || isLink)) {
        setOpenDropdown(null);
      }
    };

    const handleScroll = (e: Event) => {
      const target = e.target as HTMLElement;

      if (target && target.classList && target.classList.contains("modern-dropdown")) {
        return;
      }

      setOpenDropdown(null);
    };

    document.addEventListener("click", handleInteraction);
    
    window.addEventListener("scroll", handleScroll, true);

    return () => {
      document.removeEventListener("click", handleInteraction);
      window.removeEventListener("scroll", handleScroll, true);
    };
  }, []);

  const menuStyle = useCallback(
  (name: string): CSSProperties => {
    if (openDropdown !== name) return {};
    const btn = btnRefs.current[name];
    if (!btn) return {};
    const rect = btn.getBoundingClientRect();
    return {
      position: "fixed",
      top: `${rect.bottom - 2}px`,
      left: `${rect.left}px`,
      zIndex: 9999,
    };
  },
  [openDropdown]
);

  const isOpen = (name: string) => openDropdown === name;

  return (
    <div className="pucc-menubar text-white p-2">
      <div className="container-fluid d-flex justify-content-between align-items-center">
        
        <div className="scroll-wrapper position-relative flex-grow-1" style={{ minWidth: 0, display: "flex", alignItems: "center" }}>
          {canScrollLeft && (
            <button className="scroll-arrow left" onClick={() => scrollByAmount(-200)}>
              <FaChevronLeft size={"1em"} />
              {/* <FaBackward size={"1em"} /> */}
            </button>
          )}
          <ul 
            className="nav pucc-menu gap-3 flex-nowrap scrollable-navbar w-100" 
            ref={scrollContainerRef}
            onScroll={checkScroll}
            style={{ paddingLeft: canScrollLeft ? "36px" : "0", paddingRight: canScrollRight ? "36px" : "0", transition: "padding 0.3s ease" }}
          >

          {role === "ADMIN" && (
            <>
              <li>
                <Link to="/admin-dashboard" className="nav-link text-white">
                  <MdDashboard size={"0.77em"} /> Dashboard
                </Link>
              </li>
              <li>
                <Link to="/admin-dashboard/cancel-puc-user" className="nav-link text-white">
                 <MdOutlineCancel size={"0.77em"}/> Cancel PUCC Center
                </Link>
              </li>
              <li>
                <Link to="/admin-dashboard/approve-users" className="nav-link d-flex align-items-center gap-0">
                  <FaUserCheck size={"0.77em"}/> Approve PUC User
                </Link>
              </li>
              <li>
                <Link to="/admin-dashboard/verify-document" className="nav-link d-flex align-items-center gap-0">
                  <GrDocumentVerified size={"0.77em"} /> Document Verification
                </Link>
              </li>
              <li>
                <Link to="/admin-dashboard/approve-renewal-request" className="nav-link d-flex align-items-center gap-0">
                  <MdAutorenew size={"0.77em"}/>Approve Renewal Request
                </Link>
              </li>
              <li>
                <Link to="/admin-dashboard/block-puc-user" className="nav-link d-flex align-items-center gap-0">
                  <FaUserAltSlash size={"0.77em"}/>Block PUC User
                </Link>
              </li>
              <li>
                <Link to="/admin-dashboard/gst-approval" className="nav-link d-flex align-items-center gap-0">
                  <SiTicktick size={"0.77em"}/>GST Approval
                </Link>
              </li>
              <li>
                <Link to="/admin-dashboard/gst-dtls-rto" className="nav-link d-flex align-items-center gap-0">
                  <GrDocumentVerified size={"0.77em"}/>GST Details Enter By RTO
                </Link>
              </li>
              <li>
                <Link to="/admin-dashboard/vahan-data-correction-approval" className="nav-link d-flex align-items-center gap-0">
                  <SiTicktick size={"0.77em"}/>Vahan Data Correction Approval
                </Link>
              </li>
              <li>
                <Link to="/admin-dashboard/machine-callibration-approval" className="nav-link d-flex align-items-center gap-0">
                  <FaWrench size={"0.77em"}/>Approve Machine Callibration by RTO
                </Link>
              </li>
              <li>
                <Link to="/admin-dashboard/machine-amc-approval" className="nav-link d-flex align-items-center gap-0">
                  <FaWrench size={"0.77em"}/>Approve Machine AMC by RTO
                </Link>
              </li>
              <li>
                <Link to="/admin-dashboard/machine-modification-approval" className="nav-link d-flex align-items-center gap-0">
                  <SiTicktick size={"0.77em"}/>Approve Machine Modification Request
                </Link>
              </li>
              <li>
                <Link to="/admin-dashboard/merge-puc-approval" className="nav-link d-flex align-items-center gap-0">
                  <SiTicktick size={"0.77em"}/>PUC Center Merge Approval
                </Link>
              </li>

              <li 
                className="nav-item menu-heading dropdown"
                onMouseEnter={() => setOpenDropdown("admin-renew")}
                onMouseLeave={handleMouseLeave}
              >
                <button
                  ref={(el) => { btnRefs.current["admin-renew"] = el; }}
                  type="button"
                  className="nav-link dropdown-toggle border-0 bg-transparent"
                  onClick={() => toggleDropdown("admin-renew")}
                >
                  <MdAutorenew size={"0.77em"}/>PUC Center Renew
                  <FaChevronDown size={"0.77em"} className="dropdown-icon" />
                </button>
                <ul
                  className={`dropdown-menu modern-dropdown ${isOpen("admin-renew") ? "show" : ""}`}
                  style={menuStyle("admin-renew")}
                >
                  <li>
                    <Link className="dropdown-item" to="/admin-dashboard/puc-renewal-status">
                      PUC Center Renewal Status
                    </Link>
                  </li>
                </ul>
              </li>

              <li 
                className="nav-item menu-heading dropdown"
                onMouseEnter={() => setOpenDropdown("admin-transfer")}
                onMouseLeave={handleMouseLeave}
              >
                <button
                  ref={(el) => { btnRefs.current["admin-transfer"] = el; }}
                  type="button"
                  className="nav-link dropdown-toggle border-0 bg-transparent"
                  onClick={() => toggleDropdown("admin-transfer")}
                >
                  <PiUserSwitch size={"0.88em"}/>Transfer of Ownership
                  <FaChevronDown size={"0.77em"} className="dropdown-icon" />
                </button>
                <ul
                  className={`dropdown-menu modern-dropdown ${isOpen("admin-transfer") ? "show" : ""}`}
                  style={menuStyle("admin-transfer")}
                >
                  <li>
                    <Link className="dropdown-item" to="/admin-dashboard/transfer-of-ownership-approval">
                      Transfer of Ownership Approval
                    </Link>
                  </li>
                </ul>
              </li>

              <li>
                <Link to="/admin-dashboard/work-place-change-approval" className="nav-link d-flex align-items-center gap-0">
                  <SiTicktick size={"0.77em"}/>Approve Work Place Change
                </Link>
              </li>
              <li>
                <Link to="/admin-dashboard/approve-new-machine" className="nav-link d-flex align-items-center gap-0">
                 <SiTicktick size={"0.77em"}/> Machine Details Approve
                </Link>
              </li>

              <li 
                className="nav-item menu-heading dropdown"
                onMouseEnter={() => setOpenDropdown("admin-reports")}
                onMouseLeave={handleMouseLeave}
              >
                <button
                  ref={(el) => { btnRefs.current["admin-reports"] = el; }}
                  type="button"
                  className="nav-link dropdown-toggle border-0 bg-transparent"
                  onClick={() => toggleDropdown("admin-reports")}
                >
                 <GrDocumentVerified size={"0.77em"}/> Reports
                  <FaChevronDown size={"0.77em"} className="dropdown-icon" />
                </button>
                <ul
                  className={`dropdown-menu modern-dropdown ${isOpen("admin-reports") ? "show" : ""}`}
                  style={menuStyle("admin-reports")}
                >
                  <li><Link className="dropdown-item" to="/admin-dashboard/pucc-history">PUCC History</Link></li>
                  <li><Link className="dropdown-item" to="/admin-dashboard/puc-center-dtls-code-based">PUC Center Details Center Code Based</Link></li>
                  <li><Link className="dropdown-item" to="/admin-dashboard/puc-certificates-issued">PUC Certificates Issued</Link></li>
                  <li><Link className="dropdown-item" to="/admin-dashboard/puc-center-dtl-report">PUCC Center Detail Report</Link></li>
                  <li><Link className="dropdown-item" to="/admin-dashboard/puc-summary-report-class-based">PUCC Summary Report Class Based</Link></li>
                  <li><Link className="dropdown-item" to="/admin-dashboard/puc-center-fee-collection-report">PUC Center Fees Collection Report</Link></li>
                  <li><Link className="dropdown-item" to="/admin-dashboard/puc-center-fee-collection-summary">PUC Center Fees Collection Summary</Link></li>
                  <li><Link className="dropdown-item" to="/admin-dashboard/registered-puc-users">Registered PUC Users</Link></li>
                  <li><Link className="dropdown-item" to="/admin-dashboard/registered-pucc-center-reports">Registered PUCC Center Reports</Link></li>
                  <li><Link className="dropdown-item" to="/admin-dashboard/print-puc-center-certificate">Print PUC Center Certificate</Link></li>
                  <li><Link className="dropdown-item" to="/admin-dashboard/daily-account-statement-rpt">Daily Account Statement Rpt</Link></li>
                  <li><Link className="dropdown-item" to="/admin-dashboard/site-verification-report">Site Verification Report</Link></li>
                  <li><Link className="dropdown-item" to="/admin-dashboard/puc-center-renewal">PUC Center Renewal Status</Link></li>
                  <li><Link className="dropdown-item" to="/admin-dashboard/aets-puc-revenue-dtls-report">AETS PUC Revenue Details Report</Link></li>
                  <li><Link className="dropdown-item" to="/admin-dashboard/valid-expired-pucc-report">Valid-Expired PUCC Report</Link></li>
                  <li><Link className="dropdown-item" to="/admin-dashboard/application-status-report">Application Status Report</Link></li>
                  <li><Link className="dropdown-item" to="/admin-dashboard/application-pendency-report">Application Pendency Report</Link></li>
                  <li><Link className="dropdown-item" to="/admin-dashboard/callibration-dtls-report">Machine AMC/Calibration Dtls Report</Link></li>
                  <li><Link className="dropdown-item" to="/admin-dashboard/monthly-pucc-app-fee-status-report">Monthly PUCC App Fee Status Report</Link></li>
                  <li><Link className="dropdown-item" to="/admin-dashboard/e-pollution-report">E-Pollution Report</Link></li>
                  <li><Link className="dropdown-item" to="/admin-dashboard/pollution-center-performance-report">Pollution Center Performance Report</Link></li>
                  <li><Link className="dropdown-item" to="/admin-dashboard/zonal-monthly-report">Zonal Monthly Report</Link></li>
                  <li><Link className="dropdown-item" to="/admin-dashboard/suspended-pucc-center-report">Suspended PUC Center Report</Link></li>
                  <li><Link className="dropdown-item" to="/admin-dashboard/cancelled-pucc-center-report">Cancelled PUC Center Report</Link></li>
                </ul>
              </li>

              <li 
                className="nav-item menu-heading dropdown"
                onMouseEnter={() => setOpenDropdown("admin-editprofile")}
                onMouseLeave={handleMouseLeave}
              >
                <button
                  ref={(el) => { btnRefs.current["admin-editprofile"] = el; }}
                  type="button"
                  className="nav-link dropdown-toggle border-0 bg-transparent"
                  onClick={() => toggleDropdown("admin-editprofile")}
                >
                  < FaUserEdit size={"0.77em"} />Edit Profile
                  <FaChevronDown size={"0.77em"} className="dropdown-icon" />
                </button>
                <ul
                  className={`dropdown-menu modern-dropdown ${isOpen("admin-editprofile") ? "show" : ""}`}
                  style={menuStyle("admin-editprofile")}
                >
                  <li><Link className="dropdown-item" to="/admin-dashboard/edit-puc-user">Edit PUC User</Link></li>
                  <li><Link className="dropdown-item" to="/admin-dashboard/edit-puc-center-validity">Edit PUC Center Validity</Link></li>
                </ul>
              </li>

              <li>
                <a className="nav-link d-flex align-items-center gap-0" href={mobileApp} style={{ cursor: "pointer" }} download={"pucc-app.apk"} title="download mobile app">
                  <IoLogoAndroid/>Download Mobile App
                </a>
              </li>
              <li>
                <Link to="/admin-dashboard/center-mobile-configuration" className="nav-link d-flex align-items-center gap-0">
                  <FaWrench size={"0.77em"}/>Centre Mobile Configuration
                </Link>
              </li>
              <li>
                <a className="nav-link d-flex align-items-center gap-0" href={userManualPdf} style={{ cursor: "pointer" }} target="_blanck" title="download manual">
                  <FaRegQuestionCircle size={"0.77em"}/>&nbsp;Help
                </a>
              </li>
            </>
          )}

          {role === "PCB_VERIFIER" && (
            <>
              <li>
                <Link to="/pcb-verifier-dashboard" className="nav-link text-white">
                  <MdDashboard size={"0.77em"}/> PCB Dashboard
                </Link>
              </li>
              <li>
                <Link to="/pcb-verifier-dashboard/approve-machine-amc-pcb" className="nav-link text-white">
                  <FaWrench size={"0.77em"}/> Approve Machine AMC By PCB/PCD
                </Link>
              </li>
              <li>
                <Link to="pcb-verifier-dashboard/pcb-verification-status" className="nav-link d-flex align-items-center gap-0 text-white">
                  <MdOutlineVerified size={"0.77em"} /> PCB Verification
                </Link>
              </li>
              <li 
                className="nav-item menu-heading dropdown"
                onMouseEnter={() => setOpenDropdown("pcb-reports")}
                onMouseLeave={handleMouseLeave}
              >
                <button
                  ref={(el) => { btnRefs.current["pcb-reports"] = el; }}
                  type="button"
                  className="nav-link dropdown-toggle border-0 bg-transparent"
                  onClick={() => toggleDropdown("pcb-reports")}
                >
                  <TbReportSearch size={"0.77em"}/>
                  Reports
                  <FaChevronDown size={"0.77em"} className="dropdown-icon" />
                </button>
                <ul
                  className={`dropdown-menu modern-dropdown ${isOpen("pcb-reports") ? "show" : ""}`}
                  style={menuStyle("pcb-reports")}
                >
                  <li><Link className="dropdown-item" to="/pcb-verifier-dashboard/puc-certificates-issued">PUC Certificates Issued</Link></li>
                  <li><Link className="dropdown-item" to="/pcb-verifier-dashboard/registered-puc-users">Registered PUC Users</Link></li>
                  <li><Link className="dropdown-item" to="/pcb-verifier-dashboard/registered-pucc-center-reports">Registered PUCC Center Reports</Link></li>
                  <li><Link className="dropdown-item" to="/pcb-verifier-dashboard/site-verification-report">Site Verification Report</Link></li>
                  <li><Link className="dropdown-item" to="/pcb-verifier-dashboard/application-status-report">Application Status Report</Link></li>
                  <li><Link className="dropdown-item" to="/pcb-verifier-dashboard/application-pendency-report">Application Pendency Report</Link></li>
                  <li><Link className="dropdown-item" to="/pcb-verifier-dashboard/callibration-dtls-report">Machine AMC/Calibration Dtls Report</Link></li>
                  <li><Link className="dropdown-item" to="/pcb-verifier-dashboard/monthly-pucc-app-fee-status-report">Monthly PUCC App Fee Status Report</Link></li>
                  <li><Link className="dropdown-item" to="/pcb-verifier-dashboard/e-pollution-report">E-Pollution Report</Link></li>
                  <li><Link className="dropdown-item" to="/pcb-verifier-dashboard/pollution-center-performance-report">Pollution Center Performance Report</Link></li>
                  <li><Link className="dropdown-item" to="/pcb-verifier-dashboard/zonal-monthly-report">Zonal Monthly Report</Link></li>
                </ul>
              </li>
              <li>
                <a className="nav-link d-flex align-items-center gap-0" href={mobileApp} style={{ cursor: "pointer" }} download={"pucc-app.apk"} title="download mobile app">
                 <IoLogoAndroid/> Download Mobile App
                </a>
              </li>
              <li>
                <a className="nav-link d-flex align-items-center gap-0" href={userManualPdf} style={{ cursor: "pointer" }} target="_blanck" title="download manual">
                  <FaRegQuestionCircle size={"0.77em"}/>&nbsp;Help
                </a>
              </li>
            </>
          )}

          {role === "SITE_VERIFIER" && (
            <>
              <li>
                <Link to="/site-verifier-dashboard" className="nav-link text-white">
                  <MdDashboard size={"0.77em"}/> Site Dashboard
                </Link>
              </li>
              <li>
                <Link to="/site-verifier-dashboard/cancel-pucc-center" className="nav-link text-white">
                  <MdOutlineCancel size={"0.77em"}/>Cancel PUCC Center
                </Link>
              </li>
              <li>
                <Link to="/site-verifier-dashboard/site-inspection" className="nav-link d-flex align-items-center gap-0">
                  <MdOutlineVerified size={"0.77em"} /> Site verification
                </Link>
              </li>
              <li>
                <Link to="/site-verifier-dashboard/machine-modification-approval" className="nav-link d-flex align-items-center gap-0">
                  <MdOutlineVerified size={"0.77em"} /> Approve Machine Modification Request
                </Link>
              </li>
              <li 
                className="nav-item menu-heading dropdown"
                onMouseEnter={() => setOpenDropdown("sv-reports")}
                onMouseLeave={handleMouseLeave}
              >
                <button
                  ref={(el) => { btnRefs.current["sv-reports"] = el; }}
                  type="button"
                  className="nav-link dropdown-toggle border-0 bg-transparent"
                  onClick={() => toggleDropdown("sv-reports")}
                >
                  <TbReportSearch size={"0.77em"}/>
                  Reports
                  <FaChevronDown size={"0.77em"} className="dropdown-icon" />
                </button>
                <ul
                  className={`dropdown-menu modern-dropdown ${isOpen("sv-reports") ? "show" : ""}`}
                  style={menuStyle("sv-reports")}
                >
                  <li><Link className="dropdown-item" to="/site-verifier-dashboard/puc-certificates-issued">PUC Certificates Issued</Link></li>
                  <li><Link className="dropdown-item" to="/site-verifier-dashboard/registered-puc-users">Registered PUC Users</Link></li>
                  <li><Link className="dropdown-item" to="/site-verifier-dashboard/registered-pucc-center-reports">Registered PUCC Center Reports</Link></li>
                  <li><Link className="dropdown-item" to="/site-verifier-dashboard/site-verification-report">Site Verification Report</Link></li>
                  <li><Link className="dropdown-item" to="/site-verifier-dashboard/application-status-report">Application Status Report</Link></li>
                  <li><Link className="dropdown-item" to="/site-verifier-dashboard/application-pendency-report">Application Pendency Report</Link></li>
                  <li><Link className="dropdown-item" to="/site-verifier-dashboard/callibration-dtls-report">Machine AMC/Calibration Dtls Report</Link></li>
                  <li><Link className="dropdown-item" to="/site-verifier-dashboard/monthly-pucc-app-fee-status-report">Monthly PUCC App Fee Status Report</Link></li>
                  <li><Link className="dropdown-item" to="/site-verifier-dashboard/e-pollution-report">E-Pollution Report</Link></li>
                  <li><Link className="dropdown-item" to="/site-verifier-dashboard/pollution-center-performance-report">Pollution Center Performance Report</Link></li>
                  <li><Link className="dropdown-item" to="/site-verifier-dashboard/zonal-monthly-report">Zonal Monthly Report</Link></li>
                </ul>
              </li>
              <li>
                <a className="nav-link d-flex align-items-center gap-0" href={mobileApp} style={{ cursor: "pointer" }} download={"pucc-app.apk"} title="download mobile app">
                 <IoLogoAndroid/> Download Mobile App
                </a>
              </li>
              <li>
                <a className="nav-link d-flex align-items-center gap-0" href={userManualPdf} style={{ cursor: "pointer" }} target="_blanck" title="download manual">
                  <FaRegQuestionCircle size={"0.77em"}/>&nbsp;Help
                </a>
              </li>
            </>
          )}

          {role === "CASHIER" && (
            <>
              <li className="nav-item menu-heading">
                <Link to="/cashier-dashboard" className="nav-link d-flex align-items-center gap-0 text-white">
                  <MdDashboard size={"0.77em"}/>Cashier Dashboard
                </Link>
              </li>
              <li 
                className="nav-item menu-heading dropdown"
                onMouseEnter={() => setOpenDropdown("cashier-reports")}
                onMouseLeave={handleMouseLeave}
              >
                <button
                  ref={(el) => { btnRefs.current["cashier-reports"] = el; }}
                  type="button"
                  className="nav-link dropdown-toggle border-0 bg-transparent"
                  onClick={() => toggleDropdown("cashier-reports")}
                >
                  <TbReportSearch size={"0.77em"}/>Reports
                  <FaChevronDown size={"0.77em"} className="dropdown-icon" />
                </button>
                <ul
                  className={`dropdown-menu modern-dropdown ${isOpen("cashier-reports") ? "show" : ""}`}
                  style={menuStyle("cashier-reports")}
                >
                  <li><Link className="dropdown-item" to="/cashier-dashboard/puc-certificates-issued">PUC Certificates Issued</Link></li>
                  <li><Link className="dropdown-item" to="/cashier-dashboard/registered-puc-users">Registered PUC Users</Link></li>
                  <li><Link className="dropdown-item" to="/cashier-dashboard/registered-pucc-center-reports">Registered PUCC Center Reports</Link></li>
                  <li><Link className="dropdown-item" to="/cashier-dashboard/site-verification-report">Site Verification Report</Link></li>
                  <li><Link className="dropdown-item" to="/cashier-dashboard/application-status-report">Application Status Report</Link></li>
                  <li><Link className="dropdown-item" to="/cashier-dashboard/application-pendency-report">Application Pendency Report</Link></li>
                  <li><Link className="dropdown-item" to="/cashier-dashboard/callibration-dtls-report">Machine AMC/Calibration Dtls Report</Link></li>
                  <li><Link className="dropdown-item" to="/cashier-dashboard/monthly-pucc-app-fee-status-report">Monthly PUCC App Fee Status Report</Link></li>
                  <li><Link className="dropdown-item" to="/cashier-dashboard/e-pollution-report">E-Pollution Report</Link></li>
                  <li><Link className="dropdown-item" to="/cashier-dashboard/pollution-center-performance-report">Pollution Center Performance Report</Link></li>
                  <li><Link className="dropdown-item" to="/cashier-dashboard/zonal-monthly-report">Zonal Monthly Report</Link></li>
                </ul>
              </li>
              <li>
                <Link to="/cashier-dashboard/fees-collect" className="nav-link d-flex align-items-center gap-0">
                  <FaRupeeSign size={"0.77em"}/>Fees Collect
                </Link>
              </li>

              <li>
                <a className="nav-link d-flex align-items-center gap-0" href={mobileApp} style={{ cursor: "pointer" }} download={"pucc-app.apk"} title="download mobile app">
                  <IoLogoAndroid/>Download Mobile App
                </a>
              </li>
              <li>
                <a className="nav-link d-flex align-items-center gap-0" href={userManualPdf} style={{ cursor: "pointer" }} target="_blanck" title="download manual">
                  <FaRegQuestionCircle size={"0.77em"}/>&nbsp;Help
                </a>
              </li>
            </>
          )}

          {role === "PUC_CENTER_USER" && (
            <>
              <li>
                <Link to="/pucc-dashboard" className="nav-link text-white">
                  <MdDashboard size={"0.77em"} /> Dashboard
                </Link>
              </li>

              <li 
                className="nav-item menu-heading dropdown"
                onMouseEnter={() => setOpenDropdown("pucc-center")}
                onMouseLeave={handleMouseLeave}
              >
                <button
                  ref={(el) => { btnRefs.current["pucc-center"] = el; }}
                  type="button"
                  className="nav-link dropdown-toggle border-0 bg-transparent"
                  onClick={() => toggleDropdown("pucc-center")}
                >
                  <FaPlusSquare size={"0.77em"}/>PUCC Center
                  <FaChevronDown size={"0.77em"} className="dropdown-icon" />
                </button>
                <ul
                  className={`dropdown-menu modern-dropdown ${isOpen("pucc-center") ? "show" : ""}`}
                  style={menuStyle("pucc-center")}
                >
                  <li><Link className="dropdown-item" to="/pucc-dashboard/issue-puc-main">Issue PUCC</Link></li>
                  <li><Link className="dropdown-item" to="/pucc-dashboard/gst-request">GST Request</Link></li>
                  <li><Link className="dropdown-item" to="/pucc-dashboard/vahan-data-correction">Vahan Data Correction</Link></li>
                </ul>
              </li>

              <li>
                <Link to="/pucc-dashboard/machine-amc-update-request" className="nav-link text-white">
                  <FaWrench size={"0.77em"}/>Machine AMC Update Request
                </Link>
              </li>
              <li>
                <Link to="/pucc-dashboard/puc-center-merge" className="nav-link text-white">
                  <FaScroll size={"0.77em"}/>PUC Center Merge
                </Link>
              </li>

              <li 
                className="nav-item menu-heading dropdown"
                onMouseEnter={() => setOpenDropdown("pucc-transfer")}
                onMouseLeave={handleMouseLeave}
              >
                <button
                  ref={(el) => { btnRefs.current["pucc-transfer"] = el; }}
                  type="button"
                  className="nav-link dropdown-toggle border-0 bg-transparent"
                  onClick={() => toggleDropdown("pucc-transfer")}
                >
                  <PiUserSwitch size={"0.88em"}/>Transfer of Ownership
                  <FaChevronDown size={"0.77em"} className="dropdown-icon" />
                </button>
                <ul
                  className={`dropdown-menu modern-dropdown ${isOpen("pucc-transfer") ? "show" : ""}`}
                  style={menuStyle("pucc-transfer")}
                >
                  <li><Link className="dropdown-item" to="/pucc-dashboard/transfer-of-ownership">Transfer of Ownership</Link></li>
                  <li><Link className="dropdown-item" to="/pucc-dashboard/transfer-of-ownership-upload">Transfer of Ownership upload document</Link></li>
                  <li><Link className="dropdown-item" to="/pucc-dashboard/transfer-of-ownership-status">Transfer of Ownership Status</Link></li>
                </ul>
              </li>

              <li 
                className="nav-item menu-heading dropdown"
                onMouseEnter={() => setOpenDropdown("pucc-workplace")}
                onMouseLeave={handleMouseLeave}
              >
                <button
                  ref={(el) => { btnRefs.current["pucc-workplace"] = el; }}
                  type="button"
                  className="nav-link dropdown-toggle border-0 bg-transparent"
                  onClick={() => toggleDropdown("pucc-workplace")}
                >
                  <MdEditLocationAlt size={"0.77em"}/>Work Place Change
                  <FaChevronDown size={"0.77em"} className="dropdown-icon" />
                </button>
                <ul
                  className={`dropdown-menu modern-dropdown ${isOpen("pucc-workplace") ? "show" : ""}`}
                  style={menuStyle("pucc-workplace")}
                >
                  <li><Link className="dropdown-item" to="/pucc-dashboard/work-place-change-application">Work Place Change Application</Link></li>
                  <li><Link className="dropdown-item" to="/pucc-dashboard/download-work-place-change-application">Download Work Place Change Application</Link></li>
                  <li><Link className="dropdown-item" to="/pucc-dashboard/work-place-change-document-upload">Work Place Change Document Upload</Link></li>
                  <li><Link className="dropdown-item" to="/pucc-dashboard/work-place-change-status-check">Work Place Change Status check</Link></li>
                </ul>
              </li>

              <li 
                className="nav-item menu-heading dropdown"
                onMouseEnter={() => setOpenDropdown("pucc-machine")}
                onMouseLeave={handleMouseLeave}
              >
                <button
                  ref={(el) => { btnRefs.current["pucc-machine"] = el; }}
                  type="button"
                  className="nav-link dropdown-toggle border-0 bg-transparent"
                  onClick={() => toggleDropdown("pucc-machine")}
                >
                  <FaWrench size={"0.77em"} /> Machine Details
                  <FaChevronDown size={"0.77em"} className="dropdown-icon" />
                </button>
                <ul
                  className={`dropdown-menu modern-dropdown ${isOpen("pucc-machine") ? "show" : ""}`}
                  style={menuStyle("pucc-machine")}
                >
                  <li><Link className="dropdown-item" to="/pucc-dashboard/machine-details-add">Machine Details Add</Link></li>
                  <li><Link className="dropdown-item" to="/pucc-dashboard/machine-details-edit-pending">Machine Details Edit Pending Requests</Link></li>
                  <li><Link className="dropdown-item" to="/pucc-dashboard/machine-details-edit">Machine Details Edit</Link></li>
                </ul>
              </li>

              <li 
                className="nav-item menu-heading dropdown"
                onMouseEnter={() => setOpenDropdown("pucc-reports")}
                onMouseLeave={handleMouseLeave}
              >
                <button
                  ref={(el) => { btnRefs.current["pucc-reports"] = el; }}
                  type="button"
                  className="nav-link dropdown-toggle border-0 bg-transparent"
                  onClick={() => toggleDropdown("pucc-reports")}
                >
                  <TbReportSearch size={"0.77em"} /> Reports
                  <FaChevronDown size={"0.77em"} className="dropdown-icon" />
                </button>
                <ul
                  className={`dropdown-menu modern-dropdown ${isOpen("pucc-reports") ? "show" : ""}`}
                  style={menuStyle("pucc-reports")}
                >
                  <li><Link className="dropdown-item" to="/pucc-dashboard/pucc-history">PUCC History</Link></li>
                  <li><Link className="dropdown-item" to="/pucc-dashboard/pucc-details-code">PUCC details (center code based)</Link></li>
                  <li><Link className="dropdown-item" to="/pucc-dashboard/reprint-puc-certificate">Reprint PUC certificate</Link></li>
                  <li><Link className="dropdown-item" to="/pucc-dashboard/issued-certificate">PUC certificates issued</Link></li>
                  <li><Link className="dropdown-item" to="/pucc-dashboard/center-detail-report">PUCC center details report</Link></li>
                  <li><Link className="dropdown-item" to="/pucc-dashboard/class-based-summary">PUCC summary report class based</Link></li>
                  <li><Link className="dropdown-item" to="/pucc-dashboard/fee-collection-report">PUC center fees Collection report</Link></li>
                  <li><Link className="dropdown-item" to="/pucc-dashboard/amc-report">Machine AMC/Callibration Dtls report</Link></li>
                  <li><Link className="dropdown-item" to="/pucc-dashboard/e-pollution-report">E-pollution report</Link></li>
                  <li><Link className="dropdown-item" to="/pucc-dashboard/pollution-center-performance-report">Pollution center Performance report</Link></li>
                  <li><Link className="dropdown-item" to="/pucc-dashboard/zonal-report">Zonal monthly report</Link></li>
                </ul>
              </li>

              <li 
                className="nav-item menu-heading dropdown"
                onMouseEnter={() => setOpenDropdown("pucc-profile")}
                onMouseLeave={handleMouseLeave}
              >
                <button
                  ref={(el) => { btnRefs.current["pucc-profile"] = el; }}
                  type="button"
                  className="nav-link dropdown-toggle border-0 bg-transparent"
                  onClick={() => toggleDropdown("pucc-profile")}
                >
                  <FaUserEdit size={"0.77em"} /> Edit Profile
                  <FaChevronDown size={"0.77em"} className="dropdown-icon" />
                </button>
                <ul
                  className={`dropdown-menu modern-dropdown ${isOpen("pucc-profile") ? "show" : ""}`}
                  style={menuStyle("pucc-profile")}
                >
                  <li><Link className="dropdown-item" to="/pucc-dashboard/edit-user">Personal Details</Link></li>
                  <li><Link className="dropdown-item" to="/pucc-dashboard/change-password">Change Password</Link></li>
                  <li><Link className="dropdown-item" to="/pucc-dashboard/view-certificate">Puc Center Certificate</Link></li>
                </ul>
              </li>

              <li 
                className="nav-item menu-heading dropdown"
                onMouseEnter={() => setOpenDropdown("pucc-other")}
                onMouseLeave={handleMouseLeave}
              >
                <button
                  ref={(el) => { btnRefs.current["pucc-other"] = el; }}
                  type="button"
                  className="nav-link dropdown-toggle border-0 bg-transparent"
                  onClick={() => toggleDropdown("pucc-other")}
                >
                  <MdMiscellaneousServices size={"0.77em"} /> Other
                  <FaChevronDown size={"0.77em"} className="dropdown-icon" />
                </button>
                <ul
                  className={`dropdown-menu modern-dropdown ${isOpen("pucc-other") ? "show" : ""}`}
                  style={menuStyle("pucc-other")}
                >
                  <li>
                    <a className="dropdown-item" href={mobileApp} style={{ cursor: "pointer" }} download={"pucc-app.apk"} title="download mobile app">
                      <IoLogoAndroid size={"1.3em"} /> PUCC Application
                    </a>
                  </li>
                  <li>
                    <Link className="dropdown-item" to="/pucc-dashboard/centre-mobile-configuration">
                      <FaWrench size={"0.77em"} />&nbsp;Center Mobile Configuration
                    </Link>
                  </li>
                  <li>
                    <a className="dropdown-item" href={userManualPdf} style={{ cursor: "pointer" }} target="_blanck" title="download manual">
                      <FaRegQuestionCircle size={"0.77em"} />&nbsp;Help
                    </a>
                  </li>
                </ul>
              </li>
            </>
          )}

          {role==="PORTAL_ADMIN" &&(
            <>
              <li>
                <Link to={"/portal-admin-dashboard"} className="nav-link text-white">
                  <MdDashboard size={"0.77em"}/>Dashboard                
                </Link>
              </li>
              <li 
                className="nav-item menu-heading dropdown"
                onMouseEnter={() => setOpenDropdown("portal-admin-reports")}
                onMouseLeave={handleMouseLeave}
              >
                <button
                  ref={(el) => { btnRefs.current["portal-admin-reports"] = el; }}
                  type="button"
                  className="nav-link dropdown-toggle border-0 bg-transparent"
                  onClick={() => toggleDropdown("portal-admin-reports")}
                >
                  <TbReportSearch size={"0.77em"} /> Reports
                  <FaChevronDown size={"0.77em"} className="dropdown-icon" />
                </button>
                <ul
                  className={`dropdown-menu modern-dropdown ${isOpen("pucc-reports") ? "show" : ""}`}
                  style={menuStyle("portal-admin-reports")}
                >
                  <li><Link className="dropdown-item" to="/portal-admin-dashboard/pucc-certificates-issued">PUCC Certificates Issued</Link></li>
                  <li><Link className="dropdown-item" to="/portal-admin-dashboard/registered-pucc-user">Registered PUC Users</Link></li>
                  <li><Link className="dropdown-item" to="/portal-admin-dashboard/register-pucc-center-reports">Register PUC Center Reports</Link></li>
                  <li><Link className="dropdown-item" to="/portal-admin-dashboard/audit-trail">Audit Trail</Link></li>
                  <li><Link className="dropdown-item" to="/portal-admin-dashboard/site-verification-report">Site Verification Report</Link></li>
                </ul>
              </li>
              <li>
                <a className="nav-link d-flex align-items-center gap-0" href={userManualPdf} style={{ cursor: "pointer" }} target="_blanck" title="download manual">
                  <FaRegQuestionCircle size={"0.77em"}/>&nbsp;Help
                </a>
              </li>
              <li>
                <a className="nav-link d-flex align-items-center gap-0" href={mobileApp} style={{ cursor: "pointer" }} download={"pucc-app.apk"} title="download mobile app">
                  <IoLogoAndroid/>Download Mobile App
                </a>
              </li>
            </>
          )}

          {role === "PCB_USER" && (
            <>
              <li>
                <Link to="/pcb-user-dashboard" className="nav-link text-white">
                  <MdDashboard size={"0.77em"} /> Dashboard
                </Link>
              </li>
              <li
                className="nav-item menu-heading dropdown"
                onMouseEnter={() => setOpenDropdown("pcb-user-admin-activity")}
                onMouseLeave={() => setOpenDropdown(null)}
                style={{ position: "relative" }}
              >
                <button
                  ref={(el) => { if (el) btnRefs.current["pcb-user-admin-activity"] = el; }}
                  className="nav-link dropdown-toggle border-0 bg-transparent"
                  onClick={() => toggleDropdown("pcb-user-admin-activity")}
                >
                  Admin Activity <FaChevronDown size={"0.77em"} className="dropdown-icon" />
                </button>
                <ul
                  className={`dropdown-menu modern-dropdown ${isOpen("pcb-user-admin-activity") ? "show" : ""}`}
                  style={menuStyle("pcb-user-admin-activity")}
                >
                  <li><Link className="dropdown-item" to="/pcb-user-dashboard/create-user">Create User</Link></li>
                  <li><Link className="dropdown-item" to="/pcb-user-dashboard/create-manufacturer">Create Manufacturer</Link></li>
                  <li><Link className="dropdown-item" to="/pcb-user-dashboard/edit-manufacturer">Edit Manufacturer</Link></li>
                  <li><Link className="dropdown-item" to="/pcb-user-dashboard/create-model">Create Model</Link></li>
                  <li><Link className="dropdown-item" to="/pcb-user-dashboard/edit-manufacturer-model">Edit Manufacturer Model</Link></li>
                  <li><Link className="dropdown-item" to="/pcb-user-dashboard/insert-type-approval">Insert Type Approval Details</Link></li>
                  <li><Link className="dropdown-item" to="/pcb-user-dashboard/edit-type-approval">Edit Type Approval Dtls</Link></li>
                  <li><Link className="dropdown-item" to="/pcb-user-dashboard/manufacturer-api-config">Manufacturer API Configuration</Link></li>
                </ul>
              </li>
              <li
                className="nav-item menu-heading dropdown"
                onMouseEnter={() => setOpenDropdown("pcb-user-reports")}
                onMouseLeave={handleMouseLeave}
              >
                <button
                  ref={(el) => { if (el) btnRefs.current["pcb-user-reports"] = el; }}
                  type="button"
                  className="nav-link dropdown-toggle border-0 bg-transparent"
                  onClick={() => toggleDropdown("pcb-user-reports")}
                >
                  <TbReportSearch size={"0.77em"} /> Reports
                  <FaChevronDown size={"0.77em"} className="dropdown-icon" />
                </button>
                <ul
                  className={`dropdown-menu modern-dropdown ${isOpen("pcb-user-reports") ? "show" : ""}`}
                  style={menuStyle("pcb-user-reports")}
                >
                  <li><Link className="dropdown-item" to="/pcb-user-dashboard/certificate-fee-report">Certificate Fee Report</Link></li>
                  <li><Link className="dropdown-item" to="/pcb-user-dashboard/certificate-issued-govt-fees-report">Certificate Issued Govt Fees Report</Link></li>
                  <li><Link className="dropdown-item" to="/pcb-user-dashboard/download-inspection-report">Download Inspection Report</Link></li>
                  <li><Link className="dropdown-item" to="/pcb-user-dashboard/puc-center-application-report">PUC Center Application Report</Link></li>
                  <li><Link className="dropdown-item" to="/pcb-user-dashboard/puc-centre-certificate-issue-details-report">PUC Centre Certificate Issue Details</Link></li>
                  <li><Link className="dropdown-item" to="/pcb-user-dashboard/puc-centre-summary-report">PUC Centre Summary Report</Link></li>
                  <li><Link className="dropdown-item" to="/pcb-user-dashboard/puc-revenue-report">PUC Revenue Report</Link></li>
                  <li><Link className="dropdown-item" to="/pcb-user-dashboard/recharge-report">Recharge Report</Link></li>
                  <li><Link className="dropdown-item" to="/pcb-user-dashboard/hq-consolidated-report">HQ Consolidated Report</Link></li>
                  <li><Link className="dropdown-item" to="/pcb-user-dashboard/pucc-darpan-report">PUCC Darpan Report</Link></li>
                  <li><Link className="dropdown-item" to="/pcb-user-dashboard/vahan-darpan-report">Vahan Darpan Report</Link></li>
                  <li><Link className="dropdown-item" to="/pcb-user-dashboard/aets-details-report">AETS Details Report</Link></li>
                </ul>
              </li>
              <li className="nav-item menu-heading">
                <Link className="nav-link border-0 bg-transparent" to="/pcb-user-dashboard/certificate-issue-exempted">
                  Vehicle Certificate Exemption
                </Link>
              </li>
              <li
                className="nav-item menu-heading dropdown"
                onMouseEnter={() => setOpenDropdown("pcb-user-machine")}
                onMouseLeave={handleMouseLeave}
              >
                <button
                  ref={(el) => { if (el) btnRefs.current["pcb-user-machine"] = el; }}
                  type="button"
                  className="nav-link dropdown-toggle border-0 bg-transparent"
                  onClick={() => toggleDropdown("pcb-user-machine")}
                >
                  <FaCar size={"0.77em"} /> Machine
                  <FaChevronDown size={"0.77em"} className="dropdown-icon" />
                </button>
                <ul
                  className={`dropdown-menu modern-dropdown ${isOpen("pcb-user-machine") ? "show" : ""}`}
                  style={menuStyle("pcb-user-machine")}
                >
                  <li><Link className="dropdown-item" to="/pcb-user-dashboard/machine/amc-oem">Machine AMC Request (OEM)</Link></li>
                  <li><Link className="dropdown-item" to="/pcb-user-dashboard/machine/calibration">Machine Calibration</Link></li>
                  <li><Link className="dropdown-item" to="/pcb-user-dashboard/machine/calibration-oem">Machine Calibration (OEM)</Link></li>
                  <li><Link className="dropdown-item" to="/pcb-user-dashboard/machine/calibration-approve-pcb">Approve Calibration (PCB)</Link></li>
                </ul>
              </li>
              <li
                className="nav-item menu-heading dropdown"
                onMouseEnter={() => setOpenDropdown("pcb-user-manufacturer")}
                onMouseLeave={handleMouseLeave}
              >
                <button
                  ref={(el) => { if (el) btnRefs.current["pcb-user-manufacturer"] = el; }}
                  type="button"
                  className="nav-link dropdown-toggle border-0 bg-transparent"
                  onClick={() => toggleDropdown("pcb-user-manufacturer")}
                >
                   Manufacturer
                  <FaChevronDown size={"0.77em"} className="dropdown-icon" />
                </button>
                <ul
                  className={`dropdown-menu modern-dropdown ${isOpen("pcb-user-manufacturer") ? "show" : ""}`}
                  style={menuStyle("pcb-user-manufacturer")}
                >
                  <li><Link className="dropdown-item" to="/pcb-user-dashboard/manufacturer/approve-model">Approve Model</Link></li>
                  <li><Link className="dropdown-item" to="/pcb-user-dashboard/manufacturer/create-model">Create Model</Link></li>
                  <li><Link className="dropdown-item" to="/pcb-user-dashboard/manufacturer/edit-model">Edit Model</Link></li>
                  <li><Link className="dropdown-item" to="/pcb-user-dashboard/manufacturer/edit-serial">Edit Serial</Link></li>
                  <li><Link className="dropdown-item" to="/pcb-user-dashboard/manufacturer/api-config">API Config</Link></li>
                  <li><Link className="dropdown-item" to="/pcb-user-dashboard/manufacturer/api-config-model">API Config (Model Wise)</Link></li>
                </ul>
              </li>
            </>
          )}

          {role === "SUPER_ADMIN" && (
            <>
              <li>
                <Link to="/super-admin-dashboard" className="nav-link text-white">
                  <MdDashboard size={"0.77em"} /> Dashboard
                </Link>
              </li>
              <li
                className="nav-item menu-heading dropdown"
                onMouseEnter={() => setOpenDropdown("super-admin-activity")}
                onMouseLeave={handleMouseLeave}
              >
                <button
                  ref={(el) => { if (el) btnRefs.current["super-admin-activity"] = el; }}
                  type="button"
                  className="nav-link dropdown-toggle border-0 bg-transparent"
                  onClick={() => toggleDropdown("super-admin-activity")}
                >
                   Admin Activity
                  <FaChevronDown size={"0.77em"} className="dropdown-icon" />
                </button>
                <ul
                  className={`dropdown-menu modern-dropdown ${isOpen("super-admin-activity") ? "show" : ""}`}
                  style={menuStyle("super-admin-activity")}
                >
                  <li><Link className="dropdown-item" to="/super-admin-dashboard/create-user">Create User</Link></li>
                  <li><Link className="dropdown-item" to="/super-admin-dashboard/insert-notification">Insert Notification</Link></li>
                  <li><Link className="dropdown-item" to="/super-admin-dashboard/mobile-apk-upload">mobile Apk Upload</Link></li>
                  <li><Link className="dropdown-item" to="/super-admin-dashboard/send-message">Send Message</Link></li>
                  <li><Link className="dropdown-item" to="/super-admin-dashboard/edit-notification">Edit Notification</Link></li>
                  <li><Link className="dropdown-item" to="/super-admin-dashboard/state-configuration">State Configuration</Link></li>
                  <li><Link className="dropdown-item" to="/super-admin-dashboard/state-configuration-audit-log">State Configuration Audit Log</Link></li>
                  <li><Link className="dropdown-item" to="/super-admin-dashboard/server-logs"> Server Logs</Link></li>
                  <li><Link className="dropdown-item" to="/super-admin-dashboard/office-configuration">Office Configuration</Link></li>
                  <li><Link className="dropdown-item" to="/super-admin-dashboard/create-type-approval-agency">create Type Approval Agency</Link></li>
                  <li><Link className="dropdown-item" to="/super-admin-dashboard/manufacturer-api-configuration">Manufacturer API Configuration</Link></li>
                </ul>
              </li>
            </>
          )}
          </ul>
          {canScrollRight && (
            <button className="scroll-arrow right" onClick={() => scrollByAmount(200)}>
              <FaChevronRight size={"1em"} />
              {/* <FaForward size={"1em"} /> */}
            </button>
          )}
        </div>

        <div className="d-flex align-items-center gap-3 flex-shrink-0 ms-3">
          <span>Welcome {username}</span>
          <button
            className="btn btn-sm"
            id="btnsize"
            onClick={handleLogoutClick}
            title="Logout"
          >
            <FaSignOutAlt color="white" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default PuccMenuBar;