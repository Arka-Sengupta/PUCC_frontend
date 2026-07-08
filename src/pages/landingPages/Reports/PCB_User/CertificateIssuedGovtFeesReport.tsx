import React, { useState, useEffect } from "react";
import Pagination from "../../../../components/common/Pagination";
import "../../../../assets/styles/Pagination.css";
import "../../../../assets/styles/dashboardmenu.css";
import { FaDownload } from "react-icons/fa";
import { getReportData } from "../../../../services/menu/Reports/CertificateIssuedGovtFeesReportService";

const CertificateIssuedGovtFeesReport = () => {
  const [data, setData] = useState<any[]>([]);
  const [filteredData, setFilteredData] = useState<any[]>([]);
  
  const [stateCode, setStateCode] = useState("");
  const [officeCode, setOfficeCode] = useState("");
  const [machineType, setMachineType] = useState("");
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
    setStateCode("");
    setOfficeCode("");
    setMachineType("");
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
            <strong>Certificate Issued Govt Fees Report</strong>
          </h4>
        </div>
        <div className="row justify-content-center">
          <div className="col-md-12">
            <div className="bg-white p-4 rounded-3 shadow-sm border mb-4">
                <div className="row mb-3">
                    <div className="col-md-4 mb-3">
                        <label className="fw-medium mb-2">State</label>
                        <select className="form-select" value={stateCode} onChange={(e) => setStateCode(e.target.value)}>
                            <option value="">Select State</option>
                            <option value="MH">Maharashtra</option>
                            <option value="DL">Delhi</option>
                        </select>
                    </div>
                    <div className="col-md-4 mb-3">
                        <label className="fw-medium mb-2">Office</label>
                        <select className="form-select" value={officeCode} onChange={(e) => setOfficeCode(e.target.value)}>
                            <option value="">Select Office</option>
                            <option value="MH01">Mumbai RTO</option>
                            <option value="MH12">Pune RTO</option>
                        </select>
                    </div>
                    <div className="col-md-4 mb-3">
                        <label className="fw-medium mb-2">Machine Type</label>
                        <select className="form-select" value={machineType} onChange={(e) => setMachineType(e.target.value)}>
                            <option value="">Select Machine Type</option>
                            <option value="Petrol">Petrol</option>
                            <option value="Diesel">Diesel</option>
                        </select>
                    </div>
                    <div className="col-md-4 mb-3">
                        <label className="fw-medium mb-2">From Date <span className="text-danger">*</span></label>
                        <input className="form-control" type="date" value={fromDate} onChange={(e) => setFromDate(e.target.value)} />
                    </div>
                    <div className="col-md-4 mb-3">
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
                        <th>PUCC Centre Code</th>
                        <th>PUCC Authorised Name</th>
                        <th>Mobile Number</th>
                        <th>PUC Center Complete Address</th>
                        <th>Certificate Issue 2W</th>
                        <th>Certificate Issue 2W Fees</th>
                        <th>Certificate Issue 3W</th>
                        <th>Certificate Issue 3W Fees</th>
                        <th>Certificate Issue 4W</th>
                        <th>Certificate Issue 4W Fees</th>
                        <th>Certificate Issue Medium</th>
                        <th>Certificate Issue Medium Fees</th>
                        <th>Certificate Issue Heavy</th>
                        <th>Certificate Issue Heavy Fees</th>
                      </tr>
                  </thead>
                  <tbody>
                    {currentRows.length > 0 ? (
                      currentRows.map((row, index) => (
                        <tr key={index}>
                          <td>{firstRowIndex + index + 1}</td>
                          <td>{row.officeName}</td>
                          <td><a href="#">{row.puccCentreCode}</a></td>
                          <td>{row.puccAuthorisedName}</td>
                          <td>{row.mobileNumber}</td>
                          <td>{row.pucCenterCompleteAddress}</td>
                          <td>{row.certIssue2W}</td>
                          <td>{row.certIssue2WFees}</td>
                          <td>{row.certIssue3W}</td>
                          <td>{row.certIssue3WFees}</td>
                          <td>{row.certIssue4W}</td>
                          <td>{row.certIssue4WFees}</td>
                          <td>{row.certIssueMedium}</td>
                          <td>{row.certIssueMediumFees}</td>
                          <td>{row.certIssueHeavy}</td>
                          <td>{row.certIssueHeavyFees}</td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan={16} className="text-center text-muted py-4">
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

export default CertificateIssuedGovtFeesReport;
