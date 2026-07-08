import React, { useState } from "react";
import "../../../assets/styles/dashboardmenu.css";

const CreateModelPage = () => {
    const [machineType, setMachineType] = useState("");

    const handleReset = () => {
        setMachineType("");
    };

    return (
        <div className="container mt-4" id="card_comp">
            <div className="bg-white p-4 rounded-3 shadow-sm border mb-4">
                <h3 className="mb-4" id="issuePUCcol"><strong>Create Model</strong></h3>
                
                <form>
                    <div className="row mb-3 align-items-center">
                        <div className="col-md-3">
                            <label className="fw-bold">Machine Type <span className="text-danger">*</span></label>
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

export default CreateModelPage;
