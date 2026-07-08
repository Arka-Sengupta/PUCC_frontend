import React, { useState } from "react";
import "../../../assets/styles/dashboardmenu.css";

const ManufacturerApiConfigPage = () => {
    const [machineType, setMachineType] = useState("");
    const [manufacturerName, setManufacturerName] = useState("");
    const [testUrl, setTestUrl] = useState("");
    const [productionUrl, setProductionUrl] = useState("");

    const handleReset = () => {
        setMachineType("");
        setManufacturerName("");
        setTestUrl("");
        setProductionUrl("");
    };

    return (
        <div className="container mt-4" id="card_comp">
            <div className="bg-white p-4 rounded-3 shadow-sm border mb-4">
                <h3 className="mb-4"id="issuePUCcol"><strong>Manufacturer API Configuration</strong></h3>
                
                <form>
                    <div className="row mb-3 align-items-center">
                        <div className="col-md-4">
                            <label className="fw-bold">Machine Type <span className="text-danger">*</span></label>
                        </div>
                        <div className="col-md-8">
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
                        <div className="col-md-4">
                            <label className="fw-bold">Manufacturer Name <span className="text-danger">*</span></label>
                        </div>
                        <div className="col-md-8">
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
                        <div className="col-md-4">
                            <label className="fw-bold">Manufacturer TestURL <span className="text-danger">*</span></label>
                        </div>
                        <div className="col-md-8">
                            <input 
                                type="text" 
                                className="form-control"
                                value={testUrl}
                                onChange={(e) => setTestUrl(e.target.value)}
                            />
                        </div>
                    </div>

                    <div className="row mb-3 align-items-center">
                        <div className="col-md-4">
                            <label className="fw-bold">Manufacturer Production URL <span className="text-danger">*</span></label>
                        </div>
                        <div className="col-md-8">
                            <input 
                                type="text" 
                                className="form-control"
                                value={productionUrl}
                                onChange={(e) => setProductionUrl(e.target.value)}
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

export default ManufacturerApiConfigPage;
