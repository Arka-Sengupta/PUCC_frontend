import { useState, useEffect } from "react";
import { FaFilePdf } from "react-icons/fa6";
import Pagination from "../../../../components/common/Pagination";
import "../../../../assets/styles/Pagination.css";
import "../../../../assets/styles/dashboardmenu.css";
import SiteVerificationReportSiteVerifierService from "../../../../services/menu/Reports/SiteVerificationReportSiteVerifierService";

const historyData = [
  {
    SNo: "1",
    PUCApplicationID: "WB031234",
    PUCCCenterName: "AAKS",
    StationAddress: "ABC DEF",
    ApplicationDate: "2024-09-23T10:40:03.000",
    ApplicationPurpose: "New Registration",
    whetheroldPucCenter:"No",
    OldPUCCenterCode: ""
  },
  {
    SNo: "2",
    PUCApplicationID: "WB031244",
    PUCCCenterName: "ASDF",
    StationAddress: "ABC DEF",
    ApplicationDate: "2024-04-23T10:40:03.000",
    ApplicationPurpose: "New Registration",
    whetheroldPucCenter:"No",
    OldPUCCenterCode: ""
  },
  {
    SNo: "3",
    PUCApplicationID: "WB031237",
    PUCCCenterName: "LKJH",
    StationAddress: "ABC DEF",
    ApplicationDate: "2023-09-23T10:40:03.000",
    ApplicationPurpose: "New Registration",
    whetheroldPucCenter:"No",
    OldPUCCenterCode: ""
  },
  {
    SNo: "4",
    PUCApplicationID: "WB030234",
    PUCCCenterName: "PUI",
    StationAddress: "ABC FEF",
    ApplicationDate: "2024-09-13T10:40:03.000",
    ApplicationPurpose: "New Registration",
    whetheroldPucCenter:"No",
    OldPUCCenterCode: ""
  },
  {
    SNo: "5",
    PUCApplicationID: "WB031234",
    PUCCCenterName: "LKJH",
    StationAddress: "JHG DEF",
    ApplicationDate: "2022-09-23T10:40:03.000",
    ApplicationPurpose: "New Registration",
    whetheroldPucCenter:"No",
    OldPUCCenterCode: ""
  }
];

const SiteVerificationReportSiteVerifier = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [fromdate, setfromdate] = useState("");
  const [todate, settodate] = useState("");
  
  // NEW STATE: Holds the currently displayed data
  const [filteredData, setFilteredData] = useState(historyData);

  const rowsPerPage = 5;
  const lastRowIndex = currentPage * rowsPerPage;
  const firstRowIndex = lastRowIndex - rowsPerPage;
  
  // Update rendering to use filteredData instead of historyData
  const currentRows = filteredData.slice(firstRowIndex, lastRowIndex);
  const totalPage = Math.ceil(filteredData.length / rowsPerPage);

  const handleDetails = () =>{
    SiteVerificationReportSiteVerifierService(filteredData)
  }

  return (
    <div className="section-body" id="card_comp">
      {/* HEADER & SEARCH CARD */}
      <div className="container mt-4">
        <div className="mb-4">
          <h4 id="issuePUCcol" className="mb-4">
            <strong>Site Verification Report</strong>
          </h4>
        </div>

        <div className="row justify-content-center">
          <div className="col-md-12">
            <div className="bg-white p-4 rounded-3 shadow-sm border mb-4">
                <div className="mb-4 d-flex flex-row align-items-centre">
                    <div className="mb-0 me-4 d-flex flex-column">
                        <p style={{fontSize:"small"}}>Document Verification Status:</p>
                        <div className="d-flex flex-row gap-3 align-item-center">
                            <div>
                                <select name="docverificationstatus" className="form-select">
                                    <option value="">Select Document Verification Status</option>
                                    <option value="pending">Pending</option>
                                    <option value="approved">Approved</option>
                                    <option value="rejected">Rejected</option>
                                </select>
                            </div>
                        </div>
                    </div>
                    <div className="mb-0 me-4 d-flex flex-column" style={{width:"27%"}}>
                        <p style={{fontSize:"small"}}>Document Upload Status:</p>
                        <div className="d-flex flex-row gap-3 align-item-center">
                            <div>
                                <select name="docverificationstatus" className="form-select">
                                    <option value="">Select Document Upload Status</option>
                                    <option value="pending">Pending</option>
                                    <option value="approved">Approved</option>
                                    <option value="rejected">Rejected</option>
                                </select>
                            </div>
                        </div>
                    </div>
                    <div className="mb-0 me-4 d-flex flex-column">
                        <p style={{fontSize:"small"}}>Date Selection:</p>
                        <div className="d-flex flex-row gap-3 align-item-center">
                            <div>
                                <label className="fw-semibold" htmlFor="fromdate">From Date</label>
                                <input type="date" className="me-1 form-control" id="fromdate"/>
                            </div>
                            <div>
                                <label className="fw-semibold" htmlFor="todate">To Date</label>
                                <input type="date" className="me-1 form-control" id="todate"/>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="text-center justify-content-center">
                    <button 
                    className="btn btn-outline-secondary"
                    onClick={handleDetails}
                    >
                        Get Details
                    </button>
                </div>
            </div>
          </div>
        </div>

        {/* TABLE SECTION */}
        <div className="row justify-content-center">
          <div className="col-md-12">
            <div className="bg-white p-4 rounded-3 shadow-sm border">
              
              {/*Export */}
              <div className="d-flex flex-row justify-content-between align-items-center mb-3">
                <div className="d-flex align-items-center">
                    <div className="d-flex flex-row align-items-center">
                    <button className="btn btn-outline-secondary" type="button">Download Excel</button>
                    </div>  
                </div>
                <div className=" d-flex flex-row gap-2 justify-content-start">
                  <span className="fw-semibold">Export to PDF</span>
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


              {/* Table */}
              <div className="table-responsive">
                <table className="table table-hover align-middle text-center" id="tab_PUC_cert">
                  <thead className="table-light align-middle">
                    <tr>
                      <th>S. No.</th>
                      <th>PUC Application ID</th>
                      <th>PUC Center Name</th>
                      <th>Station Address</th>
                      <th>Application Date</th>
                      <th>Application Purpose</th>
                      <th>Whether old PUC Center?</th>
                      <th>Old PUC Center Code</th>
                      </tr>
                  </thead>

                  <tbody>
                    {currentRows.length > 0 ? (
                      currentRows.map((row, index) => (
                        <tr key={index}>
                          <td className="text-start">{row.SNo}</td>
                          <td>{row.PUCApplicationID}</td>
                          <td>{row.PUCCCenterName}</td>
                          <td>{row.StationAddress}</td>
                          <td>{row.ApplicationDate}</td>
                          <td>{row.ApplicationPurpose}</td>
                          <td>{row.whetheroldPucCenter}</td>
                          <td>{row.OldPUCCenterCode}</td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan={17} className="text-center text-muted py-4">
                          No history details found for the selected date range.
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

export default SiteVerificationReportSiteVerifier;