import { useState, useEffect } from "react";
import { FaFilePdf } from "react-icons/fa6";
import Pagination from "../../../../components/common/Pagination";
import "../../../../assets/styles/Pagination.css";
import "../../../../assets/styles/dashboardmenu.css";
import { getReportData } from "../../../../services/menu/Reports/PollutionCenterMonthlyReportPUCuserService";

const PollutionCenterSummaryReport = () => {
  const [currentPage, setCurrentPage] = useState(1);

  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("ALL");

  const [filteredData, setFilteredData] = useState<any[]>([]);
  const [Data, setData] = useState<any[]>([]);
  useEffect(() => {
    getReportData().then((data: any) => {
      setData(data);
      if (typeof setFilteredData !== "undefined") setFilteredData(data);
    });
  }, []);

  const [historyData, sethistoryData] = useState<any[]>([]);
  useEffect(() => {
    getReportData().then((data: any) => {
      sethistoryData(data);
      setFilteredData(data);
    });
  }, []);

  const rowsPerPage = 5;
  const lastRowIndex = currentPage * rowsPerPage;
  const firstRowIndex = lastRowIndex - rowsPerPage;
  
  const currentRows = filteredData.slice(firstRowIndex, lastRowIndex);
  const totalPage = Math.ceil(filteredData.length / rowsPerPage);

  const inputStyle = { width: "250px" };

  // handler: filter the     data (currently just checks if dates are   entered for   mock purposes)
  const handleGetDetails = () => {
    if (!fromDate || !toDate) {
        alert("Please select both 'From' and 'To' dates.");
        return;
    }

    setFilteredData(historyData);
    setCurrentPage(1);
  };

  const handleReset = () => {
    setFromDate("");
    setToDate("");
    setSelectedStatus("ALL");
    setFilteredData(historyData);
    setCurrentPage(1);
  };

  return (
    <div className="section-body" id="card_comp">
      
      <div className="container mt-4">
        <div className=" mb-4">
          <h4 id="issuePUCcol" className="mb-4">
            <strong>PUC Center Status Report</strong>
          </h4>
        </div>

        <div className="row justify-content-center">
          <div className="col-md-11">
            <div className="bg-white p-4 rounded-3 shadow-sm border mb-4">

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

                    <div className="d-flex flex-column align-items-start">
                        <label className="fw-medium mb-2">Status <span className="text-danger">*</span></label>
                        <select 
                            className="form-select" 
                            style={inputStyle}
                            value={selectedStatus}
                            onChange={(e) => setSelectedStatus(e.target.value)}
                        >
                            <option value="ALL">ALL</option>
                        </select>
                    </div>
                </div>

                <div className="d-flex flex-row justify-content-center align-items-center gap-3 mt-3">
                    <button className="btn btn-outline-secondary" type="button" onClick={handleGetDetails}>Get Details</button>
                    <button className="btn btn-outline-secondary" type="button" onClick={handleReset}>Reset</button>
                    <button className="btn btn-outline-secondary" type="button">Download Excel</button>
                </div>

            </div>
          </div>
        </div>

        <div className="row justify-content-center">
          <div className="col-md-12">
            <div className="bg-white p-4 rounded-3 shadow-sm border">

              <div className="d-flex flex-wrap justify-content-between align-items-center mb-3">
                <div className="d-flex align-items-center">
                    <span className="fw-semibold me-3">Export to pdf</span>
                    <a
                      href="#"
                      download={"puc_center_status_report.pdf"}
                      title="Download report"
                      className="d-flex align-items-center text-decoration-none"
                    >
                      <FaFilePdf size="1.8em" className="text-danger" />
                    </a>
                </div>
              </div>

              {/* table */}
              <div className="table-responsive">
                <table className="table table-hover align-middle text-center" id="tab_PUC_cert">
                  <thead className="table-light align-middle">
                    <tr>
                      <th>S. No.</th>
                      <th>Office Name</th>
                      <th>Pucc Centre Code</th>
                      <th>Pucc Centre Name</th>
                      <th>Pucc Centre Address</th>
                      <th>Total Certificate issued</th>
                    </tr>
                  </thead>

                  <tbody>
                    {currentRows.length > 0 ? (
                      currentRows.map((row, index) => (
                        <tr key={index}>
                          <td>{row.sNo}</td>
                          <td className="text-start">{row.officeName}</td>
                          <td>{row.puccCentreCode}</td>
                          <td>{row.puccCentreName}</td>
                          <td>{row.puccCentreAddress}</td>
                          <td>{row.totalCertIssued}</td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan={6} className="text-center text-muted py-4">
                          No history details found for the selected filters.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>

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

export default PollutionCenterSummaryReport;