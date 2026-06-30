import { useState, useEffect } from "react";
import { FaFilePdf } from "react-icons/fa6";
import Pagination from "../../../../components/common/Pagination";
import "../../../../assets/styles/Pagination.css";
// import IssuedPUCCCertificatesservice from "../../../../services/menu/Reports/IssuedPUCCCertificates";
import "../../../../assets/styles/dashboardmenu.css";
import { FaDownload } from "react-icons/fa";

const Data = [
    {
        cat:"ABC",
        checkedPreBSIV:200,
        checkedBSIV:123,
        RejectedPreBSIV:120,
        RejectedBSIV:145,
        IssuedPreBSIV:102,
        IssuedBSIV:101,
    },
    {
        cat:"DEF",
        checkedPreBSIV:200,
        checkedBSIV:123,
        RejectedPreBSIV:120,
        RejectedBSIV:145,
        IssuedPreBSIV:102,
        IssuedBSIV:101,
    },
    {
        cat:"ASD",
        checkedPreBSIV:200,
        checkedBSIV:123,
        RejectedPreBSIV:120,
        RejectedBSIV:145,
        IssuedPreBSIV:102,
        IssuedBSIV:101,
    },
    {
        cat:"KJH",
        checkedPreBSIV:200,
        checkedBSIV:123,
        RejectedPreBSIV:120,
        RejectedBSIV:145,
        IssuedPreBSIV:102,
        IssuedBSIV:101,
    },
    {
        cat:"IUY",
        checkedPreBSIV:200,
        checkedBSIV:123,
        RejectedPreBSIV:120,
        RejectedBSIV:145,
        IssuedPreBSIV:102,
        IssuedBSIV:101,
    },
    {
        cat:"GFD",
        checkedPreBSIV:200,
        checkedBSIV:123,
        RejectedPreBSIV:120,
        RejectedBSIV:145,
        IssuedPreBSIV:102,
        IssuedBSIV:101,
    },
];

const PuccSummaryClassBasedAdmin = () => {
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
        <div className="mb-4">
          <h4 id="issuePUCcol" className="mb-4">
            <strong>PUC Summary Report Class Based</strong>
          </h4>
        </div>
        <div className="row justify-content-center">
  <div className="col-md-10">
    <div className="bg-white p-4 rounded-3 shadow-sm border mb-4">
        <div className="mb-3">
            <label className=" ms-1">PUC&nbsp;Center</label>
            <select className="form-select">
                <option value="">Select PUC Center</option>
                <option value="WB1234">WB1234</option>
                <option value="WB4567">WB4567</option>
            </select>
        </div>
                <div className="d-flex flex-row">
                    <form className="d-flex flex-column align-items-center" onSubmit={(e) => e.preventDefault()}>
                        <div className="d-flex flex-column align-items-start mb-3 mx-2 me-5">
                            <label className="fw-medium me-3 mb-2 pe-3" style={{width: "180px", textAlign: "left"}}>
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
                            <label className="fw-medium me-3 mb-2" style={{width: "180px", textAlign: "left"}}>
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
                    <button className="btn btn-outline-secondary" type="button" onClick={handleGetDetails}>Show</button>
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
        </div>

        {/* TABLE SECTION */}
        <div className="row justify-content-center">
          <div className="col-md-12">
            <div className="bg-white p-4 rounded-3 shadow-sm border">
              
              {/*PDF Export */}
              {/* <div className="d-flex flex-wrap justify-content-between align-items-center mb-3">
                <div className="d-flex align-items-center">
                    <span className="fw-semibold me-3">Export to pdf</span>
                    <a
                      href="#"
                      download={"center-detail-report.pdf"}
                      title="center detail report download"
                      className="d-flex align-items-center text-decoration-none"
                    >
                      <FaFilePdf size="1.8em" className="text-danger" />
                    </a>
                </div>
              </div> */}

              {/* Table */}
              <div className="table table-responsive">
                <table className="table table-hover table-bordered align-middle text-center">
                  <thead className="table-light align-middle">
                      <tr>
                        <th rowSpan={3}>Vehicle Category</th>
                        <th colSpan={6}>Details</th>
                      </tr>
                      <tr>
                        
                        <th colSpan={2}>Total Vehicles Checked</th>
                        <th colSpan={2}>Vehicles Rejected</th>
                        <th colSpan={2}>PUCC Issued</th>
                      </tr>
                      <tr>
                        <th>Pre BSIV</th>
                        <th>BSIV</th>
                        <th>Pre BSIV</th>
                        <th>BSIV</th>
                        <th>Pre BSIV</th>
                        <th>BSIV</th>
                      </tr>
                  </thead>

                  <tbody>
                    {currentRows.length > 0 ? (
                      currentRows.map((row, index) => (
                        <tr key={index}>
                          <td>{row.cat}</td>
                          <td>{row.checkedPreBSIV}</td>
                          <td>{row.checkedBSIV}</td>
                          <td>{row.RejectedPreBSIV}</td>
                          <td>{row.RejectedBSIV}</td>
                          <td>{row.IssuedPreBSIV}</td>
                          <td>{row.IssuedBSIV}</td>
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

export default PuccSummaryClassBasedAdmin;