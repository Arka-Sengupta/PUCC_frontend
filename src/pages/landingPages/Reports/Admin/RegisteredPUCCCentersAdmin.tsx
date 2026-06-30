import { useState, useEffect } from "react";
import { FaFilePdf } from "react-icons/fa6";
import Pagination from "../../../../components/common/Pagination";
import "../../../../assets/styles/Pagination.css";
// import IssuedPUCCCertificatesservice from "../../../../services/menu/Reports/IssuedPUCCCertificates";
import "../../../../assets/styles/dashboardmenu.css";
import RegisteredPUCCCentersAdminService from "../../../../services/menu/Reports/RegisteredPUCCCentersAdminService";

const historyData = [
  {
    SNo: "1",
    AuthPuccCenterCode: "WB031234",
    PUCCCenterName: "AAKS",
    MachineType: "Opacity Meter",
    RTO: "WB31-CONTAI RTO",
    PUCCenterAddress: "Contai",
    PUCCenterApprovalStatus: "Active",
    PUCCenterType: "Stand Alone",
    PucCenterStatus: "Cancelled",
    AccountCreatedOn: "2024-09-23T10:40:03.000",
  },
  {
    SNo: "2",
    AuthPuccCenterCode: "WB021567",
    PUCCCenterName: "Green Check",
    MachineType: "Gas Analyzer",
    RTO: "WB02-KOLKATA RTO",
    PUCCenterAddress: "Kolkata",
    PUCCenterApprovalStatus: "Active",
    PUCCenterType: "Integrated",
    PucCenterStatus: "Approved",
    AccountCreatedOn: "2024-08-15T09:15:22.000",
  },
  {
    SNo: "3",
    AuthPuccCenterCode: "WB191876",
    PUCCCenterName: "Eco Emission",
    MachineType: "Opacity Meter",
    RTO: "WB19-DARJEELING RTO",
    PUCCenterAddress: "Darjeeling",
    PUCCenterApprovalStatus: "Inactive",
    PUCCenterType: "Stand Alone",
    PucCenterStatus: "Pending",
    AccountCreatedOn: "2024-07-10T14:30:45.000",
  },
  {
    SNo: "4",
    AuthPuccCenterCode: "WB061145",
    PUCCCenterName: "Auto Care",
    MachineType: "Gas Analyzer",
    RTO: "WB06-HOWRAH RTO",
    PUCCenterAddress: "Howrah",
    PUCCenterApprovalStatus: "Active",
    PUCCenterType: "Integrated",
    PucCenterStatus: "Approved",
    AccountCreatedOn: "2024-06-05T11:05:19.000",
  },
  {
    SNo: "5",
    AuthPuccCenterCode: "WB251982",
    PUCCCenterName: "Drive Safe",
    MachineType: "Opacity Meter",
    RTO: "WB25-ASANSOL RTO",
    PUCCenterAddress: "Asansol",
    PUCCenterApprovalStatus: "Suspended",
    PUCCenterType: "Stand Alone",
    PucCenterStatus: "Rejected",
    AccountCreatedOn: "2024-05-18T16:20:50.000",
  },
  {
    SNo: "6",
    AuthPuccCenterCode: "WB111356",
    PUCCCenterName: "Emission Point",
    MachineType: "Gas Analyzer",
    RTO: "WB11-BARASAT RTO",
    PUCCenterAddress: "Barasat",
    PUCCenterApprovalStatus: "Active",
    PUCCenterType: "Integrated",
    PucCenterStatus: "Approved",
    AccountCreatedOn: "2024-04-12T08:55:10.000",
  },
  {
    SNo: "7",
    AuthPuccCenterCode: "WB451278",
    PUCCCenterName: "Pollution Check Hub",
    MachineType: "Opacity Meter",
    RTO: "WB45-SILIGURI RTO",
    PUCCenterAddress: "Siliguri",
    PUCCenterApprovalStatus: "Inactive",
    PUCCenterType: "Stand Alone",
    PucCenterStatus: "Cancelled",
    AccountCreatedOn: "2024-03-27T12:40:35.000",
  },
  {
    SNo: "8",
    AuthPuccCenterCode: "WB091764",
    PUCCCenterName: "Eco Test",
    MachineType: "Gas Analyzer",
    RTO: "WB09-BARRACKPORE RTO",
    PUCCenterAddress: "Barrackpore",
    PUCCenterApprovalStatus: "Active",
    PUCCenterType: "Integrated",
    PucCenterStatus: "Pending",
    AccountCreatedOn: "2024-02-20T15:18:42.000",
  },
  {
    SNo: "9",
    AuthPuccCenterCode: "WB381623",
    PUCCCenterName: "Clean Air Centre",
    MachineType: "Opacity Meter",
    RTO: "WB38-KALYANI RTO",
    PUCCenterAddress: "Kalyani",
    PUCCenterApprovalStatus: "Suspended",
    PUCCenterType: "Stand Alone",
    PucCenterStatus: "Rejected",
    AccountCreatedOn: "2024-01-11T10:10:55.000",
  },
  {
    SNo: "10",
    AuthPuccCenterCode: "WB171908",
    PUCCCenterName: "Vehicle Care",
    MachineType: "Gas Analyzer",
    RTO: "WB17-BURDWAN RTO",
    PUCCenterAddress: "Burdwan",
    PUCCenterApprovalStatus: "Active",
    PUCCenterType: "Integrated",
    PucCenterStatus: "Approved",
    AccountCreatedOn: "2023-12-30T13:45:28.000",
  },
];

const RegisteredPUCCCentersAdmin = () => {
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
    RegisteredPUCCCentersAdminService(filteredData)
  }

  return (
    <div className="section-body" id="card_comp">
      {/* HEADER & SEARCH CARD */}
      <div className="container mt-4">
        <div className="mb-4">
          <h4 id="issuePUCcol" className="mb-4">
            <strong>Registered PUCC Centers</strong>
          </h4>
        </div>

        <div className="row justify-content-center">
          <div className="col-md-12">
            <div className="bg-white p-4 rounded-3 shadow-sm border mb-4">
                <div className="mb-4 d-flex flex-row align-items-centre">
                    <div className="mb-0 me-4 d-flex flex-column">
                        <p style={{fontSize:"small"}}>PUCC Center Status:</p>
                        <div className="d-flex flex-row gap-3 align-item-center">
                            <div>
                                <input type="radio" className="me-1 form-check-input" id="active-radio" name="centerstatus"/>
                                <label className="fw-semibold" htmlFor="active-radio">Active</label>
                            </div>
                            <div>
                                <input type="radio" className="me-1 form-check-input" id="inactive-radio" name="centerstatus" />
                                <label className="fw-semibold"htmlFor="inactive-radio">Inactive</label>
                            </div>
                        </div>
                    </div>
                    <div className="mb-0 me-4 d-flex flex-column">
                        <p style={{fontSize:"small"}}>AMC/Callibration Status:</p>
                        <div className="d-flex flex-row gap-3 align-item-center">
                            <div>
                                <input type="checkbox" className="me-1 form-check-input" id="AMC" name="machineamcstatus"/>
                                <label className="fw-semibold" htmlFor="active-radio">AMC Expired?</label>
                            </div>
                            <div>
                                <input type="checkbox" className="me-1 form-check-input" id="callib" name="machinecallibstatus" />
                                <label className="fw-semibold"htmlFor="inactive-radio">Machine Callibration Expired?</label>
                            </div>
                        </div>
                    </div>
                    <div className="mb-0 me-4 d-flex flex-column" style={{width:"27%"}}>
                        <p style={{fontSize:"small"}}>Machine Type:</p>
                        <div className="d-flex flex-row gap-3 align-item-center">
                            <div>
                                <select name="selectmachinetype" className="form-select">
                                    <option value="">Select Machine Type</option>
                                    <option value="">Opacity Meter (Diesel)</option>
                                    <option value="">Multi Gas Analyser (Petrol/CNG/LPG)</option>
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
                      <th>Authorised PUCC Center Code</th>
                      <th>PUC Center Name</th>
                      <th>RTO</th>
                      <th>PUC Center Address</th>
                      <th>PUC Center Type</th>
                      <th>PUC Machine Type</th>
                      <th>PUC Center Approval Type</th>
                      <th>PUC Center Status</th>
                      <th>Account Created On</th>
                      </tr>
                  </thead>

                  <tbody>
                    {currentRows.length > 0 ? (
                      currentRows.map((row, index) => (
                        <tr key={index}>
                          <td className="text-start">{row.SNo}</td>
                          <td>{row.AuthPuccCenterCode}</td>
                          <td>{row.PUCCCenterName}</td>
                          <td>{row.RTO}</td>
                          <td>{row.PUCCenterAddress}</td>
                          <td>{row.PUCCenterType}</td>
                          <td>{row.MachineType}</td>
                          <td>{row.PUCCenterApprovalStatus}</td>
                          <td>{row.PucCenterStatus}</td>
                          <td>{row.AccountCreatedOn}</td>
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

export default RegisteredPUCCCentersAdmin;