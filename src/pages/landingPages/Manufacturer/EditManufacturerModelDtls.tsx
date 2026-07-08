import React, { useState } from "react";
import "../../../assets/styles/dashboardmenu.css";
import { fetchModelsForEdit, updateManufacturerModel } from "../../../services/menu/Manufacturer/EditManufacturerModelDtlsService";
import type { ManufacturerModelEdit } from "../../../services/menu/Manufacturer/EditManufacturerModelDtlsService";
import { FaSearch, FaSave, FaSync } from "react-icons/fa";

const EditManufacturerModelDtls = () => {
  const [machineType, setMachineType] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [records, setRecords] = useState<ManufacturerModelEdit[]>([]);
  const [message, setMessage] = useState<{ type: string; text: string } | null>(null);

  const handleSearch = async () => {
    if (!machineType || !companyName) {
      setMessage({ type: "warning", text: "Please select both Machine Type and Company Name." });
      return;
    }
    try {
      const data = await fetchModelsForEdit(machineType, companyName);
      setRecords(data);
      if (data.length === 0) {
        setMessage({ type: "info", text: "No models found." });
      } else {
        setMessage(null);
      }
    } catch (error) {
      setMessage({ type: "danger", text: "Error fetching records." });
    }
  };

  const handleInputChange = (id: string, field: keyof ManufacturerModelEdit, value: string) => {
    setRecords(records.map(rec => rec.id === id ? { ...rec, [field]: value } : rec));
  };

  const handleUpdate = async (rec: ManufacturerModelEdit) => {
    try {
      const success = await updateManufacturerModel(rec.id, rec.modelName, rec.productionStopRemark);
      if (success) {
        setMessage({ type: "success", text: `Model ${rec.id} updated successfully.` });
      }
    } catch (error) {
      setMessage({ type: "danger", text: "Error updating model." });
    }
  };

  const handleReset = () => {
    setMachineType("");
    setCompanyName("");
    setRecords([]);
    setMessage(null);
  };

  return (
    <div className="section-body" id="card_comp">
      <div className="container mt-4">
        <div className="mb-4">
          <h4 id="issuePUCcol" className="mb-4"><strong>Edit Manufacturer Model Details</strong></h4>
        </div>

        {message && (
          <div className={`alert alert-${message.type} alert-dismissible fade show`} role="alert">
            {message.text}
            <button type="button" className="btn-close" onClick={() => setMessage(null)}></button>
          </div>
        )}

        <div className="row justify-content-center mb-4">
          <div className="col-md-10">
            <div className="bg-light p-4 rounded-3 shadow-sm border text-center">
              <div className="row g-3">
                <div className="col-md-5">
                  <label className="fw-bold mb-2">Machine Type <span className="text-danger">*</span></label>
                  <select className="form-select" value={machineType} onChange={(e) => setMachineType(e.target.value)}>
                    <option value="">Select Machine Type</option>
                    <option value="DIESEL">Diesel Smoke Meter</option>
                    <option value="PETROL">Petrol Gas Analyzer</option>
                  </select>
                </div>
                <div className="col-md-5">
                  <label className="fw-bold mb-2">Company Name <span className="text-danger">*</span></label>
                  <select className="form-select" value={companyName} onChange={(e) => setCompanyName(e.target.value)}>
                    <option value="">Select Company</option>
                    <option value="COMP1">AutoTest Systems</option>
                    <option value="COMP2">EcoMeasure Corp</option>
                  </select>
                </div>
                <div className="col-md-2 d-flex align-items-end">
                  <button className="btn btn-primary w-100 shadow-sm" type="button" onClick={handleSearch}>
                    <FaSearch className="me-2" /> Search
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {records.length > 0 && (
          <div className="row justify-content-center mb-4">
            <div className="col-md-12">
              <div className="bg-white p-4 rounded-3 shadow-sm border">
                <h5 className="fw-bold text-primary mb-3">Editable Models</h5>
                <div className="table-responsive">
                  <table className="table table-bordered align-middle text-center">
                    <thead className="table-light">
                      <tr>
                        <th scope="col">Model ID</th>
                        <th scope="col">Model Code</th>
                        <th scope="col">Model Name (Editable)</th>
                        <th scope="col">Production Stop Remark (Editable)</th>
                        <th scope="col">Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {records.map((rec) => (
                        <tr key={rec.id}>
                          <td className="fw-bold">{rec.id}</td>
                          <td>{rec.machineModelCode}</td>
                          <td>
                            <input 
                              type="text" 
                              className="form-control" 
                              value={rec.modelName} 
                              onChange={(e) => handleInputChange(rec.id, "modelName", e.target.value)} 
                            />
                          </td>
                          <td>
                            <input 
                              type="text" 
                              className="form-control" 
                              value={rec.productionStopRemark} 
                              onChange={(e) => handleInputChange(rec.id, "productionStopRemark", e.target.value)} 
                            />
                          </td>
                          <td>
                            <button className="btn btn-sm btn-success shadow-sm" type="button" onClick={() => handleUpdate(rec)}>
                              <FaSave className="me-1" /> Update
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        )}

        <div className="text-center mt-3 mb-5">
          <button className="btn btn-outline-secondary px-4 shadow-sm" type="button" onClick={handleReset}>
            <FaSync className="me-2" /> Reset Form
          </button>
        </div>

      </div>
    </div>
  );
};

export default EditManufacturerModelDtls;
