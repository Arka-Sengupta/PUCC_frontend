import { useState, useEffect } from "react";
import { FaFilePdf } from "react-icons/fa6";
import Pagination from "../../../../components/common/Pagination";
import "../../../../assets/styles/Pagination.css";
// import { getReportData } from "../../../../services/menu/Reports/IssuedPUCCCertificates";
import "../../../../assets/styles/dashboardmenu.css";
import { getReportData } from "../../../../services/menu/Reports/RegisteredPUCCUsersAdminService";



const RegisterPUCCUserAdmin = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [fromdate, setfromdate] = useState("");
  const [todate, settodate] = useState("");
  
  // NEW STATE: Holds the currently displayed data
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
      if (typeof setFilteredData !== "undefined") setFilteredData(data);
    });
  }, []);


  const rowsPerPage = 5;
  const lastRowIndex = currentPage * rowsPerPage;
  const firstRowIndex = lastRowIndex - rowsPerPage;
  
  // Update rendering to use filteredData instead of historyData
  const currentRows = filteredData.slice(firstRowIndex, lastRowIndex);
  const totalPage = Math.ceil(filteredData.length / rowsPerPage);

  const labelStyle = { width: "180px", textAlign: "left" };
  const inputStyle = { width: "350px" };

 // HELPER: Convert "DD-MM-YYYY HH:MM:SS" string to a numeric timestamp
  const parseTableDate = (dateString: string) => {
    const [datePart] = dateString.split(' ');
    const [day, month, year] = datePart.split('-');
    return new Date(`${year}-${month}-${day}`).getTime();
  };

  // HANDLER: Filter the data based on selected dates
  const handleGetDetails = () => {
    if (!fromdate || !todate) {
        alert("Please select both 'From' and 'To' dates.");
        return;
    }

    // Convert input strings (YYYY-MM-DD) to timestamps
    const fromTime = new Date(fromdate).getTime();
    // Add 86399999ms (almost a full day) to include the entire 'To' date
    const toTime = new Date(todate).getTime() + 86399999; 

    const newFilteredData = historyData.filter((item: any) => {
        const itemTime = parseTableDate(item.AccountCreatedOn);
        return itemTime >= fromTime && itemTime <= toTime;
    });

    setFilteredData(newFilteredData);
    setCurrentPage(1); // Reset pagination to the first page
  };

  // HANDLER: Reset the filters
  const handleReset = () => {
    setfromdate("");
    settodate("");
    setFilteredData(historyData);
    setCurrentPage(1);
  };

  return (
    <div className="section-body" id="card_comp">
      {/* HEADER & SEARCH CARD */}
      <div className="container mt-4">
        <div className="mb-4">
          <h4 id="issuePUCcol" className="mb-4">
            <strong>Registered PUCC Users</strong>
          </h4>
        </div>

        

        {/* TABLE SECTION */}
        <div className="row justify-content-center">
          <div className="col-md-12">
            <div className="bg-white p-4 rounded-3 shadow-sm border">
              
              {/*PDF Export */}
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
                      <th>PUCC Center Name</th>
                      <th>Owner Name</th>
                      <th>Latitude</th>
                      <th>Longitude</th>
                      <th>Mobile Number</th>
                      <th>Email ID</th>
                      <th>Center Valid From</th>
                      <th>Center Valid Upto</th>
                      <th>Machine Type</th>
                      <th>RTO</th>
                      <th>PUC Center Address</th>
                      <th>PUC Center Approval Status</th>
                      <th>PUC Center Current Status</th>
                      <th>Account Created On</th>
                      <th>Manufacturer Name</th>
                      <th>Model</th>
                      <th>Serial No.</th>
                      <th>AMC Valid From Date</th>
                      <th>AMC Valid Upto Date</th>
                      <th>Callibration Valid From Date</th>
                      <th>Callibration Valid To Date</th>
                      </tr>
                  </thead>

                  <tbody>
                    {currentRows.length > 0 ? (
                      currentRows.map((row, index) => (
                        <tr key={index}>
                          <td className="text-start">{row.SNo}</td>
                          <td>{row.AuthPuccCenterCode}</td>
                          <td>{row.PUCCCenterName}</td>
                          <td>{row.OwnerName}</td>
                          <td>{row.Latitude}</td>
                          <td>{row.Longitude}</td> 
                          <td>{row.MobileNo}</td>
                          <td>{row.EmailID}</td>
                          <td>{row.CenterValidFrom}</td>
                          <td>{row.CenterValidUpto}</td> 
                          <td>{row.MachineType}</td>
                          <td>{row.RTO}</td>
                          <td>{row.PUCCenterAddress}</td>
                          <td>{row.PUCCenterApprovalStatus}</td>
                          <td>{row.PucCenterCurrentStatus}</td>
                          <td>{row.AccountCreatedOn}</td>
                          <td>{row.ManufacturerName}</td>
                          <td>{row.Model}</td>
                          <td>{row.SerialNo}</td>
                          <td>{row.AMCValidFromDate}</td>
                          <td>{row.AMCValidUptoDate}</td>
                          <td>{row.CallibrationValidFromDate}</td>
                          <td>{row.CallibrationValidUptoDate}</td>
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

export default RegisterPUCCUserAdmin;