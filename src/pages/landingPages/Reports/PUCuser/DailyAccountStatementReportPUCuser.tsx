import React, { useState, useEffect } from "react";
import { FaFilePdf } from "react-icons/fa6";
import Pagination from "../../../../components/common/Pagination";
import "../../../../assets/styles/Pagination.css";
import "../../../../assets/styles/dashboardmenu.css";

import DailyAccountStatementReportService from "../../../../services/menu/Reports/DailyAccountStatementReportService";

interface HistoryItem {
  SNo: string;
  RecieptNo: string;
  PUCCcntrNm: string;
  PurposeOfApplication: string;
  TransactionDate: string;
  CenterName: string;
  PucMachineType: string;
  CertificateCount: number;
  Amount: number;
  Penalty: number;
  UserCharges: number;
  Total?: number;
}

const initialhistoryData: HistoryItem[] = [
  {
    SNo: "1",
    RecieptNo: "AB1234",
    PUCCcntrNm: "WB1234567890",
    PurposeOfApplication: "NEW",
    TransactionDate: "2024-05-15",
    CenterName: "DEMOPUCC",
    PucMachineType: "Opacity Meter",
    CertificateCount: 1,
    Amount: 1000,
    Penalty: 4,
    UserCharges: 40,
    Total: 0,
  },
  {
    SNo: "2",
    RecieptNo: "CD1234",
    PUCCcntrNm: "WB1234567810",
    PurposeOfApplication: "CERTIFICATE ISSUE",
    TransactionDate: "2025-05-15",
    CenterName: "TESTPUCC",
    PucMachineType: "Multi Gas Analyser",
    CertificateCount: 2,
    Amount: 400,
    Penalty: 8,
    UserCharges: 40,
    Total: 0,
  },
  {
    SNo: "3",
    RecieptNo: "EF1234",
    PUCCcntrNm: "WB1234567822",
    PurposeOfApplication: "NEW",
    TransactionDate: "2026-05-15",
    CenterName: "DEMOPUCC2",
    PucMachineType: "Opacity Meter",
    CertificateCount: 1,
    Amount: 800,
    Penalty: 50,
    UserCharges: 40,
    Total: 0,
  },
];

const DailyAccountStatementReport: React.FC = () => {
  const [currentPage, setCurrentPage] = useState(1);
  
  // Form State
  const [paymentMode, setPaymentMode] = useState("");
  const [fromdate, setfromdate] = useState("");
  const [machineType, setMachineType] = useState("");
  const [todate, settodate] = useState("");

  const [history, setHistory] = useState<HistoryItem[]>(initialhistoryData);
  const processedHistory = history.map((item) => ({
    ...item,
    Total: item.Amount + item.Penalty + item.UserCharges,
  }));

  const [filteredData, setFilteredData] = useState(initialhistoryData);

  const rowsPerPage = 5;
  const lastRowIndex = currentPage * rowsPerPage;
  const firstRowIndex = lastRowIndex - rowsPerPage;

  const currentRows = filteredData.slice(firstRowIndex, lastRowIndex);
  const totalPage = Math.ceil(filteredData.length / rowsPerPage);

  const inputStyle = { width: "350px" };

  // Calculate totals
  const columnTotals = processedHistory.reduce(
    (acc, curr) => {
      acc.CertificateCount += curr.CertificateCount || 0;
      acc.Amount += curr.Amount || 0;
      acc.Penalty += curr.Penalty || 0;
      acc.UserCharges += curr.UserCharges || 0;
      acc.Total += curr.Total || 0;
      return acc;
    },
    { CertificateCount: 0, Amount: 0, Penalty: 0, UserCharges: 0, Total: 0 }
  );

  // HANDLER: Filter the data and call the service
  const handleGetDetails = async () => {
    if (!fromdate || !todate) {
      alert("Please select both 'From' and 'To' dates.");
      return;
    }
    
    setCurrentPage(1);
    const payload = {
      filters: {
        paymentMode,
        fromdate,
        machineType,
        todate,
        
      },
      summaryTotals: columnTotals,
    };

    try {
      DailyAccountStatementReportService(payload);
    } catch (error) {
      console.error("Error fetching report details:", error);
    }
  };

  const handleReset = () => {
    setPaymentMode("");
    setfromdate("");
    setMachineType("");
    settodate("");
    setFilteredData(initialhistoryData);
    setCurrentPage(1);
  };

  return (
    <div className="section-body" id="card_comp">
      <div className="container mt-4">
        <div className=" mb-4">
          <h4 id="issuePUCcol" className="mb-4">
            <strong>Register PUCC Center Reports</strong>
          </h4>
        </div>

        <div className="row justify-content-center">
          <div className="col-md-10">
            <div className="bg-white p-4 rounded-3 shadow-sm border mb-4">
              <div className="d-flex flex-row">
                <form className="d-flex flex-column align-items-center" onSubmit={(e) => e.preventDefault()}>
                  <div className="d-flex flex-column align-items-start mb-3 mx-2 me-5">
                    <label className="fw-medium me-3 mb-2 pe-3" htmlFor="paymentmode" style={{ width: "180px", textAlign: "left" }}>
                      Payment Mode
                    </label>
                    <select 
                      name="paymentmode" 
                      id="paymentmode" 
                      style={inputStyle} 
                      className="form-select"
                      value={paymentMode}
                      onChange={(e) => setPaymentMode(e.target.value)}
                    >
                      <option value="">Select Payment Mode..</option>
                      <option value="counter">Counter Payment</option>
                      <option value="online">Online Payment</option>
                    </select>
                  </div>
                  <div className="d-flex flex-column align-items-start mb-3 mx-2 me-5">
                    <label className="fw-medium me-3 mb-2 pe-3" style={{ width: "180px", textAlign: "left" }}>
                      From date <span className="text-danger">*</span>
                    </label>
                    <input
                      className="form-control mb-2"
                      placeholder="Enter from date..."
                      style={inputStyle}
                      maxLength={10}
                      value={fromdate}
                      onChange={(e) => setfromdate(e.target.value)}
                      type="date"
                    />
                  </div>
                </form>
                <form className="d-flex flex-column align-items-center" onSubmit={(e) => e.preventDefault()}>
                  <div className="d-flex flex-column align-items-start mb-3 mx-2">
                    <label className="fw-medium me-3 mb-2" htmlFor="machinetype" style={{ width: "180px", textAlign: "left" }}>
                      Machine Type
                    </label>
                    <select 
                      name="machinetype" 
                      id="machinetype" 
                      style={inputStyle} 
                      className="form-select"
                      value={machineType}
                      onChange={(e) => setMachineType(e.target.value)}
                    >
                      <option value="">Select Machine Type..</option>
                      <option value="diesel">Opacity Meter (Diesel)</option>
                      <option value="petrol">Multi gas analyser (Petrol/CNG/LPG)</option>
                    </select>
                  </div>
                  <div className="d-flex flex-column align-items-start mb-3 mx-2">
                    <label className="fw-medium me-3 mb-2" style={{ width: "180px", textAlign: "left" }}>
                      To date <span className="text-danger">*</span>
                    </label>
                    <input
                      type="date"
                      className="form-control mb-2"
                      placeholder="Enter to date..."
                      style={inputStyle}
                      maxLength={10}
                      value={todate}
                      onChange={(e) => settodate(e.target.value)}
                    />
                  </div>
                </form>
              </div>
              <div>
                <div className="d-flex flex-row justify-content-center align-items-center gap-3 mt-3">
                  <div className="d-flex flex-row align-items-center">
                    <button className="btn btn-outline-secondary" type="button" onClick={handleGetDetails}>
                      Get Details
                    </button>
                  </div>
                  <div className="d-flex flex-row align-items-center">
                    <button className="btn btn-outline-secondary" type="button" onClick={handleReset}>
                      Reset
                    </button>
                  </div>
                  <div className="d-flex flex-row align-items-center">
                    <button className="btn btn-outline-secondary" type="button">
                      Download Excel
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* TABLE SECTION */}
        <div className="row justify-content-center">
          <div className="col-md-12">
            <div className="bg-white p-4 rounded-3 shadow-sm border">
              <div className="d-flex flex-wrap justify-content-between align-items-center mb-3">
                <div className="d-flex align-items-center">
                  <span className="fw-semibold me-3">Export to pdf</span>
                  <a
                    href="#"
                    download={"certificate_issued_report.pdf"}
                    title="Download report"
                    className="d-flex align-items-center text-decoration-none"
                  >
                    <FaFilePdf size="1.8em" className="text-danger" />
                  </a>
                </div>
              </div>

              <div className="table-responsive">
                <table className="table table-hover align-middle text-center" id="tab_PUC_cert">
                  <thead className="table-light align-middle">
                    <tr>
                      <th>S. No.</th>
                      <th>Reciept No.</th>
                      <th>Purpose of Application</th>
                      <th>Transaction Date</th>
                      <th>Center Name</th>
                      <th>PUC Machine Type</th>
                      <th>Certificate Count</th>
                      <th>Amount</th>
                      <th>Penalty</th>
                      <th>User Charges</th>
                      <th>Total</th>
                    </tr>
                  </thead>

                  <tbody>
                    {currentRows.length > 0 ? (
                      currentRows.map((row, index) => (
                        <tr key={index}>
                          <td className="text-start">{row.SNo}</td>
                          <td>{row.RecieptNo}</td>
                          <td>{row.PurposeOfApplication}</td>
                          <td>{row.TransactionDate}</td>
                          <td>{row.CenterName}</td>
                          <td>{row.PucMachineType}</td>
                          <td>{row.CertificateCount}</td>
                          <td>{row.Amount}</td>
                          <td>{row.Penalty}</td>
                          <td>{row.UserCharges}</td>
                          <td>{row.Total}</td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        {/* Updated colSpan to 11 to match the actual number of header columns */}
                        <td colSpan={11} className="text-center text-muted py-4">
                          No history details found for the selected date range.
                        </td>
                      </tr>
                    )}
                    
                    {/* Summary Row */}
                    {currentRows.length > 0 && (
                        <tr>
                        <td><strong>Total</strong></td>
                        <td></td>
                        <td></td>
                        <td></td>
                        <td></td>
                        <td></td>
                        <td><strong>{columnTotals.CertificateCount}</strong></td>
                        <td><strong>{columnTotals.Amount}</strong></td>
                        <td><strong>{columnTotals.Penalty}</strong></td>
                        <td><strong>{columnTotals.UserCharges}</strong></td>
                        <td><strong>{columnTotals.Total}</strong></td>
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

export default DailyAccountStatementReport;