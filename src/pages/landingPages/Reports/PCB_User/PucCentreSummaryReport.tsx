import React, { useState, useEffect } from "react";
import Pagination from "../../../../components/common/Pagination";
import "../../../../assets/styles/Pagination.css";
import "../../../../assets/styles/dashboardmenu.css";
import { FaDownload } from "react-icons/fa";
import { getReportData } from "../../../../services/menu/Reports/PucCentreSummaryReportService";

const PucCentreSummaryReport = () => {
  const [data, setData] = useState<any[]>([]);
  const [filteredData, setFilteredData] = useState<any[]>([]);
  
  const [officeCode, setOfficeCode] = useState("");
  const [applicationType, setApplicationType] = useState("");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");

  const [currentPage, setCurrentPage] = useState(1);
  const rowsPerPage = 10;
  const lastRowIndex = currentPage * rowsPerPage;
  const firstRowIndex = lastRowIndex - rowsPerPage;
  
  const currentRows = filteredData.slice(firstRowIndex, lastRowIndex);
  const totalPage = Math.ceil(filteredData.length / rowsPerPage);

  const handleGetDetails = async () => {
    const response = await getReportData();
    setData(response);
    setFilteredData(response);
  };

  useEffect(() => {
    handleGetDetails();
  }, []);

  const handleReset = () => {
    setOfficeCode("");
    setApplicationType("");
    setFromDate("");
    setToDate("");
    setFilteredData(data);
    setCurrentPage(1);
  };

  return (
    <div className="section-body" id="card_comp">
      <div className="container mt-4">
        <div className="mb-4">
          <h4 id="issuePUCcol" className="mb-4">
            <strong>PUC Centre Summary Report</strong>
          </h4>
        </div>
        <div className="row justify-content-center">
          <div className="col-md-12">
            <div className="bg-white p-4 rounded-3 shadow-sm border mb-4">
                <div className="row mb-3">
                    <div className="col-md-6 mb-3">
                        <label className="fw-medium mb-2">Office</label>
                        <select className="form-select" value={officeCode} onChange={(e) => setOfficeCode(e.target.value)}>
                            <option value="">Select Office</option>
                            <option value="MH01">Mumbai RTO</option>
                            <option value="MH12">Pune RTO</option>
                        </select>
                    </div>
                    <div className="col-md-6 mb-3">
                        <label className="fw-medium mb-2">Application Type</label>
                        <select className="form-select" value={applicationType} onChange={(e) => setApplicationType(e.target.value)}>
                            <option value="">Select Application Type</option>
                            <option value="New">New</option>
                            <option value="Renewal">Renewal</option>
                        </select>
                    </div>
                    <div className="col-md-6 mb-3">
                        <label className="fw-medium mb-2">From Date <span className="text-danger">*</span></label>
                        <input className="form-control" type="date" value={fromDate} onChange={(e) => setFromDate(e.target.value)} />
                    </div>
                    <div className="col-md-6 mb-3">
                        <label className="fw-medium mb-2">To Date <span className="text-danger">*</span></label>
                        <input className="form-control" type="date" value={toDate} onChange={(e) => setToDate(e.target.value)} />
                    </div>
                </div>

                <div className="d-flex flex-row justify-content-center align-items-center gap-3 mt-3">
                    <button className="btn btn-outline-secondary" type="button" onClick={handleGetDetails}>Show</button>
                    <button className="btn btn-outline-secondary" type="button"><FaDownload size={"0.78em"}/>&nbsp;Download</button>
                    <button className="btn btn-outline-secondary" type="button" onClick={handleReset}>Reset</button>
                </div>
            </div>
          </div>
        </div>

        {/* TABLE SECTION */}
        <div className="row justify-content-center">
          <div className="col-md-12">
            <div className="bg-white p-4 rounded-3 shadow-sm border">
              <div className="table table-responsive">
                <table className="table table-hover table-bordered align-middle text-center">
                  <thead className="table-light align-middle">
                      <tr>
                        <th>S. No.</th>
                        <th>Office Name</th>
                        <th>Application Purpose</th>
                        <th>Total Application Received</th>
                        <th>Site Verification Stage (Approved)</th>
                        <th>Site Verification Stage (Pending)</th>
                        <th>PCB Verification Stage (Approved)</th>
                        <th>PCB Verification Stage (Pending)</th>
                        <th>PUC Center Approval Stage (Approved)</th>
                        <th>PUC Center Approval Stage (Pending)</th>
                        <th>Total Pending</th>
                        <th>Rejected, Cancelled and Others</th>
                      </tr>
                  </thead>
                  <tbody>
                    {currentRows.length > 0 ? (
                      currentRows.map((row, index) => (
                        <tr key={index}>
                          <td>{firstRowIndex + index + 1}</td>
                          <td>{row.officeName}</td>
                          <td>{row.applicationPurpose}</td>
                          <td><a href="#">{row.totalAppReceived}</a></td>
                          <td><a href="#">{row.siteVerifyApprove}</a></td>
                          <td><a href="#">{row.siteVerifyPending}</a></td>
                          <td><a href="#">{row.pcbVerifyApprove}</a></td>
                          <td><a href="#">{row.pcbVerifyPending}</a></td>
                          <td><a href="#">{row.pucApprove}</a></td>
                          <td><a href="#">{row.pucPending}</a></td>
                          <td><a href="#">{row.totalPending}</a></td>
                          <td><a href="#">{row.rejectedCancelled}</a></td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan={12} className="text-center text-muted py-4">
                          No records.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>

              {totalPage > 0 && (
                <div className="d-flex justify-content-center mt-3">
                    <Pagination currentPage={currentPage} setCurrentPage={setCurrentPage} totalPage={totalPage} />
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PucCentreSummaryReport;
