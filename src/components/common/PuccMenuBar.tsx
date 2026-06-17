import "../../assets/styles/navbar.css";
import { Link } from "react-router-dom";
import { FaRupeeSign } from "react-icons/fa";
import { FaUserCheck } from "react-icons/fa";
import { GrDocumentVerified } from "react-icons/gr";
import { MdOutlineVerified } from "react-icons/md";
import {FaSignOutAlt} from "react-icons/fa"
import { TbCertificate } from "react-icons/tb";
import { MdDashboard } from "react-icons/md";
import { FaUserEdit } from "react-icons/fa";
import { useState } from "react";
import { FaChevronDown } from "react-icons/fa";
import { FaPlus } from "react-icons/fa";
import { FaPencilAlt } from "react-icons/fa";
import { FaRegQuestionCircle } from "react-icons/fa";
import userManualPdf from "../../assets/PUC-UserManual.pdf";
import { FaWrench } from "react-icons/fa";
import mobileApp from "../../assets/app/puc-center-app.apk"
import { IoLogoAndroid } from "react-icons/io";
import { FaScroll } from "react-icons/fa";
import { MdMiscellaneousServices } from "react-icons/md";
import { TbReportSearch } from "react-icons/tb";
interface Props {
  role: string;
  onLogout: () => void;
}
const PuccMenuBar = ({ role, onLogout }: Props) => {
  const username = sessionStorage.getItem("username") || "User";
  const handleLogoutClick = () => {
    onLogout();
    sessionStorage.clear();
  };
  const [openDropdown, setOpenDropdown] =
      useState<string | null>(null);
  //toggle dropdown
  const toggleDropdown = (
    name: string
  ) => {
    setOpenDropdown(
      openDropdown === name
        ? null
        : name
    );
  };
  return (
    <div className="pucc-menubar text-white p-2">
      <div className="container-fluid d-flex justify-content-between align-items-center">
        {/* LEFT MENU */}
        {/* <ul className="nav pucc-menu gap-3 "> */}
        <ul className="nav pucc-menu gap-3 flex-nowrap scrollable-navbar">
          {/* ADMIN */}
          {role === "ADMIN" && (
            <>
              <li>
                <Link
                  to="/admin-dashboard"
                  className="nav-link text-white"
                >
                  <MdDashboard />
                  Dashboard
                </Link>
              </li>
              <li>
                <Link
                  to="/admin-dashboard/approve-users"
                  className="nav-link d-flex align-items-center gap-0"
                >
                  <FaUserCheck />
                  Approve PUC User
                </Link>
              </li>
              <li>
                <Link
                  to="/admin-dashboard/verify-document"
                  className="nav-link d-flex align-items-center gap-0"
                >
                  <GrDocumentVerified />
                  Document Verification
                </Link>
              </li>
            </>
          )}
          {/* PCB VERIFIER */}
          {role === "PCB_VERIFIER" && (
            <>
              <li>
                <Link
                  to="/pcb-verifier-dashboard"
                  className="nav-link text-white"
                >
                  <MdDashboard />
                  PCB Dashboard
                </Link>
              </li>             
              <li>
                <Link
                  to="pcb-verifier-dashboard/pcb-verification-status"
                  className="nav-link d-flex align-items-center gap-0 text-white"
                >
                  <MdOutlineVerified />
                  PCB Verification
                </Link>
              </li>
            </>
          )}
          {/* SITE VERIFIER */}
          {role === "SITE_VERIFIER" && (
            <>
              <li>
                <Link
                  to="/site-verifier-dashboard"
                  className="nav-link text-white"
                >
                  <MdDashboard />
                  Site Dashboard
                </Link>
              </li>
              <li>
                <Link
                  to="site-verifier-dashboard/site-inspection"
                  className="nav-link d-flex align-items-center gap-0"
                >
                  <MdOutlineVerified />
                  Site verification
                </Link>
              </li>
            </>
          )}
          {/* CASHIER */}
          {role === "CASHIER" && (
            <>
              <li className="nav-item menu-heading">
                <Link
                  to="/cashier-dashboard"
                  className="nav-link d-flex align-items-center gap-0 text-white"
                >
                  <MdDashboard />
                  Cashier Dashboard
                </Link>
              </li>              
              <li>
                <Link
                  to="/cashier-dashboard/fees-collect"
                  className="nav-link d-flex align-items-center gap-0"
                >
                  <FaRupeeSign/>
                  Fees Collect
                </Link>
              </li>
            </>
          )}
          {/* PUCC USER */}
          {role === "PUC_CENTER_USER" && (
            <>
              <li>
                <Link
                  to="/pucc-dashboard"
                  className="nav-link text-white"
                >
                  <MdDashboard size={"1em"}/>
                  Dashboard
                </Link>
              </li>              
              {/* <li>
                <Link
                  to="/pucc-dashboard/issue-puc-main"
                  className="nav-link d-flex align-items-center gap-0 text-white"
                >
                  <TbCertificate />
                  Issue PUC
                </Link>
              </li>
              <li>
                <Link
                  to="/pucc-dashboard/gst-request"
                  className="nav-link d-flex align-items-center gap-0 text-white"
                >
                  <FaPlus size={"0.67em"}/>
                  GST Request
                </Link>
              </li>
              <li>
                <Link
                  to="/pucc-dashboard/vahan-data-correction"
                  className="nav-link d-flex align-items-center gap-0 text-white"
                >
                  <FaPencilAlt size={"0.67em"}/>
                  Vahan Data Correction
                </Link>
              </li> */}
                <li className="nav-item menu-heading dropdown">
                  <button
                    type="button"
                    className="nav-link dropdown-toggle border-0 bg-transparent"
                    onClick={() =>
                      toggleDropdown(
                        "online"
                      )
                    }
                  >
                    PUCC Center
                    <FaChevronDown size={"0.77em"} className="dropdown-icon" />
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
                        to="/pucc-dashboard/issue-puc-main"
                      >
                        Issue PUCC
                      </Link>
                    </li>
                    <li>
                      <Link
                        className="dropdown-item"
                        to="/pucc-dashboard/gst-request"
                      >
                        GST Request
                      </Link>
                    </li>
                    <li>
                      <Link
                        className="dropdown-item"
                        to="/pucc-dashboard/vahan-data-correction"
                      >
                        Vahan Data Correction
                      </Link>
                    </li>
                  </ul>
                </li>
                <li className="nav-item menu-heading dropdown">
                  <button
                    type="button"
                    className="nav-link dropdown-toggle border-0 bg-transparent"
                    onClick={() =>
                      toggleDropdown(
                        "online"
                      )
                    }
                  >
                    Transfer of Ownership
                    <FaChevronDown size={"0.77em"} className="dropdown-icon" />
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
                        to="/pucc-dashboard/transfer-of-ownership"
                      >
                        Transfer of Ownership
                      </Link>
                    </li>
                    <li>
                      <Link
                        className="dropdown-item"
                        to="/pucc-dashboard/transfer-of-ownership-upload"
                      >
                        Transfer of Ownership upload document
                      </Link>
                    </li>
                    <li>
                      <Link
                        className="dropdown-item"
                        to="/pucc-dashboard/transfer-of-ownership-status"
                      >
                        Transfer of Ownership Status
                      </Link>
                    </li>
                  </ul>
                </li>
                <li className="nav-item menu-heading dropdown">
                  <button
                    type="button"
                    className="nav-link dropdown-toggle border-0 bg-transparent"
                    onClick={() =>
                      toggleDropdown(
                        "online"
                      )
                    }
                  >
                    Work Place Change
                    <FaChevronDown size={"0.77em"} className="dropdown-icon" />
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
                        to="/pucc-dashboard/work-place-change-application"
                      >
                        Work Place Change Application
                      </Link>
                    </li>
                    <li>
                      <Link
                        className="dropdown-item"
                        to="/pucc-dashboard/download-work-place-change-application"
                      >
                        Download Work Place Change Application
                      </Link>
                    </li>
                    <li>
                      <Link
                        className="dropdown-item"
                        to="/pucc-dashboard/work-place-change-document-upload"
                      >
                        Work Place Change Document Upload
                      </Link>
                    </li>
                    <li>
                      <Link
                        className="dropdown-item"
                        to="/pucc-dashboard/work-place-change-status-check"
                      >
                        Work Place Change Status check
                      </Link>
                    </li>
                  </ul>
                </li>
                <li className="nav-item menu-heading dropdown">
                  <button
                    type="button"
                    className="nav-link dropdown-toggle border-0 bg-transparent"
                    onClick={() =>
                      toggleDropdown(
                        "online"
                      )
                    }
                  >
                    <FaWrench size={"0.77em"} />
                    Machine Details
                    <FaChevronDown size={"0.77em"} className="dropdown-icon" />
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
                        to="/pucc-dashboard/machine-details-add"
                      >
                        Machine Details Add
                      </Link>
                    </li>
                    <li>
                      <Link
                        className="dropdown-item"
                        to="/pucc-dashboard/machine-details-edit-pending"
                      >
                        Machine Details Edit Pending Requests
                      </Link>
                    </li>
                    <li>
                      <Link
                        className="dropdown-item"
                        to="/pucc-dashboard/machine-details-edit"
                      >
                        Machine Details Edit
                      </Link>
                    </li>
                  </ul>
                </li>
                <li className="nav-item menu-heading dropdown">
                  <button
                    type="button"
                    className="nav-link dropdown-toggle border-0 bg-transparent"
                    onClick={() =>
                      toggleDropdown(
                        "online"
                      )
                    }
                  >
                    <TbReportSearch size={"0.77em"} />
                    Reports
                    <FaChevronDown size={"0.77em"} className="dropdown-icon" />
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
                        to="/pucc-dashboard/pucc-history"
                      >
                        PUCC History
                      </Link>
                    </li>
                    <li>
                      <Link
                        className="dropdown-item"
                        to="/pucc-dashboard/pucc-details-code"
                      >
                        PUCC details (center code based)
                      </Link>
                    </li>
                    <li>
                      <Link
                        className="dropdown-item"
                        to="/pucc-dashboard/reprint-puc-certificate"
                      >
                        Reprint PUC certificate
                      </Link>
                    </li>
                    <li>
                      <Link
                        className="dropdown-item"
                        to="/pucc-dashboard/issued-certificate"
                      >
                        PUC certificates issued
                      </Link>
                    </li>
                    <li>
                      <Link
                        className="dropdown-item"
                        to="/pucc-dashboard/center-detail-report"
                      >
                        PUCC center details report
                      </Link>
                    </li>
                    <li>
                      <Link
                        className="dropdown-item"
                        to="/pucc-dashboard/class-based-summary"
                      >
                        PUCC summary report class based
                      </Link>
                    </li>
                    <li>
                      <Link
                        className="dropdown-item"
                        to="/pucc-dashboard/fee-collection-report"
                      >
                        PUC center fees Collection report
                      </Link>
                    </li>
                    <li>
                      <Link
                        className="dropdown-item"
                        to="/pucc-dashboard/amc-report"
                      >
                        Machine AMC/Callibration Dtls report
                      </Link>
                    </li>
                    <li>
                      <Link
                        className="dropdown-item"
                        to="/pucc-dashboard/e-pollution-report"
                      >
                        E-pollution report
                      </Link>
                    </li>
                    <li>
                      <Link
                        className="dropdown-item"
                        to="/pucc-dashboard/#"
                      >
                        Pollution center Performance report
                      </Link>
                    </li>
                    <li>
                      <Link
                        className="dropdown-item"
                        to="/pucc-dashboard/zonal-report"
                      >
                        Zonal monthly report
                      </Link>
                    </li>
                  </ul>
                </li>
                <li className="nav-item menu-heading dropdown">
                  <button
                    type="button"
                    className="nav-link dropdown-toggle border-0 bg-transparent"
                    onClick={() =>
                      toggleDropdown(
                        "online"
                      )
                    }
                  >
                    <FaUserEdit size={"0.77em"} />
                    Profile
                    <FaChevronDown size={"0.77em"} className="dropdown-icon" />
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
                        to="/pucc-dashboard/edit-user"
                      >
                        Personal Details
                      </Link>
                    </li>
                    <li>
                      <Link
                        className="dropdown-item"
                        to="/pucc-dashboard/change-password"
                      >
                        Change Password
                      </Link>
                    </li>
                    <li>
                      <Link
                        className="dropdown-item"
                        to="/pucc-dashboard/view-certificate"
                      >
                        Puc Center Certificate
                      </Link>
                    </li>
                  </ul>
                </li>
                <li className="nav-item menu-heading dropdown">
                  <button
                    type="button"
                    className="nav-link dropdown-toggle border-0 bg-transparent"
                    onClick={() =>
                      toggleDropdown(
                        "online"
                      )
                    }
                  >
                    <MdMiscellaneousServices size={"0.77em"} />
                    Other
                    <FaChevronDown size={"0.77em"} className="dropdown-icon" />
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
                      <a
                        className="dropdown-item"
                        href={mobileApp}
                        style={{cursor:"pointer"}}
                        download={"pucc-app.apk"}
                        title="download mobile app"
                      >
                        <IoLogoAndroid size={"1.3em"}/>
                        PUCC Application
                      </a>
                    </li>
                    <li>
                      <Link
                        className="dropdown-item"
                        to="/pucc-dashboard/centre-mobile-configuration"
                      >
                        <FaWrench size={"0.77em"}/>
                      &nbsp;Center Mobile Configuration
                      </Link>
                    </li>
                    <li>
                      <a
                        className="dropdown-item"
                        href={userManualPdf}
                        style={{cursor:"pointer"}}
                        target="_blanck"
                        title="download manual"
                      >
                        <FaRegQuestionCircle size={"0.77em"}/>
                        &nbsp;Help
                      </a>
                    </li>
                  </ul>
                </li>
            </>
          )}
        </ul>
        {/* RIGHT SIDE */}
        {/* <div className="d-flex align-items-center gap-3"> */}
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