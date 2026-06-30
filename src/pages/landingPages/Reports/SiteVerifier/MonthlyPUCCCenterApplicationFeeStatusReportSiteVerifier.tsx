import { useState, useEffect } from "react";
import { FaFilePdf } from "react-icons/fa6";
import Pagination from "../../../../components/common/Pagination";
import "../../../../assets/styles/Pagination.css";
import "../../../../assets/styles/dashboardmenu.css";

// Updated Mock Data to match the new headers
const historyData = [
    {
        sNo: "1",
        officeName: "Contai",
        appNo: "WB1234",
        paymentDate: "12-05-2024",
        puccCentreName: "ABCD Center",
        appPaymentType: "New Application",
        paymentMode: "Online",
        paymentStatus: "SUCCESS",
        fee: "500",
        lateFee: "0",
        totalFee: "500",
        machineType: "Type A"
    },
    {
        sNo: "2",
        officeName: "Barasat",
        appNo: "WB4321",
        paymentDate: "22-05-2025",
        puccCentreName: "Barasat Auto Care",
        appPaymentType: "Renewal Application",
        paymentMode: "Cash",
        paymentStatus: "PENDING",
        fee: "300",
        lateFee: "50",
        totalFee: "350",
        machineType: "Type B"
    },
    {
        sNo: "3",
        officeName: "Barrackpore",
        appNo: "WB9876",
        paymentDate: "15-06-2023",
        puccCentreName: "Eco Emission Test",
        appPaymentType: "New Application",
        paymentMode: "Online",
        paymentStatus: "REJECT",
        fee: "500",
        lateFee: "0",
        totalFee: "500",
        machineType: "Type A"
    }
];

// Helper arrays for dropdowns
const years = Array.from({ length: 2026 - 2010 + 1 }, (_, i) => 2010 + i);
const months = [
  "January", "February", "March", "April", "May", "June", 
  "July", "August", "September", "October", "November", "December"
];
const statuses = ["ALL", "SUCCESS", "REJECT", "PENDING", "CANCEL"];

const MonthlyPUCCAppFeeStatusReportSiteVerifier = () => {
  const [currentPage, setCurrentPage] = useState(1);
  
  // NEW STATES: For the Select Dropdowns & Radios
  const [selectedYear, setSelectedYear] = useState("");
  const [selectedMonth, setSelectedMonth] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("ALL");
  const [appType, setAppType] = useState("All");

  const [filteredData, setFilteredData] = useState(historyData);

  const rowsPerPage = 5;
  const lastRowIndex = currentPage * rowsPerPage;
  const firstRowIndex = lastRowIndex - rowsPerPage;
  
  const currentRows = filteredData.slice(firstRowIndex, lastRowIndex);
  const totalPage = Math.ceil(filteredData.length / rowsPerPage);

  const inputStyle = { width: "250px" };

  // HANDLER: Filter the data
  const handleGetDetails = () => {
    if (!selectedYear || !selectedMonth) {
        alert("Please select both Year and Month.");
        return;
    }

    let newData = historyData;

    if (selectedStatus !== "ALL") {
        newData = newData.filter(item => item.paymentStatus === selectedStatus);
    }

    if (appType !== "All") {
        newData = newData.filter(item => item.appPaymentType === appType);
    }

    setFilteredData(newData);
    setCurrentPage(1);
  };

  // HANDLER: Reset the filters
  const handleReset = () => {
    setSelectedYear("");
    setSelectedMonth("");
    setSelectedStatus("ALL");
    setAppType("All");
    setFilteredData(historyData);
    setCurrentPage(1);
  };

  return (
    <div className="section-body" id="card_comp">
      {/* HEADER & SEARCH CARD */}
      <div className="container mt-4">
        <div className=" mb-4">
          <h4 id="issuePUCcol" className="mb-4">
            <strong>Monthly PUCC Center Application Fee Status Report</strong>
          </h4>
        </div>

        <div className="row justify-content-center">
          <div className="col-md-11">
            <div className="bg-white p-4 rounded-3 shadow-sm border mb-4">
                
                {/* ROW 1: 3 Select Dropdowns */}
                <div className="d-flex flex-row justify-content-center flex-wrap gap-4 mb-4">
                    <div className="d-flex flex-column align-items-start">
                        <label className="fw-medium mb-2">Year <span className="text-danger">*</span></label>
                        <select 
                            className="form-select" 
                            style={inputStyle}
                            value={selectedYear}
                            onChange={(e) => setSelectedYear(e.target.value)}
                        >
                            <option value="">Select Year</option>
                            {years.map(year => (
                                <option key={year} value={year}>{year}</option>
                            ))}
                        </select>
                    </div>

                    <div className="d-flex flex-column align-items-start">
                        <label className="fw-medium mb-2">Month <span className="text-danger">*</span></label>
                        <select 
                            className="form-select" 
                            style={inputStyle}
                            value={selectedMonth}
                            onChange={(e) => setSelectedMonth(e.target.value)}
                        >
                            <option value="">Select Month</option>
                            {months.map(month => (
                                <option key={month} value={month}>{month}</option>
                            ))}
                        </select>
                    </div>

                    <div className="d-flex flex-column align-items-start">
                        <label className="fw-medium mb-2">Status <span className="text-danger">*</span></label>
                        <select 
                            className="form-select" 
                            style={inputStyle}
                            value={selectedStatus}
                            onChange={(e) => setSelectedStatus(e.target.value)}
                        >
                            {statuses.map(status => (
                                <option key={status} value={status}>{status}</option>
                            ))}
                        </select>
                    </div>
                </div>

                {/* ROW 2: 3 Radio Buttons */}
                <div className="d-flex flex-row justify-content-center align-items-center mb-4">
                    <div className="form-check form-check-inline mx-3">
                        <input
                            type="radio"
                            className="form-check-input"
                            name="appType"
                            id="allApp"
                            value="All"
                            checked={appType === "All"}
                            onChange={(e) => setAppType(e.target.value)}
                        />
                        <label className="form-check-label fw-medium" htmlFor="allApp">
                            All
                        </label>
                    </div>
                    <div className="form-check form-check-inline mx-3">
                        <input
                            type="radio"
                            className="form-check-input"
                            name="appType"
                            id="newApp"
                            value="New Application"
                            checked={appType === "New Application"}
                            onChange={(e) => setAppType(e.target.value)}
                        />
                        <label className="form-check-label fw-medium" htmlFor="newApp">
                            New Application
                        </label>
                    </div>
                    <div className="form-check form-check-inline mx-3">
                        <input
                            type="radio"
                            className="form-check-input"
                            name="appType"
                            id="rnwApp"
                            value="Renewal Application"
                            checked={appType === "Renewal Application"}
                            onChange={(e) => setAppType(e.target.value)}
                        />
                        <label className="form-check-label fw-medium" htmlFor="rnwApp">
                            Renewal Application
                        </label>
                    </div>
                </div>

                {/* Action Buttons */}
                <div className="d-flex flex-row justify-content-center align-items-center gap-3 mt-3">
                    <button className="btn btn-outline-secondary" type="button" onClick={handleGetDetails}>Get Details</button>
                    <button className="btn btn-outline-secondary" type="button" onClick={handleReset}>Reset</button>
                    <button className="btn btn-outline-secondary" type="button">Download Excel</button>
                </div>

            </div>
          </div>
        </div>

        {/* TABLE SECTION */}
        <div className="row justify-content-center">
          <div className="col-md-12">
            <div className="bg-white p-4 rounded-3 shadow-sm border">
              
              {/*PDF Export */}
              <div className="d-flex flex-wrap justify-content-between align-items-center mb-3">
                <div className="d-flex align-items-center">
                    <span className="fw-semibold me-3">Export to pdf</span>
                    <a
                      href="#"
                      download={"monthly_pucc_fee_report.pdf"}
                      title="Download report"
                      className="d-flex align-items-center text-decoration-none"
                    >
                      <FaFilePdf size="1.8em" className="text-danger" />
                    </a>
                </div>
              </div>

              {/* Table */}
              <div className="table-responsive">
                <table className="table table-hover align-middle text-center" id="tab_PUC_cert">
                  <thead className="table-light align-middle">
                    <tr>
                      <th>S. No.</th>
                      <th>Office Name</th>
                      <th>Application Number</th>
                      <th>Payment Date</th>
                      <th>Pucc Centre Name</th>
                      <th>Application Payment Type</th>
                      <th>Payment Mode</th>
                      <th>Payment Status</th>
                      <th>Fee</th>
                      <th>Late Fee</th>
                      <th>Total Fee</th>
                      <th>Machine Type</th>
                    </tr>
                  </thead>

                  <tbody>
                    {currentRows.length > 0 ? (
                      currentRows.map((row, index) => (
                        <tr key={index}>
                          <td>{row.sNo}</td>
                          <td className="text-start">{row.officeName}</td>
                          <td>{row.appNo}</td>
                          <td>{row.paymentDate}</td>
                          <td>{row.puccCentreName}</td>
                          <td>{row.appPaymentType}</td>
                          <td>{row.paymentMode}</td>
                          <td>{row.paymentStatus}</td>
                          <td>{row.fee}</td>
                          <td>{row.lateFee}</td>
                          <td>{row.totalFee}</td>
                          <td>{row.machineType}</td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan={12} className="text-center text-muted py-4">
                          No history details found for the selected filters.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>

              {/* Bottom Pagination */}
              {totalPage > 0 && (
                <div className="d-flex justify-content-center mt-3">
                    <Pagination
                    currentPage={currentPage}
                    setCurrentPage={setCurrentPage}
                    totalPage={totalPage}
                    />
                </div>
              )}

            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MonthlyPUCCAppFeeStatusReportSiteVerifier;