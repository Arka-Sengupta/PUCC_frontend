import { useState, useEffect } from "react";
import { FaFilePdf } from "react-icons/fa6";
import Pagination from "../../../../components/common/Pagination";
import "../../../../assets/styles/Pagination.css";
import "../../../../assets/styles/dashboardmenu.css";
import { getReportData } from "../../../../services/menu/Reports/IssuedPUCCertificateCashierService";
import { getStates } from "../../../../services/common/LocationService";

const IssuedPUCCCertificates = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [fromdate, setfromdate] = useState("");
  const [todate, settodate] = useState("");
  
  // states for the new select dropdowns
  const [States, setStates] = useState<string[]>([]);
  const [selectedState, setSelectedState] = useState<string>("");
  const [selectedOffice, setSelectedOffice] = useState<string>("");
  const [selectedPucUser, setSelectedPucUser] = useState<string>("");

  // data   states
  const [filteredData, setFilteredData] = useState<any[]>([]);
  const [Data, setData] = useState<any[]>([]);
  const [historyData, sethistoryData] = useState<any[]>([]);

  useEffect(() => {
    
    getStates().then(setStates);

    getReportData().then((data: any) => {
      setData(data);
      sethistoryData(data);
      setFilteredData(data);
    });
  }, []); 

  const rowsPerPage = 5;
  const lastRowIndex = currentPage * rowsPerPage;
  const firstRowIndex = lastRowIndex - rowsPerPage;

  const currentRows = filteredData.slice(firstRowIndex, lastRowIndex);
  const totalPage = Math.ceil(filteredData.length / rowsPerPage);

  const inputStyle = { width: "350px" };

  const parseTableDate = (dateString: string) => {
    const [datePart] = dateString.split(" ");
    const [day, month, year] = datePart.split("-");
    return new Date(`${year}-${month}-${day}`).getTime();
  };

  const handleGetDetails = () => {
    if (!fromdate || !todate) {
      alert("Please select both 'From' and 'To' dates.");
      return;
    }

    const fromTime = new Date(fromdate).getTime();
    
    const toTime = new Date(todate).getTime() + 86399999;

    setCurrentPage(1); 
  };

  const handleReset = () => {
    setfromdate("");
    settodate("");
    setSelectedState("");
    setSelectedOffice("");
    setSelectedPucUser("");
    setFilteredData(historyData);
    setCurrentPage(1);
  };

  return (
    <div className="section-body" id="card_comp">
      
      <div className="container mt-4">
        <div className=" mb-4">
          <h4 id="issuePUCcol" className="mb-4">
            <strong>PUC Certificates Issued</strong>
          </h4>
        </div>

        <div className="row justify-content-center">
          <div className="col-md-10">
            <div className="bg-white p-4 rounded-3 shadow-sm border mb-4">

              <div className="d-flex flex-row gap-4 mb-4">
                
                <div className="d-flex flex-column flex-fill text-start">
                  <label className="ms-2 mb-1 fw-medium">State</label>
                  <select 
                    className="form-select" 
                    value={selectedState} 
                    onChange={(e) => setSelectedState(e.target.value)}
                  >
                    <option value="">Select State</option>
                    {States.map((state, index) => (
                      <option key={index} value={state}>
                        {state}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="d-flex flex-column flex-fill text-start">
                  <label className="ms-2 mb-1 fw-medium">Office</label>
                  <select 
                    className="form-select"
                    value={selectedOffice}
                    onChange={(e) => setSelectedOffice(e.target.value)}
                  >
                    <option value="">Select Office</option>
                  </select>
                </div>

                <div className="d-flex flex-column flex-fill text-start">
                  <label className="ms-2 mb-1 fw-medium">PUC User</label>
                  <select 
                    className="form-select"
                    value={selectedPucUser}
                    onChange={(e) => setSelectedPucUser(e.target.value)}
                  >
                    <option value="">Select PUC User</option>
                  </select>
                </div>
              </div>

              <div className="d-flex flex-row mt-2">
                <form className="d-flex flex-column align-items-center" onSubmit={(e) => e.preventDefault()}>
                  <div className="d-flex flex-column align-items-start mb-3 mx-2 me-5">
                    <label className="fw-medium me-3 mb-2 pe-3" style={{ width: "180px", textAlign: "left" }}>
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
                    <label className="fw-medium me-3 mb-2" style={{ width: "180px", textAlign: "left" }}>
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

              <span style={{ fontSize: "0.67em" }} className="text-muted">Maximum duration 6 months</span>
              
              <div>
                <div className="d-flex flex-row justify-content-center align-items-center gap-3 mt-3">
                  <div className="d-flex flex-row align-items-center">
                    <button className="btn btn-outline-secondary" type="button" onClick={handleGetDetails}>
                      Get Details
                    </button>
                  </div>

                  <div className="d-flex flex-row align-items-center">
                    <button className="btn btn-outline-secondary" type="button" onClick={handleReset}>
                      Reset
                    </button>
                  </div>

                  <div className="d-flex flex-row align-items-center">
                    <button className="btn btn-outline-secondary" type="button">
                      Download Excel
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* table   section */}
        <div className="row justify-content-center">
          <div className="col-md-12">
            <div className="bg-white p-4 rounded-3 shadow-sm border">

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

              <div className="table-responsive">
                <table className="table table-hover align-middle text-center" id="tab_PUC_cert">
                  <thead className="table-light align-middle">
                    <tr>
                      <th>S. No.</th>
                      <th>PUCC Center Code</th>
                      <th>PUCC Center Name</th>
                      <th>RTO</th>
                      <th>PUCC Center Address</th>
                      <th>No. of Vehicles Checked</th>
                      <th>PUC Test Passed</th>
                      <th>Pass Percentage</th>
                      <th>Notice Issued</th>
                      <th>Fail percentage</th>
                      <th>PUC Machine Type (Petrol/Diesel)</th>
                    </tr>
                  </thead>

                  <tbody>
                    {currentRows.length > 0 ? (
                      currentRows.map((row, index) => (
                        <tr key={index}>
                          <td className="text-start">{row.SNo}</td>
                          <td>{row.PUCCNo}</td>
                          <td>{row.PUCCcntrNm}</td>
                          <td>{row.RTO}</td>
                          <td>{row.Add}</td>
                          <td>{row.NoOfVehChecked}</td>
                          <td>{row.Passed}</td>
                          <td>{row.PassPercent}</td>
                          <td>{row.NoticeIssued}</td>
                          <td>{row.FailPercent}</td>
                          <td>{row.MachType}</td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan={11} className="text-center text-muted py-4">
                          No history details found for the selected date range.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>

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

export default IssuedPUCCCertificates;