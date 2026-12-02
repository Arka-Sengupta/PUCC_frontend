
import { useState } from "react";
import Pagination from "../../../components/common/Pagination";
import "../../../assets/styles/Pagination.css"
import "../../../assets/styles/dashboardmenu.css"
import { PucCenterList, getPucCenterList, type PucCenterRecord } from "../../../services/menu/PUCC_center/PucCenterList";
import { getStates } from "../../../services/common/LocationService";
import { useEffect } from "react";

const PucCenterListPage = () => {
  const [States, setStates] = useState<string[]>([]);
  const [tableData, setTableData] = useState<PucCenterRecord[]>([]);

  useEffect(() => {
    getStates().then(setStates);
    getPucCenterList().then(setTableData);
  }, []);
const [currentPage,setcurrentPage] = useState(1);
const rowsPerPage = 5;
const lastRowIndex = currentPage * rowsPerPage;
const firstRowIndex = lastRowIndex - rowsPerPage;
const currentRows = tableData.slice(firstRowIndex,lastRowIndex);
const totalPage = Math.ceil(tableData.length/rowsPerPage);
  const [selectedState, setSelectedState] = useState<string>("");
  const [errors, setErrors] = useState<{
  state?: string;
  office_name?: string;
}>({});
const [formData, setFormData] = useState({
  office_name: "",
}); 
const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
  const { name, value } = e.target;
  setFormData((prev) => ({ 
    ...prev,
    [name]: value,
  }));
  
  if (!value) {
    setErrors((prev) => ({
      ...prev,
      [name]: `${name} is required`,
    }));
  } else {
    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));
  }
};

return (
<div className="section-body">

  {/* card */}
  <div id="card_comp" className="container-fluid mt-4 px-4">
    <div className="container mt-4 text-center">
      <h4 className="mb-4" id="issuePUCcol">
          <strong>PUC Center List</strong>
        </h4>
    </div>
    
    <div className="row justify-content-center mt-4">
      <div className="col-xl-11 col-lg-12">
        <div className="bg-white p-4 rounded-3 shadow border">

          {/* Filters */}
          <div className="row mb-4">
            <div className="col-md-6">
              <label className="fw-medium">
                State <span className="text-danger">*</span>
              </label>
              <select
                className={`form-select ${errors.state ? "is-invalid" : ""}`}
                value={selectedState}
                onChange={(e) => {
                  setSelectedState(e.target.value);
                  handleChange(e);
                }}
                name="state"
              >
                <option value="">Select</option>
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

            <div className="col-md-6">
              <label className="fw-medium">
                Select Office <span className="text-danger">*</span>
              </label>
              <select
                className={`form-select ${errors.office_name ? "is-invalid" : ""}`}
                name="office_name"
                value={formData.office_name}
                onChange={handleChange}
              >
                <option value="">Select</option>
                <option>Office 1</option>
                <option>Office 2</option>
                <option>Office 3</option>
                <option>Office 4</option>
                <option>Office 5</option>
              </select>
              {errors.office_name && (
                <div className="invalid-feedback">{errors.office_name}</div>
              )}
            </div>
          </div>

          <hr className="my-4 text-muted" />

          {/* Header & Export Button */}
          <div className="d-flex justify-content-between align-items-center mb-4">
            <div>
              <h5 className="mb-1 fw-semibold text-dark">Active PUC Center List</h5>
              <p className="text-muted mb-0 small">List of all active PUC centers with their details</p>
            </div>
            <button 
              className="btn btn-outline-danger d-flex align-items-center gap-2"
              onClick={PucCenterList}
            >
              <i className="bi bi-file-earmark-pdf fs-5"></i>
              Export as PDF
            </button>
          </div>

          {/* Table */}
          <div className="table-responsive">
            <table className="table table-hover align-middle border">
              <thead className="table-light">
                <tr>
                  <th>S. No.</th>
                  <th>PUCC Center Code</th>
                  <th>PUCC Authorized Name</th>
                  <th>PUC Centre Address</th>
                  <th>Vehicle Type</th>
                </tr>
              </thead>
              <tbody>
                {currentRows.map((row,index) => (
                  <tr key={row.id}>
                    <td>{firstRowIndex + index + 1}</td>
                    <td>{row.code}</td>
                    <td>{row.name}</td>
                    <td>{row.address}</td>
                    <td>{row.type}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="mt-4 d-flex justify-content-center">
            <Pagination 
              currentPage={currentPage}
              setCurrentPage={setcurrentPage}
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
export default PucCenterListPage;