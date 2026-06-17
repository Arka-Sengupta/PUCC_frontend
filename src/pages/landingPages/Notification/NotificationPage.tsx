import { useState } from "react";
import Pagination from "../../../components/common/Pagination";
import "../../../assets/styles/Pagination.css";
import "../../../assets/styles/dashboardmenu.css";
import { NotificationService } from "../../../services/menu/Notification/NotificationService";


const States: string[] = [
  "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar",
  "Chhattisgarh", "Delhi", "Goa", "Gujarat", "Haryana",
  "Himachal Pradesh", "Jharkhand", "Karnataka", "Kerala",
  "Madhya Pradesh", "Maharashtra", "Manipur", "Meghalaya",
  "Mizoram", "Nagaland", "Odisha", "Punjab",
  "Rajasthan", "Sikkim", "Tamil Nadu", "Telangana",
  "Tripura", "Uttar Pradesh", "Uttarakhand", "West Bengal",
];


const tableData = [
  { id: 1, NotificationNo: "NOTIF-001", StateName: "West Bengal", NotificationDate: "05-05-2026", NotificationDesc: "PUCC Validity Extension Guidelines", fileDownload: "Download" },
  { id: 2, NotificationNo: "NOTIF-002", StateName: "Maharashtra", NotificationDate: "10-05-2026", NotificationDesc: "Revised Emission Testing Fee", fileDownload: "Download" },
  { id: 3, NotificationNo: "NOTIF-003", StateName: "Karnataka", NotificationDate: "12-05-2026", NotificationDesc: "New Center Setup Requirements", fileDownload: "Download" },
  { id: 4, NotificationNo: "NOTIF-004", StateName: "Delhi", NotificationDate: "15-05-2026", NotificationDesc: "Mandatory BS-VI Calibration Updates", fileDownload: "Download" },
  { id: 5, NotificationNo: "NOTIF-005", StateName: "West Bengal", NotificationDate: "20-05-2026", NotificationDesc: "Digital Certificate Mandate", fileDownload: "Download" },
  { id: 6, NotificationNo: "NOTIF-006", StateName: "Gujarat", NotificationDate: "22-05-2026", NotificationDesc: "Suspension of non-compliant centers", fileDownload: "Download" },
  { id: 7, NotificationNo: "NOTIF-007", StateName: "Tamil Nadu", NotificationDate: "01-06-2026", NotificationDesc: "Monsoon Safety Check Drives", fileDownload: "Download" },
  { id: 8, NotificationNo: "NOTIF-008", StateName: "Kerala", NotificationDate: "05-06-2026", NotificationDesc: "Integration with VAHAN Database", fileDownload: "Download" },
  { id: 9, NotificationNo: "NOTIF-009", StateName: "Uttar Pradesh", NotificationDate: "10-06-2026", NotificationDesc: "Penalty for Expired PUCC Increased", fileDownload: "Download" },
  { id: 10, NotificationNo: "NOTIF-010", StateName: "Rajasthan", NotificationDate: "12-06-2026", NotificationDesc: "Audit Schedule for Q3 2026", fileDownload: "Download" },
  { id: 11, NotificationNo: "NOTIF-011", StateName: "Maharashtra", NotificationDate: "15-06-2026", NotificationDesc: "Equipment Calibration Deadlines", fileDownload: "Download" },
  { id: 12, NotificationNo: "NOTIF-012", StateName: "West Bengal", NotificationDate: "18-06-2026", NotificationDesc: "Update on Mobile Testing Units", fileDownload: "Download" },
];

const NotificationPage = () => {
  const [selectedState, setSelectedState] = useState<string>("");
  const [currentPage, setCurrentPage] = useState(1);
  const rowsPerPage = 5;

  const filteredData = selectedState
    ? tableData.filter((item) => item.StateName === selectedState)
    : tableData;

  const totalPage = Math.ceil(filteredData.length / rowsPerPage) || 1; // fallback to 1 if empty
  const lastRowIndex = currentPage * rowsPerPage;
  const firstRowIndex = lastRowIndex - rowsPerPage;
  const currentRows = filteredData.slice(firstRowIndex, lastRowIndex);

  const [errors, setErrors] = useState<{ state?: string }>({});
  const [formData, setFormData] = useState({ state: "" });

  const handleStateChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const { name, value } = e.target;
    
    setSelectedState(value);
    setCurrentPage(1); // BUG FIX: Reset to page 1 when filter changes

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    // Validation
    if (!value) {
      setErrors((prev) => ({ ...prev, [name]: `${name} is required` }));
    } else {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  return (
    <div className="section-body">
      {/* CARD */}
      <div id="card_comp" className="container mt-4">
        <div className="container mt-4">
          <h4 className="mb-4" id="issuePUCcol">
            <strong>Notifications List</strong>
          </h4>
        </div>
        
        {/* FILTER SECTION */}
        <div className="row justify-content-center mt-4">
          <div className="col-md-8">
            <div className="bg-white p-4 rounded-3 shadow-sm border">
              <div className="row">
                <div className="col-md-6">
                  <label className="fw-medium">
                    State <span className="text-danger">*</span>
                  </label>
                  <select
                    className={`form-select ${errors.state ? "is-invalid" : ""}`}
                    value={selectedState}
                    onChange={handleStateChange}
                    name="state"
                  >
                    <option value="">Select State to Filter</option>
                    {States.map((state) => (
                      <option key={state} value={state}>
                        {state}
                      </option>
                    ))}
                  </select>
                  {errors.state && (
                    <div className="invalid-feedback">{errors.state}</div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* TABLE SECTION */}
        <div className="row justify-content-center mt-4">
          <div className="col-md-8">
            <div className="bg-white p-4 rounded-3 shadow-sm border">
              <h5 className="fw-semibold mb-3">Notification Details</h5>
              
              <div className="table-responsive">
                <table className="table table-hover align-middle">
                  <thead className="table-light">
                    <tr>
                      <th>S. No.</th>
                      <th>Notification No.</th>
                      <th>State Name</th>
                      <th>Notification Date</th>
                      <th>Notification Description</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {currentRows.length > 0 ? (
                      currentRows.map((row, index) => (
                        <tr key={row.id}>
                          {/* S.No calculates actual number across pages */}
                          <td>{firstRowIndex + index + 1}</td>
                          <td>{row.NotificationNo}</td>
                          <td>{row.StateName}</td>
                          <td>{row.NotificationDate}</td>
                          <td>{row.NotificationDesc}</td>
                          <td>
                            <button 
                            className="btn btn-sm btn-secondary"
                            onClick={NotificationService}
                            >
                              {row.fileDownload}
                            </button>
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan={6} className="text-center py-3">
                          No notifications found for the selected state.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>

        {/* PAGINATION SECTION */}
        {filteredData.length > 0 && (
          <div className="mt-4">
            <Pagination
              currentPage={currentPage}
              setCurrentPage={setCurrentPage}
              totalPage={totalPage}
            />
          </div>
        )}
      </div>
    </div>
  );
};

export default NotificationPage;