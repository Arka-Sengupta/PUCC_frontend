import React, { useState } from "react";
import "../../../assets/styles/dashboardmenu.css";
import { saveManufacturedModel } from "../../../services/menu/Manufacturer/CreateManufacturedModelService";
import { FaSave, FaSync } from "react-icons/fa";

const CreateManufacturedModel = () => {
  const [formData, setFormData] = useState({
    machineType: "",
    companyName: "",
    machineModelCode: "",
    modelName: "",
    productionStopRemark: ""
  });
  const [message, setMessage] = useState<{ type: string; text: string } | null>(null);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSave = async () => {
    if (!formData.machineType || !formData.companyName || !formData.machineModelCode || !formData.modelName) {
      setMessage({ type: "warning", text: "Please fill all required fields." });
      return;
    }
    try {
      const result = await saveManufacturedModel(formData);
      if (result) {
        setMessage({ type: "success", text: "Manufactured Model created successfully." });
        handleReset();
      }
    } catch (error) {
      setMessage({ type: "danger", text: "Error creating model." });
    }
  };

  const handleReset = () => {
    setFormData({
      machineType: "",
      companyName: "",
      machineModelCode: "",
      modelName: "",
      productionStopRemark: ""
    });
    // Intentionally keep message to let the user see the success alert
  };

  return (
    <div className="section-body" id="card_comp">
      <div className="container mt-4">
        <div className="mb-4">
          <h4 id="issuePUCcol" className="mb-4"><strong>Create Manufactured Model</strong></h4>
        </div>

        {message && (
          <div className={`alert alert-${message.type} alert-dismissible fade show`} role="alert">
            {message.text}
            <button type="button" className="btn-close" onClick={() => setMessage(null)}></button>
          </div>
        )}

        <div className="row justify-content-center">
          <div className="col-md-10">
            <div className="bg-white p-4 rounded-3 shadow-sm border">
              <h5 className="fw-bold text-primary mb-4 border-bottom pb-2">Model Details</h5>
              
              <div className="row g-3 mb-4">
                <div className="col-md-6">
                  <label className="fw-bold mb-2">Machine Type <span className="text-danger">*</span></label>
                  <select className="form-select" name="machineType" value={formData.machineType} onChange={handleInputChange}>
                    <option value="">Select Machine Type</option>
                    <option value="DIESEL">Diesel Smoke Meter</option>
                    <option value="PETROL">Petrol Gas Analyzer</option>
                  </select>
                </div>
                <div className="col-md-6">
                  <label className="fw-bold mb-2">Company Name <span className="text-danger">*</span></label>
                  <select className="form-select" name="companyName" value={formData.companyName} onChange={handleInputChange}>
                    <option value="">Select Company</option>
                    <option value="COMP1">AutoTest Systems</option>
                    <option value="COMP2">EcoMeasure Corp</option>
                  </select>
                </div>
              </div>

              <div className="row g-3 mb-4">
                <div className="col-md-6">
                  <label className="fw-bold mb-2">Machine Model Code <span className="text-danger">*</span></label>
                  <input type="text" className="form-control" name="machineModelCode" value={formData.machineModelCode} onChange={handleInputChange} placeholder="Enter Model Code" />
                </div>
                <div className="col-md-6">
                  <label className="fw-bold mb-2">Model Name <span className="text-danger">*</span></label>
                  <input type="text" className="form-control" name="modelName" value={formData.modelName} onChange={handleInputChange} placeholder="Enter Model Name" />
                </div>
              </div>

              <div className="row g-3 mb-4">
                <div className="col-md-12">
                  <label className="fw-bold mb-2">Production Stop Remark</label>
                  <textarea className="form-control" name="productionStopRemark" rows={2} value={formData.productionStopRemark} onChange={handleInputChange} placeholder="Enter remark (if any)"></textarea>
                </div>
              </div>

              <div className="bg-light p-3 border rounded-3 d-flex justify-content-center gap-3">
                <button className="btn btn-success px-4 shadow-sm" type="button" onClick={handleSave}>
                  <FaSave className="me-2" /> Save Model
                </button>
                <button className="btn btn-outline-secondary px-4 shadow-sm" type="button" onClick={() => { handleReset(); setMessage(null); }}>
                  <FaSync className="me-2" /> Reset
                </button>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default CreateManufacturedModel;
