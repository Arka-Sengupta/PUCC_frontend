import React, { useState } from "react";
import "../../../assets/styles/dashboardmenu.css";

const CreateManufacturerPage = () => {
    const [manufacturerCode, setManufacturerCode] = useState("");
    const [manufacturerName, setManufacturerName] = useState("");

    const handleReset = () => {
        setManufacturerCode("");
        setManufacturerName("");
    };

    return (
        <div className="container mt-4" id="card_comp">
            <div className="bg-white p-4 rounded-3 shadow-sm border mb-4">
                <h3 className="mb-4"id="issuePUCcol"><strong>Create Manufacturer</strong></h3>
                
                <form>
                    <div className="row mb-3 align-items-center">
                        <div className="col-md-3">
                            <label className="fw-bold">Manufacturer Code <span className="text-danger">*</span></label>
                        </div>
                        <div className="col-md-9">
                            <input 
                                type="text" 
                                className="form-control" 
                                value={manufacturerCode}
                                onChange={(e) => setManufacturerCode(e.target.value)}
                            />
                        </div>
                    </div>

                    <div className="row mb-3 align-items-center">
                        <div className="col-md-3">
                            <label className="fw-bold">Manufacturer Name</label>
                        </div>
                        <div className="col-md-9">
                            <input 
                                type="text" 
                                className="form-control"
                                value={manufacturerName}
                                onChange={(e) => setManufacturerName(e.target.value)}
                            />
                        </div>
                    </div>
                    
                    <div className="d-flex gap-2 mb-3 justify-content-center mt-4">
                        <button
                            type="button"
                            className="btn btn-sm btn-outline-secondary"
                        >
                            Register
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

export default CreateManufacturerPage;
