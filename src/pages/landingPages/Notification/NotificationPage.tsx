import { useState } from "react";
import Pagination from "../../../components/common/Pagination";
import "../../../assets/styles/Pagination.css";
import "../../../assets/styles/dashboardmenu.css";
import { NotificationService } from "../../../services/menu/Notification/NotificationService";


import { getNotifications, type NotificationRecord } from "../../../services/menu/Notification/NotificationService";
import { getStates } from "../../../services/common/LocationService";
import { useEffect } from "react";

const NotificationPage = () => {
  const [States, setStates] = useState<string[]>([]);
  const [tableData, setTableData] = useState<NotificationRecord[]>([]);

  useEffect(() => {
    getStates().then(setStates);
    getNotifications().then(setTableData);
  }, []);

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