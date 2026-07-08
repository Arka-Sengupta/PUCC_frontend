import React, { useState } from "react";
import "../../../assets/styles/dashboardmenu.css";

const InsertTypeApprovalPage = () => {
    const [machineType, setMachineType] = useState("");
    const [manufacturerName, setManufacturerName] = useState("");
    const [modelName, setModelName] = useState("");
    const [certificateNumber, setCertificateNumber] = useState("");
    const [validFrom, setValidFrom] = useState("");
    const [validUpto, setValidUpto] = useState("");
    const [copValidUpto, setCopValidUpto] = useState("");

    const handleReset = () => {
        setMachineType("");
        setManufacturerName("");
        setModelName("");
        setCertificateNumber("");
        setValidFrom("");
        setValidUpto("");
        setCopValidUpto("");
    };

    return (
        <div className="container mt-4" id="card_comp">
            <div className="bg-white p-4 rounded-3 shadow-sm border mb-4">
                <h3 className="mb-4">Insert Type Approval Details</h3>
                
                <form>
                    <div className="row mb-3 align-items-center">
                        <div className="col-md-3">
                            <label className="fw-bold"id="issuePUCcol"><strong>Machine Type</strong><span className="text-danger">*</span></label>
                        </div>
                        <div className="col-md-9">
                            <select 
                                className="form-select"
                                value={machineType}
                                onChange={(e) => setMachineType(e.target.value)}
                            >
                                <option value="">Select Machine Type</option>
                                <option value="Opacity Meter (Diesel)">Opacity Meter (Diesel)</option>
                                <option value="Multi Gas Analyser (Petrol/CNG/LPG)">Multi Gas Analyser (Petrol/CNG/LPG)</option>
                            </select>
                        </div>
                    </div>

                    <div className="row mb-3 align-items-center">
                        <div className="col-md-3">
                            <label className="fw-bold">Manufacturer Name <span className="text-danger">*</span></label>
                        </div>
                        <div className="col-md-9">
                            <select 
                                className="form-select"
                                value={manufacturerName}
                                onChange={(e) => setManufacturerName(e.target.value)}
                            >
                                <option value="">Select manufacturer</option>
                                <option value="AIRSON ELECTRONICS">AIRSON ELECTRONICS</option>
                                <option value="Airvisor Technologies Pvt. Ltd.">Airvisor Technologies Pvt. Ltd.</option>
                                <option value="Netel (India) Limited.">Netel (India) Limited.</option>
                            </select>
                        </div>
                    </div>

                    <div className="row mb-3 align-items-center">
                        <div className="col-md-3">
                            <label className="fw-bold">Model Name <span className="text-danger">*</span></label>
                        </div>
                        <div className="col-md-9">
                            <select 
                                className="form-select"
                                value={modelName}
                                onChange={(e) => setModelName(e.target.value)}
                            >
                                <option value="">Select model</option>
                                <option value="Model A">Model A</option>
                                <option value="Model B">Model B</option>
                                <option value="Model C">Model C</option>
                            </select>
                        </div>
                    </div>

                    <div className="row mb-3 align-items-center">
                        <div className="col-md-3">
                            <label className="fw-bold">Type Approval Certificate Number <span className="text-danger">*</span></label>
                        </div>
                        <div className="col-md-9">
                            <input 
                                type="text" 
                                className="form-control"
                                value={certificateNumber}
                                onChange={(e) => setCertificateNumber(e.target.value)}
                            />
                        </div>
                    </div>

                    <div className="row mb-3 align-items-center">
                        <div className="col-md-3">
                            <label className="fw-bold">Type Approval Valid From <span className="text-danger">*</span></label>
                        </div>
                        <div className="col-md-9">
                            <input 
                                type="date" 
                                className="form-control"
                                value={validFrom}
                                onChange={(e) => setValidFrom(e.target.value)}
                            />
                        </div>
                    </div>

                    <div className="row mb-3 align-items-center">
                        <div className="col-md-3">
                            <label className="fw-bold">Type Approval Valid Upto <span className="text-danger">*</span></label>
                        </div>
                        <div className="col-md-9">
                            <input 
                                type="date" 
                                className="form-control"
                                value={validUpto}
                                onChange={(e) => setValidUpto(e.target.value)}
                            />
                        </div>
                    </div>

                    <div className="row mb-3 align-items-center">
                        <div className="col-md-3">
                            <label className="fw-bold">cop valid upto <span className="text-danger">*</span></label>
                        </div>
                        <div className="col-md-9">
                            <input 
                                type="date" 
                                className="form-control"
                                value={copValidUpto}
                                onChange={(e) => setCopValidUpto(e.target.value)}
                            />
                        </div>
                    </div>
                    
                    <div className="d-flex gap-2 mb-3 justify-content-center mt-4">
                        <button
                            type="button"
                            className="btn btn-sm btn-outline-secondary"
                        >
                            Save
                        </button>
                        <button
                            type="button"
                            className="btn btn-sm btn-outline-secondary"
                            onClick={handleReset}
                        >
                            Reset
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default InsertTypeApprovalPage;
