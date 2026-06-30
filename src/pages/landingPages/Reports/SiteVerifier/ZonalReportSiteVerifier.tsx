import { useState, useEffect } from "react";
import { FaFilePdf } from "react-icons/fa6";
import Pagination from "../../../../components/common/Pagination";
import "../../../../assets/styles/Pagination.css";
// import IssuedPUCCCertificatesservice from "../../../../services/menu/Reports/IssuedPUCCCertificates";
import "../../../../assets/styles/dashboardmenu.css";

const historyData = 
[
  {
    "s_no": 1,
    "state": "Maharashtra",
    "office_name": "RTO Mumbai West",
    "center_name": "Speedy Emission Bandra",
    "center_code": "MH02328",
    "two_wheeler_pass_count": 577,
    "two_wheeler_fail_count": 24,
    "two_wheeler_total": 601,
    "three_wheeler_pass_count": 56,
    "three_wheeler_fail_count": 28,
    "three_wheeler_total": 84,
    "four_wheeler_pass_count": 440,
    "four_wheeler_fail_count": 46,
    "four_wheeler_total": 486,
    "total_vehicle_checked": 1171,
    "total_puc_issued": 1073,
    "fail_percentage": "8.37"
  },
  {
    "s_no": 2,
    "state": "Delhi",
    "office_name": "RTO New Delhi",
    "center_name": "Capital Green PUC Dwarka",
    "center_code": "DL03132",
    "two_wheeler_pass_count": 321,
    "two_wheeler_fail_count": 23,
    "two_wheeler_total": 344,
    "three_wheeler_pass_count": 189,
    "three_wheeler_fail_count": 7,
    "three_wheeler_total": 196,
    "four_wheeler_pass_count": 602,
    "four_wheeler_fail_count": 69,
    "four_wheeler_total": 671,
    "total_vehicle_checked": 1211,
    "total_puc_issued": 1112,
    "fail_percentage": "8.18"
  },
  {
    "s_no": 3,
    "state": "Karnataka",
    "office_name": "RTO Bangalore Central",
    "center_name": "EcoTest Koramangala",
    "center_code": "KA01674",
    "two_wheeler_pass_count": 265,
    "two_wheeler_fail_count": 21,
    "two_wheeler_total": 286,
    "three_wheeler_pass_count": 105,
    "three_wheeler_fail_count": 12,
    "three_wheeler_total": 117,
    "four_wheeler_pass_count": 558,
    "four_wheeler_fail_count": 18,
    "four_wheeler_total": 576,
    "total_vehicle_checked": 979,
    "total_puc_issued": 928,
    "fail_percentage": "5.21"
  },
  {
    "s_no": 4,
    "state": "Tamil Nadu",
    "office_name": "RTO Chennai South",
    "center_name": "PureAir Checks Adyar",
    "center_code": "TN07384",
    "two_wheeler_pass_count": 351,
    "two_wheeler_fail_count": 79,
    "two_wheeler_total": 430,
    "three_wheeler_pass_count": 157,
    "three_wheeler_fail_count": 12,
    "three_wheeler_total": 169,
    "four_wheeler_pass_count": 529,
    "four_wheeler_fail_count": 90,
    "four_wheeler_total": 619,
    "total_vehicle_checked": 1218,
    "total_puc_issued": 1037,
    "fail_percentage": "14.86"
  },
  {
    "s_no": 5,
    "state": "Telangana",
    "office_name": "RTO Hyderabad",
    "center_name": "HiTech Pollution Center Madhapur",
    "center_code": "TS09320",
    "two_wheeler_pass_count": 253,
    "two_wheeler_fail_count": 30,
    "two_wheeler_total": 283,
    "three_wheeler_pass_count": 158,
    "three_wheeler_fail_count": 15,
    "three_wheeler_total": 173,
    "four_wheeler_pass_count": 442,
    "four_wheeler_fail_count": 34,
    "four_wheeler_total": 476,
    "total_vehicle_checked": 932,
    "total_puc_issued": 853,
    "fail_percentage": "8.48"
  },
  {
    "s_no": 6,
    "state": "Gujarat",
    "office_name": "RTO Ahmedabad",
    "center_name": "CleanDrive Vastrapur",
    "center_code": "GJ01967",
    "two_wheeler_pass_count": 422,
    "two_wheeler_fail_count": 23,
    "two_wheeler_total": 445,
    "three_wheeler_pass_count": 73,
    "three_wheeler_fail_count": 17,
    "three_wheeler_total": 90,
    "four_wheeler_pass_count": 349,
    "four_wheeler_fail_count": 60,
    "four_wheeler_total": 409,
    "total_vehicle_checked": 944,
    "total_puc_issued": 844,
    "fail_percentage": "10.59"
  },
  {
    "s_no": 7,
    "state": "Uttar Pradesh",
    "office_name": "RTO Noida",
    "center_name": "GreenZone Testing Sector 62",
    "center_code": "UP16227",
    "two_wheeler_pass_count": 426,
    "two_wheeler_fail_count": 43,
    "two_wheeler_total": 469,
    "three_wheeler_pass_count": 61,
    "three_wheeler_fail_count": 28,
    "three_wheeler_total": 89,
    "four_wheeler_pass_count": 535,
    "four_wheeler_fail_count": 83,
    "four_wheeler_total": 618,
    "total_vehicle_checked": 1176,
    "total_puc_issued": 1022,
    "fail_percentage": "13.10"
  },
  {
    "s_no": 8,
    "state": "Rajasthan",
    "office_name": "RTO Jaipur Central",
    "center_name": "Marwar Emission Lab",
    "center_code": "RJ14691",
    "two_wheeler_pass_count": 443,
    "two_wheeler_fail_count": 20,
    "two_wheeler_total": 463,
    "three_wheeler_pass_count": 191,
    "three_wheeler_fail_count": 14,
    "three_wheeler_total": 205,
    "four_wheeler_pass_count": 621,
    "four_wheeler_fail_count": 61,
    "four_wheeler_total": 682,
    "total_vehicle_checked": 1350,
    "total_puc_issued": 1255,
    "fail_percentage": "7.04"
  },
  {
    "s_no": 9,
    "state": "Kerala",
    "office_name": "RTO Thiruvananthapuram",
    "center_name": "KeraSafe PUC Kazhakkoottam",
    "center_code": "KL01181",
    "two_wheeler_pass_count": 348,
    "two_wheeler_fail_count": 18,
    "two_wheeler_total": 366,
    "three_wheeler_pass_count": 61,
    "three_wheeler_fail_count": 26,
    "three_wheeler_total": 87,
    "four_wheeler_pass_count": 416,
    "four_wheeler_fail_count": 52,
    "four_wheeler_total": 468,
    "total_vehicle_checked": 921,
    "total_puc_issued": 825,
    "fail_percentage": "10.42"
  },
  {
    "s_no": 10,
    "state": "Haryana",
    "office_name": "RTO Gurugram",
    "center_name": "CyberCity EcoPoint Phase 3",
    "center_code": "HR26266",
    "two_wheeler_pass_count": 369,
    "two_wheeler_fail_count": 22,
    "two_wheeler_total": 391,
    "three_wheeler_pass_count": 147,
    "three_wheeler_fail_count": 13,
    "three_wheeler_total": 160,
    "four_wheeler_pass_count": 532,
    "four_wheeler_fail_count": 61,
    "four_wheeler_total": 593,
    "total_vehicle_checked": 1144,
    "total_puc_issued": 1048,
    "fail_percentage": "8.39"
  }
];

const ZonalReportSiteVerifier = () => {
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

    // const newFilteredData = historyData.filter((item) => {
    //     const itemTime = parseTableDate(item.);
    //     return itemTime >= fromTime && itemTime <= toTime;
    // });

    // setFilteredData(newFilteredData);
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
            <strong>Zone wise monthly Report</strong>
          </h4>
        </div>

        <div className="row justify-content-center">
          <div className="col-md-10">
            <div className="bg-white p-4 rounded-3 shadow-sm border mb-4">
                <div className="d-flex flex-column gap-2 mb-3">
                    <div className="text-start w-100">
                        <label className="ms-2">PUC&nbsp;Center</label>
                    </div> 
                    <select className="form-select">
                        <option>Select an option</option>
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
                    <button className="btn btn-outline-secondary" type="button" onClick={handleGetDetails}>Get Details</button>
                    </div>
                    
                    <div className="d-flex flex-row align-items-center">
                    <button className="btn btn-outline-secondary" type="button" onClick={handleReset}>Reset</button>
                    </div>
                    
                    <div className="d-flex flex-row align-items-center">
                    <button className="btn btn-outline-secondary" type="button">Download Excel</button>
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
              <div className="d-flex flex-wrap justify-content-between align-items-center mb-3">
                <div className="d-flex align-items-center">
                    <span className="fw-semibold me-3">Export to pdf</span>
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
                      <th>State</th>
                      <th>Office Name</th>
                      <th>Center Name</th>
                      <th>Center Code</th>
                      <th>Two Wheeler (Pass Count)</th>
                      <th>Two Wheeler (Fail Count)</th>
                      <th>Two Wheeler (Total)</th>
                      <th>Three Wheeler (Pass Count)</th>
                      <th>Three Wheeler (Fail Count)</th>
                      <th>Three Wheeler (Total)</th>
                      <th>Four Wheeler (Pass Count)</th>
                      <th>Four Wheeler (Fail Count)</th>
                      <th>Four Wheeler (Total)</th>
                      <th>Total Vehicle Checked</th>
                      <th>Total PUC Issued</th>
                      <th>Fail%</th>
                      </tr>
                  </thead>

                  <tbody>
                    {currentRows.length > 0 ? (
                      currentRows.map((row, index) => (
                        <tr key={index}>
                          <td className="text-start">{row.s_no}</td>
                          <td>{row.state}</td>
                          <td>{row.office_name}</td>
                          <td>{row.center_name}</td>
                          <td>{row.center_code}</td>
                          <td>{row.two_wheeler_pass_count}</td>
                          <td>{row.two_wheeler_fail_count}</td>
                          <td>{row.two_wheeler_total}</td>
                          <td>{row.three_wheeler_pass_count}</td>
                          <td>{row.three_wheeler_fail_count}</td>
                          <td>{row.three_wheeler_total}</td>
                          <td>{row.four_wheeler_pass_count}</td>
                          <td>{row.four_wheeler_fail_count}</td>
                          <td>{row.four_wheeler_total}</td>
                          <td>{row.total_vehicle_checked}</td>
                          <td>{row.total_puc_issued}</td>
                          <td>{row.fail_percentage}</td>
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

export default ZonalReportSiteVerifier;