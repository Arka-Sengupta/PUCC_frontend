
import { useState } from "react";
import Pagination from "../../../components/common/Pagination";
import "../../../assets/styles/Pagination.css"
import "../../../assets/styles/dashboardmenu.css"
import { PucCenterList } from "../../../services/menu/PUCC_center/PucCenterList";

const States: string[] = [
  "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar",
  "Chhattisgarh", "Goa", "Gujarat", "Haryana",
  "Himachal Pradesh", "Jharkhand", "Karnataka", "Kerala",
  "Madhya Pradesh", "Maharashtra", "Manipur", "Meghalaya",
  "Mizoram", "Nagaland", "Odisha", "Punjab",
  "Rajasthan", "Sikkim", "Tamil Nadu", "Telangana",
  "Tripura", "Uttar Pradesh", "Uttarakhand", "West Bengal",
];

const tableData = [
  {id: 1, code:"PUC001",name:"ABC",address:"Kolkata",type:"Diesel"},
  {id: 2, code:"PUC002",name:"DEF",address:"Mumbai",type:"Petrol"},
  {id: 3, code:"PUC003",name:"GHI",address:"Delhi",type:"CNG"},
  {id: 4, code:"PUC004",name:"HIJ",address:"Ahmedhabad",type:"Diesel"},
  {id: 5, code:"PUC005",name:"IJK",address:"Patna",type:"CNG"},
  {id: 6, code:"PUC006",name:"JKL",address:"Pune",type:"Petrol"},
  {id: 7, code:"PUC007",name:"KLM",address:"Chennai",type:"Diesel"},
  {id: 8, code:"PUC008",name:"LMN",address:"Hyderabad",type:"Diesel"},
  {id: 9, code:"PUC009",name:"MNO",address:"Amaravati",type:"Petrol"},
  {id: 10, code:"PUC0010",name:"NOP",address:"Lucknow",type:"CNG"},
  {id: 11, code:"PUC0011",name:"NPQ",address:"Chandigarh",type:"Diesel"},
  {id: 12, code:"PUC0012",name:"PQR",address:"Ranchi",type:"Petrol"},
  {id: 13, code:"PUC0013",name:"QRS",address:"Bilaspore",type:"Diesel"},
  {id: 14, code:"PUC0014",name:"RST",address:"Guwahati",type:"CNG"},
  {id: 15, code:"PUC0015",name:"STU",address:"Imphal",type:"Diesel"},
  {id: 16, code:"PUC0016",name:"TUV",address:"Jaipur",type:"Petrol"},
  {id: 17, code:"PUC0017",name:"UVW",address:"Trivandrum",type:"Diesel"},
  {id: 18, code:"PUC0018",name:"VWX",address:"Shimla",type:"Diesel"},
  {id: 19, code:"PUC0019",name:"WXY",address:"Srinagar",type:"Diesel"},
  {id: 20, code:"PUC0020",name:"XYZ",address:"Durgapur",type:"Petrol"},
  {id: 21, code:"PUC0021",name:"BCD",address:"Bangalore",type:"{Petrol}"},
]


const PucCenterListPage = () => {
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
  setFormData((prev) => ({ //updating data of form
    ...prev,
    [name]: value,
  }));
  // validation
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

  {/*CARD */}
  <div id="card_comp" className="container mt-4">
    <div className="container mt-4 text-center">
      <h4 className="mb-4" id="issuePUCcol">
          <strong>PUC Center List</strong>
        </h4>
    </div>
  <div className="row justify-content-center mt-4">
    <div className="col-md-8">

      

      <div className="bg-white p-4 rounded-3 shadow-sm border">

        

        <div className="row">

          {/* State */}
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

          {/* Office */}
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

      </div>
    </div>
  </div>

  {/*PDF LIST DOWNLOAD */}
  <div className="row justify-content-center mt-4">
    <div className="col-md-8 d-flex justify-content-between align-items-center p-3 border rounded bg-white shadow-sm">

      <h5 className="mb-0">Active PUC Center List</h5>

      <button 
      className="btn btn-outline-danger d-flex align-items-center gap-2"
      onClick={PucCenterList}
      >
        <i className="bi bi-file-earmark-pdf fs-5"></i>
        Export as PDF
      </button>

    </div>
  </div>
{/*TABLE SECTION */}
<div className="row justify-content-center mt-4">
  <div className="col-md-8">

    <div className="bg-white p-4 rounded-3 shadow-sm border">

      {/* Title */}
      <h5 className="fw-semibold mb-3">PUC Center Details</h5>

      {/* Table */}
      <div className="table-responsive">
        <table className="table table-hover align-middle">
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
            {/* Dummy Data*/}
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

    </div>

  </div>
</div>
<div>
  <Pagination 
  currentPage={currentPage}
  setCurrentPage={setcurrentPage}
  totalPage={totalPage}
/>
</div>
</div>
</div>

  );
};
export default PucCenterListPage;