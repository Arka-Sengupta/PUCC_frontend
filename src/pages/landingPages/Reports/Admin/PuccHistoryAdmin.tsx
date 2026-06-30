import { useState, useEffect } from "react";
import { FaFilePdf } from "react-icons/fa6";
import Pagination from "../../../../components/common/Pagination";
import "../../../../assets/styles/Pagination.css";
import PuccHistoryAdminService from "../../../../services/menu/Reports/PuccHistoryAdminService";
import "../../../../assets/styles/dashboardmenu.css";

const historyData = [
  { certNo: "WB03103390000040", from: "10/Mar/2026", upto: "09/Mar/2027", center: "WB0310339", puc: "YES", date: "10/Mar/2026 15:18" },
  { certNo: "WB03103390000039", from: "10/Mar/2026", upto: "09/Mar/2027", center: "WB0310339", puc: "YES", date: "10/Mar/2026 15:05" },
  { certNo: "WB03103390000037", from: "10/Mar/2026", upto: "09/Mar/2027", center: "WB0310339", puc: "YES", date: "10/Mar/2026 15:01" },
  { certNo: "WB03103390000036", from: "10/Mar/2026", upto: "09/Mar/2027", center: "WB0310339", puc: "YES", date: "10/Mar/2026 14:56" },
  { certNo: "WB03103390000035", from: "23/Feb/2026", upto: "22/Feb/2027", center: "WB0310339", puc: "YES", date: "23/Feb/2026 11:42" },
  { certNo: "WB03103390000033", from: "20/Feb/2026", upto: "19/Feb/2027", center: "WB0310339", puc: "YES", date: "20/Feb/2026 15:37" },
  { certNo: "WB03103390000032", from: "20/Feb/2026", upto: "19/Feb/2027", center: "WB0310339", puc: "YES", date: "20/Feb/2026 15:33" },
  { certNo: "WB03103390000031", from: "20/Feb/2026", upto: "19/Feb/2027", center: "WB0310339", puc: "YES", date: "20/Feb/2026 12:00" },
  { certNo: "WB03103390000030", from: "20/Feb/2026", upto: "19/Feb/2027", center: "WB0310339", puc: "YES", date: "20/Feb/2026 11:08" },
  { certNo: "WB03103390000029", from: "19/Feb/2026", upto: "18/Feb/2027", center: "WB0310339", puc: "YES", date: "19/Feb/2026 17:13" },
];

const PuccHistoryAdmin = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [vehicleNumber, setVehicleNumber] = useState("");

  const rowsPerPage = 5;
  const lastRowIndex = currentPage * rowsPerPage;
  const firstRowIndex = lastRowIndex - rowsPerPage;
  const currentRows = historyData.slice(firstRowIndex, lastRowIndex);
  const totalPage = Math.ceil(historyData.length / rowsPerPage);

  const labelStyle = { width: "180px", textAlign: "right" as const };
  const inputStyle = { width: "350px" };

  return (
    <div className="section-body" id="card_comp">
      {/* HEADER & SEARCH CARD */}
      <div className="container mt-4">
        <div className="mb-4">
          <h4 id="issuePUCcol" className="mb-4">
            <strong>History Certificate Issue Details</strong>
          </h4>
        </div>

        <div className="row justify-content-center">
          <div className="col-md-10">
            <div className="bg-white p-4 rounded-3 shadow-sm border mb-4">
              <form className="d-flex flex-column align-items-center" onSubmit={(e) => e.preventDefault()}>
                <div className="d-flex align-items-center mb-3 flex-wrap justify-content-center">
                  <label className="fw-medium me-3 mb-2" style={labelStyle}>
                    Vehicle Number <span className="text-danger">*</span>
                  </label>
                  <input
                    className="form-control mb-2"
                    placeholder="Enter Vehicle Number..."
                    style={inputStyle}
                    maxLength={10}
                    value={vehicleNumber}
                    onChange={(e) => setVehicleNumber(e.target.value)}
                  />
                </div>
                <div>
                  <button 
                  type="submit" 
                  className="btn btn-outline-secondary px-4 py-2 shadow-sm"
                  onClick={PuccHistoryAdminService}
                  >
                    PUC Details
                  </button>
                </div>
              </form>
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
                      download={"history_details.pdf"}
                      title="Download History Certificate Details"
                      className="d-flex align-items-center text-decoration-none"
                    >
                      <FaFilePdf size="1.8em" className="text-danger" />
                    </a>
                </div>
              </div>

              {/* Table */}
              <div className="table-responsive">
                <table className="table table-hover align-middle text-center">
                  <thead className="table-light align-middle">
                    <tr>
                      <th>
                        PUCC Certificate No
                      </th>
                      <th>
                        PUC From
                      </th>
                      <th>
                        PUC Upto
                      </th>
                      <th>
                        PUCC Centre Code
                      </th>
                      <th>
                        Pollution Under Control
                      </th>
                      <th>
                        Transaction Date
                      </th>
                    </tr>
                  </thead>

                  <tbody>
                    {currentRows.length > 0 ? (
                      currentRows.map((row, index) => (
                        <tr key={index}>
                          <td className="text-start">{row.certNo}</td>
                          <td>{row.from}</td>
                          <td>{row.upto}</td>
                          <td>{row.center}</td>
                          <td>{row.puc}</td>
                          <td>{row.date}</td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan={6} className="text-center text-muted py-4">
                          No history details found
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>

              {/* Bottom Pagination */}
              <div className="d-flex justify-content-center mt-3">
                 <Pagination
                    currentPage={currentPage}
                    setCurrentPage={setCurrentPage}
                    totalPage={totalPage}
                  />
              </div>

            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PuccHistoryAdmin;