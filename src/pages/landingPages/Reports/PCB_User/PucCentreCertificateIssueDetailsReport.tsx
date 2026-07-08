import React, { useState, useEffect } from "react";
import Pagination from "../../../../components/common/Pagination";
import "../../../../assets/styles/Pagination.css";
import "../../../../assets/styles/dashboardmenu.css";
import { FaDownload } from "react-icons/fa";
import { getReportData } from "../../../../services/menu/Reports/PucCentreCertificateIssueDetailsReportService";

const PucCentreCertificateIssueDetailsReport = () => {
  const [data, setData] = useState<any[]>([]);
  const [filteredData, setFilteredData] = useState<any[]>([]);
  
  const [stateCode, setStateCode] = useState("");
  const [officeCode, setOfficeCode] = useState("");
  const [pucCenterCode, setPucCenterCode] = useState("");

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
    setPucCenterCode("");
    setFilteredData(data);
    setCurrentPage(1);
  };

  return (
    <div className="section-body" id="card_comp">
      <div className="container mt-4">
        <div className="mb-4">
          <h4 id="issuePUCcol" className="mb-4">
            <strong>PUC Centre Certificate Issue Details</strong>
          </h4>
        </div>
        <div className="row justify-content-center">
          <div className="col-md-12">
            <div className="bg-white p-4 rounded-3 shadow-sm border mb-4">
                <div className="row mb-3 justify-content-center">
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
                        <label className="fw-medium mb-2">PUC User</label>
                        <select className="form-select" value={pucCenterCode} onChange={(e) => setPucCenterCode(e.target.value)}>
                            <option value="">Select Center</option>
                            <option value="MUM-01">ABC Center</option>
                            <option value="PUN-02">XYZ Center</option>
                        </select>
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
                        <th>State Code</th>
                        <th>Office Code</th>
                        <th>PUC Centre Code</th>
                        <th>PUC Centre Name</th>
                        <th>PUC Certificates Issued</th>
                        <th>PUC Certificates Fees</th>
                        <th>PUC Certificates Fees Total</th>
                        <th>Transaction ID</th>
                        <th>Application Date</th>
                        <th>Verified by</th>
                        <th>Verified on</th>
                      </tr>
                  </thead>
                  <tbody>
                    {currentRows.length > 0 ? (
                      currentRows.map((row, index) => (
                        <tr key={index}>
                          <td>{firstRowIndex + index + 1}</td>
                          <td>{row.stateCode}</td>
                          <td>{row.officeCode}</td>
                          <td>{row.puccCentreCode}</td>
                          <td>{row.puccAuthorisedName}</td>
                          <td>{row.certificateIssueCount}</td>
                          <td>{row.certificatFees}</td>
                          <td>{row.certificatFeesTotal}</td>
                          <td>{row.transactionId}</td>
                          <td>{row.applicationDt}</td>
                          <td>{row.rtoVerificationBy}</td>
                          <td>{row.rtoVerificationDt}</td>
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

export default PucCentreCertificateIssueDetailsReport;
