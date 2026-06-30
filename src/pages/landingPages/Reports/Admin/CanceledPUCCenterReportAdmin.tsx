import { useState, useEffect } from "react";
import { FaFilePdf } from "react-icons/fa6";
import Pagination from "../../../../components/common/Pagination";
import "../../../../assets/styles/Pagination.css";
import "../../../../assets/styles/dashboardmenu.css";

interface cancelRTODataType{
    sNo:string;
    applicationID:string;
    pucCenterName:string;
    pucCenterCode:string;
    cancellationProcessedOn:string;
    OrderDateOfCancellation:string;
    remarks:string;
    status:string;
};

const historyData = [
    {
        sNo: "1",
        applicationID:"AB1234",
        officeName: "Contai",
        pucCenterName: "Contai Auto Care",
        pucCenterCode: "WB-CON-001",
        cancellationProcessedOn: "15-01-2026",
        OrderDateOfCancellation: "17-01-2026",
        remarks: "Non-compliance with equipment calibration",
        status: "Suspended"
    },
    {
        sNo: "2",
        applicationID:"AB5678",
        officeName: "Barasat",
        pucCenterName: "Barasat Auto Care",
        pucCenterCode: "WB-CON-002",
        cancellationProcessedOn: "15-02-2026",
        OrderDateOfCancellation: "17-02-2026",
        remarks: "Non-compliance with equipment calibration",
        status: "Suspended"
    },
    {
        sNo: "3",
        applicationID:"AB7890",
        officeName: "Barrackpore",
        pucCenterName: "Barrackpore Auto Care",
        pucCenterCode: "WB-CON-003",
        cancellationProcessedOn: "15-03-2026",
        OrderDateOfCancellation: "17-03-2026",
        remarks: "Non-compliance with equipment calibration",
        status: "Suspended"
    }
];

const CanceledPucCenterReport = () => {
  const [currentPage, setCurrentPage] = useState(1);
  
  // NEW STATES: For RTO Select and Dates
  const [selectedRto, setSelectedRto] = useState("");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");

  const [filteredData, setFilteredData] = useState(historyData);
  const [selectedRow,setSelectedRow] = useState<cancelRTODataType|null>(null);

  const rowsPerPage = 5;
  const lastRowIndex = currentPage * rowsPerPage;
  const firstRowIndex = lastRowIndex - rowsPerPage;
  
  const currentRows = filteredData.slice(firstRowIndex, lastRowIndex);
  const totalPage = Math.ceil(filteredData.length / rowsPerPage);

  const inputStyle = { width: "250px" };

  const closeModal = () =>{
    setSelectedRow(null)
  }

  // HANDLER: Filter the data
  const handleGetDetails = () => {
    if (!fromDate || !toDate) {
        alert("Please select both 'From' and 'To' dates.");
        return;
    }

    // Replace this with your actual filtering logic later
    setFilteredData(historyData);
    setCurrentPage(1);
  };

  // HANDLER: Reset the filters
  const handleReset = () => {
    setSelectedRto("CONTAI RTO");
    setFromDate("");
    setToDate("");
    setFilteredData(historyData);
    setCurrentPage(1);
  };

  return (
    <div className="section-body" id="card_comp">
      {/* HEADER & SEARCH CARD */}
      <div className="container mt-4">
        <div className=" mb-4">
          <h4 id="issuePUCcol" className="mb-4">
            <strong>Cancelled PUC Center Report</strong>
          </h4>
        </div>

        <div className="row justify-content-center">
          <div className="col-md-11">
            <div className="bg-white p-4 rounded-3 shadow-sm border mb-4">
                
                <div className="d-flex flex-row w-100 mb-4">
                    <div className="d-flex flex-column w-100">
                        <label className="fw-medium mb-2">RTO Office <span className="text-danger">*</span></label>
                        <select 
                            className="form-select w-100" 
                            
                            value={selectedRto}
                            onChange={(e) => setSelectedRto(e.target.value)}
                        >
                            <option value="">Select RTO Office..</option>
                            <option value="CONTAI RTO">CONTAI RTO</option>
                        </select>
                    </div>
                </div>

                {/* ROW 2: 2 Date Inputs */}
                <div className="d-flex flex-row justify-content-center flex-wrap gap-4 mb-4">
                    <div className="d-flex flex-column align-items-start">
                        <label className="fw-medium mb-2">From Date <span className="text-danger">*</span></label>
                        <input
                            type="date"
                            className="form-control"
                            style={inputStyle}
                            value={fromDate}
                            onChange={(e) => setFromDate(e.target.value)}
                        />
                    </div>

                    <div className="d-flex flex-column align-items-start">
                        <label className="fw-medium mb-2">To Date <span className="text-danger">*</span></label>
                        <input
                            type="date"
                            className="form-control"
                            style={inputStyle}
                            value={toDate}
                            onChange={(e) => setToDate(e.target.value)}
                        />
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
                      download={"suspended_puc_center_report.pdf"}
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
                      <th>Application ID</th>
                      <th>Office Name</th>
                      <th>PUC Center Name</th>
                      <th>PUC Center code</th>
                      <th>Cancellation Processed On</th>
                      <th>Order Date of Cancellation</th>
                      <th>Remarks</th>
                      <th>Status</th>
                      <th>Order of Cancellation (Downloadable)</th>
                    </tr>
                  </thead>

                  <tbody>
                    {currentRows.length > 0 ? (
                      currentRows.map((row, index) => (
                        <tr key={index}>
                          <td>{row.sNo}</td>
                          <td>{row.applicationID}</td>
                          <td>{row.officeName}</td>
                          <td>{row.pucCenterName}</td>
                          <td>{row.pucCenterCode}</td>
                          <td>{row.cancellationProcessedOn}</td>
                          <td>{row.OrderDateOfCancellation}</td>
                          <td>{row.remarks}</td>
                          <td>{row.status}</td>
                          <td><button className="btn btn-sm btn-outline-secondary"onClick={()=>{setSelectedRow(row)}}>view document</button></td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan={7} className="text-center text-muted py-4">
                          No history details found for the selected filters.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
              {selectedRow &&(
                <div
                    className="overlay d-flex justify-content-center align-items-center"
                    style={{ position: "fixed", top: 0, left: 0, right: 0, bottom: 0, backgroundColor: "rgba(0, 0, 0, 0.6)", zIndex: 1050 }}
                    onClick={closeModal}
                >
                    <div
                        className="overlay-card card shadow-lg"
                        style={{ width: "95%", maxWidth: "1100px", maxHeight: "95vh", overflowY: "auto", borderRadius: "8px" }}
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="card-header  d-flex justify-content-end align-items-center">
                            <button
                                className="btn btn-sm btn-danger"
                                onClick={closeModal}
                            >close</button>
                        </div>
                        <div className="d-flex flex-row justify-content-center text-center" style={{height:"60vh"}}>
                            <h4>The order would be shown here!</h4>
                        </div>
                    </div>
                </div>
              )}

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

export default CanceledPucCenterReport;