import React, { useState } from "react";
import "../../../assets/styles/dashboardmenu.css";
import { fetchApiConfigurationModelWise, saveApiConfigurationModelWise, updateApiConfigurationModelWise } from "../../../services/menu/Manufacturer/ManufacturerApiConfigurationModelWiseService";
import type { ApiConfigurationModelWise } from "../../../services/menu/Manufacturer/ManufacturerApiConfigurationModelWiseService";
import { FaSearch, FaSave, FaSync, FaEdit } from "react-icons/fa";

const ManufacturerApiConfigurationModelWise = () => {
  const [machineType, setMachineType] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [modelName, setModelName] = useState("");
  const [config, setConfig] = useState<ApiConfigurationModelWise | null>(null);
  
  // Form State
  const [testUrl, setTestUrl] = useState("");
  const [productionUrl, setProductionUrl] = useState("");
  
  const [isEditing, setIsEditing] = useState(false);
  const [isNew, setIsNew] = useState(false);
  const [message, setMessage] = useState<{ type: string; text: string } | null>(null);

  const handleSearch = async () => {
    if (!machineType || !companyName || !modelName) {
      setMessage({ type: "warning", text: "Please select Machine Type, Company Name, and Model Name." });
      return;
    }
    try {
      const data = await fetchApiConfigurationModelWise(machineType, companyName, modelName);
      if (data) {
        setConfig(data);
        setTestUrl(data.testUrl);
        setProductionUrl(data.productionUrl);
        setIsEditing(false);
        setIsNew(false);
        setMessage(null);
      } else {
        setConfig(null);
        setTestUrl("");
        setProductionUrl("");
        setIsEditing(true);
        setIsNew(true);
        setMessage({ type: "info", text: "No existing configuration found for this model. You can create a new one." });
      }
    } catch (error) {
      setMessage({ type: "danger", text: "Error fetching configuration." });
    }
  };

  const handleSave = async () => {
    if (!testUrl || !productionUrl) {
      setMessage({ type: "warning", text: "Please fill both URL fields." });
      return;
    }
    try {
      if (isNew) {
        const success = await saveApiConfigurationModelWise({ machineType, companyName, modelName, testUrl, productionUrl });
        if (success) {
          setMessage({ type: "success", text: "API Configuration saved successfully." });
          setIsEditing(false);
          setIsNew(false);
        }
      } else if (config) {
        const success = await updateApiConfigurationModelWise({ ...config, testUrl, productionUrl });
        if (success) {
          setMessage({ type: "success", text: "API Configuration updated successfully." });
          setIsEditing(false);
        }
      }
    } catch (error) {
      setMessage({ type: "danger", text: "Error saving configuration." });
    }
  };

  const handleReset = () => {
    setMachineType("");
    setCompanyName("");
    setModelName("");
    setConfig(null);
    setTestUrl("");
    setProductionUrl("");
    setIsEditing(false);
    setIsNew(false);
    setMessage(null);
  };

  return (
    <div className="section-body" id="card_comp">
      <div className="container mt-4">
        <div className="mb-4">
          <h4 id="issuePUCcol" className="mb-4"><strong>Manufacturer API Configuration (Model Wise)</strong></h4>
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
                <div className="col-md-3">
                  <label className="fw-bold mb-2">Machine Type <span className="text-danger">*</span></label>
                  <select className="form-select" value={machineType} onChange={(e) => setMachineType(e.target.value)} disabled={isEditing && !isNew}>
                    <option value="">Select Machine Type</option>
                    <option value="DIESEL">Diesel Smoke Meter</option>
                    <option value="PETROL">Petrol Gas Analyzer</option>
                  </select>
                </div>
                <div className="col-md-3">
                  <label className="fw-bold mb-2">Company Name <span className="text-danger">*</span></label>
                  <select className="form-select" value={companyName} onChange={(e) => setCompanyName(e.target.value)} disabled={isEditing && !isNew}>
                    <option value="">Select Company</option>
                    <option value="COMP1">AutoTest Systems</option>
                    <option value="COMP2">EcoMeasure Corp</option>
                  </select>
                </div>
                <div className="col-md-4">
                  <label className="fw-bold mb-2">Model Name <span className="text-danger">*</span></label>
                  <select className="form-select" value={modelName} onChange={(e) => setModelName(e.target.value)} disabled={isEditing && !isNew}>
                    <option value="">Select Model</option>
                    <option value="MOD1">Alpha Series 1</option>
                    <option value="MOD2">Beta Series X</option>
                  </select>
                </div>
                <div className="col-md-2 d-flex align-items-end">
                  <button className="btn btn-primary w-100 shadow-sm" type="button" onClick={handleSearch} disabled={isEditing && !isNew}>
                    <FaSearch className="me-2" /> Search
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {(config || isNew) && (
          <div className="row justify-content-center">
            <div className="col-md-10">
              <div className="bg-white p-4 rounded-3 shadow-sm border">
                <h5 className="fw-bold text-primary mb-4 border-bottom pb-2">API Details (Model Wise)</h5>
                
                <div className="row g-3 mb-4">
                  <div className="col-md-12">
                    <label className="fw-bold mb-2">Manufacture Test URL <span className="text-danger">*</span></label>
                    <input 
                      type="text" 
                      className="form-control" 
                      value={testUrl} 
                      onChange={(e) => setTestUrl(e.target.value)} 
                      disabled={!isEditing}
                      placeholder="https://"
                    />
                  </div>
                  <div className="col-md-12">
                    <label className="fw-bold mb-2">Manufacture Production URL <span className="text-danger">*</span></label>
                    <input 
                      type="text" 
                      className="form-control" 
                      value={productionUrl} 
                      onChange={(e) => setProductionUrl(e.target.value)} 
                      disabled={!isEditing}
                      placeholder="https://"
                    />
                  </div>
                </div>

                <div className="bg-light p-3 border rounded-3 d-flex justify-content-center gap-3">
                  {!isEditing ? (
                    <button className="btn btn-warning px-4 shadow-sm text-dark" type="button" onClick={() => setIsEditing(true)}>
                      <FaEdit className="me-2" /> Edit Detail
                    </button>
                  ) : (
                    <button className="btn btn-success px-4 shadow-sm" type="button" onClick={handleSave}>
                      <FaSave className="me-2" /> {isNew ? "Save" : "Update"}
                    </button>
                  )}
                  <button className="btn btn-outline-secondary px-4 shadow-sm" type="button" onClick={handleReset}>
                    <FaSync className="me-2" /> Reset
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};

export default ManufacturerApiConfigurationModelWise;
