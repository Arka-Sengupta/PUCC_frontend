import { useState, useEffect } from "react";
import { FaFilePdf } from "react-icons/fa6";
import Pagination from "../../../../components/common/Pagination";
import "../../../../assets/styles/Pagination.css";
// import IssuedPUCCCertificatesservice from "../../../../services/menu/Reports/IssuedPUCCCertificates";
import "../../../../assets/styles/dashboardmenu.css";
import { FaDownload } from "react-icons/fa";

const Data = [
    {
        SNo:"1",
        ApplicationDate:"10-Mar-2020",
        ApplicationID:"1001",
        PucCenterCode:"ABC",
        From:"01-Jan-2026",
        To:"01-Jan-2027"
    },
    {
        SNo:"2",
        ApplicationDate:"10-Apr-2020",
        ApplicationID:"1002",
        PucCenterCode:"ABC",
        From:"02-Jan-2026",
        To:"02-Jan-2027"
    },
    {
        SNo:"3",
        ApplicationDate:"11-Apr-2024",
        ApplicationID:"1003",
        PucCenterCode:"ABC",
        From:"03-Jan-2026",
        To:"03-Jan-2027"
    },
    {
        SNo:"4",
        ApplicationDate:"10-Jan-2020",
        ApplicationID:"1004",
        PucCenterCode:"ABC",
        From:"04-Jan-2026",
        To:"04-Jan-2027"
    },
    {
        SNo:"5",
        ApplicationDate:"10-Jul-2020",
        ApplicationID:"1005",
        PucCenterCode:"ABC",
        From:"05-Jan-2026",
        To:"05-Jan-2027"
    },
    {
        SNo:"6",
        ApplicationDate:"10-Mar-2026",
        ApplicationID:"1006",
        PucCenterCode:"ABC",
        From:"06-Jan-2026",
        To:"06-Jan-2027"
    },
    {
        SNo:"7",
        ApplicationDate:"09-Feb-2020",
        ApplicationID:"1007",
        PucCenterCode:"ABC",
        From:"07-Jan-2026",
        To:"07-Jan-2027"
    },
    {
        SNo:"8",
        ApplicationDate:"15-May-2021",
        ApplicationID:"1008",
        PucCenterCode:"ABC",
        From:"08-Jan-2026",
        To:"08-Jan-2027"
    },
    {
        SNo:"9",
        ApplicationDate:"11-Aug-2020",
        ApplicationID:"1009",
        PucCenterCode:"ABC",
        From:"09-Jan-2026",
        To:"09-Jan-2027"
    },
];

const MachineAMCReportSiteVerifier = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [fromdate, setfromdate] = useState("");
  const [todate, settodate] = useState("");
  
  // NEW STATE: Holds the currently displayed data
  const [filteredData, setFilteredData] = useState(Data);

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

    // const newFilteredData = Data.filter((item) => {
    //     const itemTime = parseTableDate(item.TestDate);
    //     return itemTime >= fromTime && itemTime <= toTime;
    // });

    // setFilteredData(newFilteredData);
    // setCurrentPage(1); // Reset pagination to the first page
  };

  // HANDLER: Reset the filters
  const handleReset = () => {
    setfromdate("");
    settodate("");
    setFilteredData(Data);
    setCurrentPage(1);
  };

  const downloadData = () =>{
    
  }

  return (
    <div className="section-body" id="card_comp">
      {/* HEADER & SEARCH CARD */}
      <div className="container mt-4">
        <div className=" mb-4">
          <h4 id="issuePUCcol" className="mb-4">
            <strong>Machine AMC/Calibration Details Report</strong>
          </h4>
        </div>
        {/* <div className="row justify-content-center">
          <div className="col-md-10">
            <div className="bg-white p-4 rounded-3 shadow-sm border mb-4">
                <div>
                    <div className="d-flex flex-row justify-content-center align-items-center gap-3 mt-3">
                        
                        <div className="d-flex flex-row align-items-center">
                        <button className="btn btn-outline-secondary" type="button" onClick={handleGetDetails}>Get Details</button>
                        </div>

                        <div className="d-flex flex-row align-items-center">
                        <button className="btn btn-outline-secondary" type="button"><FaDownload size={"0.78em"}/>&nbsp;Download</button>
                        </div> 
                        
                        <div className="d-flex flex-row align-items-center">
                        <button className="btn btn-outline-secondary" type="button" onClick={handleReset}>Reset</button>
                        </div>   
                    </div>
                </div>
            </div>
          </div>
        </div> */}

        {/* TABLE SECTION */}
        <div className="row justify-content-center">
          <div className="col-md-12">
            <div className="bg-white p-4 rounded-3 shadow-sm border">
                <form className="d-flex flex-row" onSubmit={(e) => e.preventDefault()}>
                    {/* Calibration Option */}
                    <div className="d-flex flex-row align-items-center mb-3">
                        <label htmlFor="radioCalibration" className="fw-medium" style={{ width: "92px", textAlign: "left" }}>
                            CALIBRATION
                        </label>
                        <input
                            id="radioCalibration"
                            name="serviceType" 
                            type="radio"
                            className="form-check-input m-0"
                            // value="calibration"
                            // onChange={}
                        />
                    </div>

                    {/* AMC Option */}
                    <div className="d-flex flex-row align-items-center mb-3 mx-2">
                        <label htmlFor="radioAmc" className="fw-medium me-3 mb-0" style={{ width: "19px", textAlign: "left" }}>
                            AMC
                        </label>
                        <input
                            id="radioAmc"
                            name="serviceType" 
                            type="radio"
                            className="form-check-input m-0"
                            // value="amc"
                            // onChange={}
                        />
                    </div>
                    <div className="d-flex flex-row align-items-center mb-3 mx-2 gap-4">
                        <label htmlFor="radioAmc" className="fw-medium me-3 mb-0" style={{ width: "140px", textAlign: "left" }}>
                            PUC Center <span className="text-danger">*</span>
                        </label>
                        <select className="form-select">
                            <option value="">Select PUC Center</option>
                            <option value="a">ABCD (WB01234)</option>
                            <option value="b">EFGH (AP01234)</option>
                            <option value="c">IJKL (MH01234)</option>
                            <option value="d">WXYZ (DL01234)</option>
                            <option value="e">MNOP (NL01234)</option>
                        </select>
                    </div>

                </form>
              
              {/*PDF Export */}
              <div className="d-flex flex-wrap justify-content-between align-items-center mb-3">
                <div className="d-flex align-items-center">
                    <span className="fw-semibold me-3">Export to pdf</span>
                    <a
                      href="#"
                      download={"center-detail-report.pdf"}
                      title="Fee collection report download"
                      className="d-flex align-items-center text-decoration-none"
                    >
                      <FaFilePdf size="1.8em" className="text-danger" />
                    </a>
                </div>
              </div>

              {/* Table */}
              <div className="table table-responsive">
                <table className="table table-hover align-middle text-center">
                  <thead className="table-light align-middle">
                      <tr>
                        <th>
                            S.No.
                        </th>
                        <th>
                            Application Date
                        </th>
                        <th>
                            Application ID
                        </th>
                        <th>
                            PUCC Center Code
                        </th>
                        <th>
                            AMC Valid From
                        </th>
                        <th>
                            Application Valid Upto
                        </th>
                      </tr>
                  </thead>

                  <tbody>
                    {currentRows.length > 0 ? (
                      currentRows.map((row, index) => (
                        <tr key={index}>
                          <td>{row.SNo}</td>
                          <td>{row.ApplicationDate}</td>
                          <td>{row.ApplicationID}</td>
                          <td>{row.PucCenterCode}</td>
                          <td>{row.From}</td>
                          <td>{row.To}</td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan={17} className="text-center text-muted py-4">
                          No records.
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

export default MachineAMCReportSiteVerifier;