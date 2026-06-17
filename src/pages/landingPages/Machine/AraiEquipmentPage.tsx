
import { useState,useEffect } from "react";
import Pagination from "../../../components/common/Pagination";
import "../../../assets/styles/Pagination.css"
import "../../../assets/styles/dashboardmenu.css"

const MachineType: string[] = [
  "Opacity Meter(Diesel)","Multi Gas Analyser(Diesel/CNG/LPG)","All"
];

const tableData = [
  {ManufacturerName: "AIRSON ELECTRONICS", PucMachineType:"Multi Gas Analyser(Diesel/CNG/LPG)",MachineModelName:"ABC"},
  {ManufacturerName: "AIRVISOR TECHNOLOGIES PVT. LTD.", PucMachineType:"Opacity Meter(Diesel)",MachineModelName:"CDE"},
  {ManufacturerName: "NETEL (INDIA) LTD.", PucMachineType:"Opacity Meter(Diesel)",MachineModelName:"EFG"},
  {ManufacturerName: "AIRSON ELECTRONICS", PucMachineType:"Opacity Meter(Diesel)",MachineModelName:"HIJ"},
  {ManufacturerName: "AIRVISOR TECHNOLOGIES PVT. LTD.", PucMachineType:"Multi Gas Analyser(Diesel/CNG/LPG)",MachineModelName:"KLM"},
  {ManufacturerName: "NETEL (INDIA) LTD.", PucMachineType:"Multi Gas Analyser(Diesel/CNG/LPG)",MachineModelName:"NOP"},
  {ManufacturerName: "AIRSON ELECTRONICS", PucMachineType:"Multi Gas Analyser(Diesel/CNG/LPG)",MachineModelName:"QRS"},
  {ManufacturerName: "AIRVISOR TECHNOLOGIES PVT. LTD.", PucMachineType:"Opacity Meter(Diesel)",MachineModelName:"TUV"},
  {ManufacturerName: "NETEL (INDIA) LTD.", PucMachineType:"Opacity Meter(Diesel)",MachineModelName:"WZY"},
  {ManufacturerName: "AIRSON ELECTRONICS", PucMachineType:"Opacity Meter(Diesel)",MachineModelName:"ZAB"},
  {ManufacturerName: "AIRVISOR TECHNOLOGIES PVT. LTD.", PucMachineType:"Multi Gas Analyser(Diesel/CNG/LPG)",MachineModelName:"DEF"},
  {ManufacturerName: "NETEL (INDIA) LTD.", PucMachineType:"Multi Gas Analyser(Diesel/CNG/LPG)",MachineModelName:"FGH"},
  {ManufacturerName: "AIRSON ELECTRONICS", PucMachineType:"Multi Gas Analyser(Diesel/CNG/LPG)",MachineModelName:"GHI"},
  {ManufacturerName: "AIRVISOR TECHNOLOGIES PVT. LTD.", PucMachineType:"Opacity Meter(Diesel)",MachineModelName:"JKL"},
  {ManufacturerName: "NETEL (INDIA) LTD.", PucMachineType:"Opacity Meter(Diesel)",MachineModelName:"LMN"},
  {ManufacturerName: "AIRSON ELECTRONICS", PucMachineType:"Opacity Meter(Diesel)",MachineModelName:"MNO"},
  {ManufacturerName: "AIRVISOR TECHNOLOGIES PVT. LTD.", PucMachineType:"Multi Gas Analyser(Diesel/CNG/LPG)",MachineModelName:"OPQ"},
  {ManufacturerName: "NETEL (INDIA) LTD.", PucMachineType:"Multi Gas Analyser(Diesel/CNG/LPG)",MachineModelName:"PQR"},
  {ManufacturerName: "AIRSON ELECTRONICS", PucMachineType:"Multi Gas Analyser(Diesel/CNG/LPG)",MachineModelName:"STU"},
  {ManufacturerName: "AIRVISOR TECHNOLOGIES PVT. LTD.", PucMachineType:"Opacity Meter(Diesel)",MachineModelName:"VWX"},
  {ManufacturerName: "NETEL (INDIA) LTD.", PucMachineType:"Opacity Meter(Diesel)",MachineModelName:"YZA"},
]


const AraiEquipmentPage = () => {
const [currentPage,setcurrentPage] = useState(1);

  const [selectedState, setSelectedState] = useState<string>("");
  const [errors, setErrors] = useState<{
  MachineType?: string;
  ManufacturerName?: string;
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

//filtering logic
const filteredData = tableData.filter((row)=>{
    const matchesMachineType = 
    !selectedState || selectedState === "All" || row.PucMachineType === selectedState;
    const matchesManufacturer = 
    !formData.office_name || row.ManufacturerName === formData.office_name;

    return matchesMachineType && matchesManufacturer;
});

useEffect(()=>{
    setcurrentPage(1);
},[selectedState,formData.office_name]);


  const rowsPerPage = 5;
  const lastRowIndex = currentPage * rowsPerPage;
  const firstRowIndex = lastRowIndex - rowsPerPage;
  const currentRows = filteredData.slice(firstRowIndex, lastRowIndex);
  const totalPage = Math.ceil(filteredData.length / rowsPerPage);

return (
<div className="section-body">

  {/*CARD */}
  <div id="card_comp" className="container mt-4">
    <div className="container mt-4 ">
      <h4 className="mb-4" id="issuePUCcol">
          <strong>ARAI Approved Equipment List</strong>
        </h4>
    </div>
  <div className="row justify-content-center mt-4">
    <div className="col-md-8">

      

      <div className="bg-white p-4 rounded-3 shadow-sm border">

        

        <div className="row">

          {/* Machine Type */}
          <div className="col-md-6">
            <label className="fw-medium">
              Machine Type <span className="text-danger">*</span>
            </label>

            <select
              className={`form-select ${errors.MachineType ? "is-invalid" : ""}`}
              value={selectedState}
              onChange={(e) => {
                setSelectedState(e.target.value);
                handleChange(e);
              }}
              name="state"
            >
              <option value="">Select</option>
              {MachineType.map((machine_type) => (
                <option key={machine_type} value={machine_type}>
                  {machine_type}
                </option>
              ))}
            </select>

            {errors.MachineType && (
              <div className="invalid-feedback">{errors.MachineType}</div>
            )}
          </div>

          {/* Manufacturer Name */}
          <div className="col-md-6">
            <label className="fw-medium">
              Manufacturer Name <span className="text-danger">*</span>
            </label>

            <select
              className={`form-select ${errors.ManufacturerName ? "is-invalid" : ""}`}
              name="office_name"
              value={formData.office_name}
              onChange={handleChange}
            >
              <option value="">Select</option>
              <option>AIRSON ELECTRONICS</option>
              <option>NETEL &#40;INDIA&#41; LTD.</option>
              <option>AIRVISOR TECHNOLOGIES PVT. LTD.</option>
            </select>

            {errors.ManufacturerName && (
              <div className="invalid-feedback">{errors.ManufacturerName}</div>
            )}
          </div>

        </div>

      </div>
    </div>
  </div>

{/*TABLE SECTION */}
<div className="row justify-content-center mt-4">
  <div className="col-md-8">

    <div className="bg-white p-4 rounded-3 shadow-sm border">

      {/* Title */}
      <h5 className="fw-semibold mb-3"></h5>

      {/* Table */}
      <div className="table-responsive">
        <table className="table table-hover align-middle">
          <thead className="table-light">
            <tr>
              <th>Manufacturer Name</th>
              <th>PUC Machine Type</th>
              <th>Machine Model Name</th>
            </tr>
          </thead>

          <tbody>
            {/* Dummy Data*/}
            {currentRows.map((row) => (
              <tr>
                <td>{row.ManufacturerName}</td>
                <td>{row.PucMachineType}</td>
                <td>{row.MachineModelName}</td>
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
export default AraiEquipmentPage;