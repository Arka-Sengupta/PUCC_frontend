import { useState, useEffect } from "react";
import { FaFilePdf } from "react-icons/fa6";
import Pagination from "../../../../components/common/Pagination";
import "../../../../assets/styles/Pagination.css";
// import IssuedPUCCCertificatesservice from "../../../../services/menu/Reports/IssuedPUCCCertificates";
import "../../../../assets/styles/dashboardmenu.css";

const historyData = [
    {
        SNo: "1",
        RgnNo: "WB 02 AB 1234",
        CNum: "9876543210",
        PUCCfrm: "12-Jun-2026",
        PUCCto: "11-Dec-2026",
        PUCCcntrNm: "Kolkata Emission Testing Center",
        PUCCNo: "WB1234567890",
        PHIELCO: "0.50",
        MHIECO: "0.32",
        PHIELLR: "1.00 ± 0.03",
        MHIELLR: "1.01",
        PSCO: "0.50",
        MVCO: "0.25",
        PSHC: "750",
        MVHC: "350",
        PUC: "PASS",
        TD: "12-06-2026 10:15:00"
    },
    {
        SNo: "2",
        RgnNo: "AP 16 CH 9876",
        CNum: "8765432109",
        PUCCfrm: "10-Jun-2026",
        PUCCto: "09-Dec-2026",
        PUCCcntrNm: "Amaravati Auto Care & PUCC",
        PUCCNo: "AP9876543210",
        PHIELCO: "0.50",
        MHIECO: "0.41",
        PHIELLR: "1.00 ± 0.03",
        MHIELLR: "0.99",
        PSCO: "0.50",
        MVCO: "0.38",
        PSHC: "750",
        MVHC: "420",
        PUC: "PASS",
        TD: "10-06-2026 14:30:22"
    },
    {
        SNo: "3",
        RgnNo: "WB 24 CD 4567",
        CNum: "7654321098",
        PUCCfrm: "05-Jun-2026",
        PUCCto: "04-Dec-2026",
        PUCCcntrNm: "New Town Pollution Center",
        PUCCNo: "WB0987654321",
        PHIELCO: "0.50",
        MHIECO: "0.48",
        PHIELLR: "1.00 ± 0.03",
        MHIELLR: "1.02",
        PSCO: "0.50",
        MVCO: "0.45",
        PSHC: "750",
        MVHC: "680",
        PUC: "PASS",
        TD: "05-06-2026 09:45:10"
    },
    {
        SNo: "4",
        RgnNo: "DL 01 EF 1122",
        CNum: "6543210987",
        PUCCfrm: "01-Jun-2026",
        PUCCto: "30-Nov-2026",
        PUCCcntrNm: "National Highway Emission Check",
        PUCCNo: "DL1122334455",
        PHIELCO: "0.50",
        MHIECO: "0.65",
        PHIELLR: "1.00 ± 0.03",
        MHIELLR: "1.05",
        PSCO: "0.50",
        MVCO: "0.55",
        PSHC: "750",
        MVHC: "800",
        PUC: "FAIL",
        TD: "01-06-2026 16:20:05"
    }
];

const IssuePUCCertificate = () => {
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

    const newFilteredData = historyData.filter((item) => {
        const itemTime = parseTableDate(item.TD);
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
        <div className=" mb-4">
          <h4 id="issuePUCcol" className="mb-4">
            <strong>PUC Certificates Issued</strong>
          </h4>
        </div>

        <div className="row justify-content-center">
          <div className="col-md-10">
            <div className="bg-white p-4 rounded-3 shadow-sm border mb-4">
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
                <span style={{fontSize:"0.67em"}} className="text-muted">Maximum duration 6 months</span>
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
                      <th>Registration Number</th>
                      <th>Contact Number</th>
                      <th>PUCC from</th>
                      <th>PUCC upto</th>
                      <th>PUCC Center Name</th>
                      <th>PUCC No.</th>
                      <th>Precribed High Idle Emission Limit CO</th>
                      <th>Measured High Idle Emission CO</th>
                      <th>Precribed High Idle Emission Limit LambdaRpm</th>
                      <th>Measured High Idle Emission Limit LambdaRpm</th>
                      <th>Prescribed Standard CO</th>
                      <th>Measured Value CO</th>
                      <th>Prescribed Standard HC</th>
                      <th>Measured Value HC</th>
                      <th>Pollution Under Control</th>
                      <th>Transaction Date</th>
                    </tr>
                  </thead>

                  <tbody>
                    {currentRows.length > 0 ? (
                      currentRows.map((row, index) => (
                        <tr key={index}>
                          <td className="text-start">{row.SNo}</td>
                          <td>{row.RgnNo}</td>
                          <td>{row.CNum}</td>
                          <td>{row.PUCCfrm}</td>
                          <td>{row.PUCCto}</td>
                          <td>{row.PUCCcntrNm}</td>
                          <td>{row.PUCCNo}</td>
                          <td>{row.PHIELCO}</td>
                          <td>{row.MHIECO}</td>
                          <td>{row.PHIELLR}</td>
                          <td>{row.MHIELLR}</td>
                          <td>{row.PSCO}</td>
                          <td>{row.MVCO}</td>
                          <td>{row.PSHC}</td>
                          <td>{row.MVHC}</td>
                          <td>{row.PUC}</td>
                          <td>{row.TD}</td>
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

export default IssuePUCCertificate;