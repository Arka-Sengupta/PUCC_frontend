import React, { useState, useEffect } from "react";
import Pagination from "../../../../components/common/Pagination";
import "../../../../assets/styles/Pagination.css";
import "../../../../assets/styles/dashboardmenu.css";
import { FaDownload } from "react-icons/fa";
import { getReportData } from "../../../../services/menu/Reports/PuccDarpanReportService";

const PuccDarpanReport = () => {
  const [data, setData] = useState<any[]>([]);
  const [filteredData, setFilteredData] = useState<any[]>([]);

  const [currentPage, setCurrentPage] = useState(1);
  const rowsPerPage = 10;
  const lastRowIndex = currentPage * rowsPerPage;
  const firstRowIndex = lastRowIndex - rowsPerPage;
  
  const currentRows = filteredData.slice(firstRowIndex, lastRowIndex);
  const totalPage = Math.ceil(filteredData.length / rowsPerPage);

  useEffect(() => {
    const fetchData = async () => {
      const response = await getReportData();
      setData(response);
      setFilteredData(response);
    };
    fetchData();
  }, []);

  const handleImportantInfo = () => {
    // Info logic
  };

  return (
    <div className="section-body" id="card_comp">
      <div className="container mt-4">
        <div className="mb-4 d-flex justify-content-between align-items-center">
          <h4 id="issuePUCcol" className="mb-0" style={{paddingRight:"20px"}}>
            <strong>Darpan Summary Report</strong>
          </h4>
          <button className="btn btn-outline-secondary" onClick={handleImportantInfo}>Project related Important Information</button>
        </div>

        {/* TABLE SECTION */}
        <div className="row justify-content-center">
          <div className="col-md-12">
            <div className="bg-white p-4 rounded-3 shadow-sm border">
              
              <div className="d-flex flex-row justify-content-end mb-3 gap-2">
                <button className="btn btn-outline-secondary" type="button"><FaDownload size={"0.78em"}/>&nbsp;Export to PDF</button>
                <button className="btn btn-outline-secondary" type="button"><FaDownload size={"0.78em"}/>&nbsp;Export to Excel</button>
              </div>

              <div className="table table-responsive">
                <table className="table table-hover table-bordered align-middle text-center">
                  <thead className="table-light align-middle">
                      <tr>
                        <th>S. No.</th>
                        <th>Date</th>
                        <th>District Name</th>
                        <th>Total Applications</th>
                        <th>Approved Application</th>
                        <th>Rejected Application</th>
                        <th>Pending Application (In Time)</th>
                        <th>Pending Application (Out Time)</th>
                      </tr>
                  </thead>
                  <tbody>
                    {currentRows.length > 0 ? (
                      currentRows.map((row, index) => (
                        <tr key={index}>
                          <td>{firstRowIndex + index + 1}</td>
                          <td><strong>{row.pushedDate}</strong></td>
                          <td><strong>{row.offcName}</strong></td>
                          <td>{row.kpi1}</td>
                          <td>{row.kpi4}</td>
                          <td>{row.kpi2}</td>
                          <td>{row.kpi3}</td>
                          <td>{row.kpi5}</td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan={8} className="text-center text-muted py-4">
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

export default PuccDarpanReport;
