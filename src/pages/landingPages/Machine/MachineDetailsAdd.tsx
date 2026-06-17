import React, { useState } from "react";
import "../../../assets/styles/dashboardmenu.css";
// Adjust the import path based on your folder structure
import { machineDetailsAddService } from "../../../services/menu/Machine/MachineDetailsAddService";

const initialState: MachineAddFormData = {
    machine_type: "",
    approval_number: "",
    serial_number: ""
};

interface MachineAddFormData {
    machine_type: string;
    approval_number: string;
    serial_number: string;
}

const MachineDetailsAdd = () => {
    // 1. Initialize State
    const [formData, setFormData] = useState<MachineAddFormData>(initialState);

    // 2. Generic Input Handler
    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    // 3. Button Handlers
    const handleSave = () => {
        machineDetailsAddService.saveData(formData);
    };

    const handleReset = () => {
        setFormData(initialState);
    };

    return (
        <div className="container mt-4" id="card_comp">
            <div className="bg-white p-4 rounded-3 shadow-sm border mb-4">
                <h4 id="issuePUCcol" className="py-2 mb-4">
                    <strong>Machine Details Add</strong>
                </h4>
                
                <div className="text-center mb-5">
                    <h5>WEST BENGAL MOTOR VEHICLES DEPARTMENT</h5>
                    <h5>ADD NEW MACHINE DETAILS</h5>
                </div>

                {/* Row 1: Center Name and Address */}
                <div className="row mb-3 px-md-4">
                    <div className="col-12 col-md-6 d-flex gap-3 mb-2 mb-md-0">
                        <strong>PUC Center Name :</strong>
                        <span>ABCD</span>
                    </div>
                    <div className="col-12 col-md-6 d-flex gap-3">
                        <strong>PUC Center Address :</strong>
                        <span>HJGF</span>
                    </div>
                </div>

                {/* Row 2: Application and Certificate Numbers */}
                <div className="row px-md-4 mb-3">
                    <div className="col-12 col-md-6 d-flex gap-3 mb-2 mb-md-0">
                        <strong>Application Number :</strong>
                        <span>WB0297876976</span>
                    </div>
                    <div className="col-12 col-md-6 d-flex gap-3">
                        <strong>Certificate Number :</strong>
                        <span>ABCD-1234</span>
                    </div>
                </div>

                {/* Row 3 */}
                <div className="row mb-4 px-md-4">
                    <div className="col-12 col-md-6 d-flex gap-3 mb-2 mb-md-0">
                        <strong>PUC Validity From :</strong>
                        <span>10/02/2026</span>
                    </div>
                    <div className="col-12 col-md-6 d-flex gap-3">
                        <strong>PUC Validity Upto :</strong>
                        <span>10/02/2027</span>
                    </div>
                </div>

                <div className="bg-white p-4 rounded-3 shadow-sm border mb-4">
                    <h4 id="issuePUCcol" className="py-2 mb-4">
                        <strong>Machine Details</strong>
                    </h4>
                    
                    {/* Centered Machine Type Selection */}
                    <div className="row justify-content-center mb-4">
                        <div className="col-auto d-flex flex-row align-items-center">
                            <label className="fw-medium me-3 mb-0" style={{width: "125px", textAlign: "left"}}>
                                Machine Type <span className="text-danger">*</span>
                            </label>
                            {/* Bound state to machine_type */}
                            <select 
                                name="machine_type"
                                value={formData.machine_type}
                                onChange={handleChange}
                                id="machine-details-select" 
                                className="form-select"
                                style={{width:"100%"}}
                            >
                                <option value="">Select Machine Type</option>
                                <option value="opacity_meter">Opacity Meter (DIESEL)</option>
                                <option value="multi_gas">Multi Gas Analyser (PETROL/CNG/LPG)</option>
                            </select>
                        </div>
                    </div>
                    
                    {/* Secondary Inputs */}
                    <div className="d-flex flex-row justify-content-center gap-5">
                        {/* Bound state to approval_number */}
                        <select 
                            name="approval_number"
                            value={formData.approval_number}
                            onChange={handleChange}
                            className="form-select" 
                            id="appr_select"
                        >
                            <option value="">Select Type Approval Number</option>
                            <option value="appr_1">Approval Type 1</option>
                            <option value="appr_2">Approval Type 2</option>
                        </select>

                        {/* Bound state to serial_number */}
                        <input 
                            name="serial_number"
                            value={formData.serial_number}
                            onChange={handleChange}
                            className="form-control" 
                            id="serial_select" 
                            placeholder="Enter Serial Number..."
                        />
                    </div>
                </div>

                {/* Buttons wired to handlers */}
                <div className="d-flex flex-row gap-3 justify-content-center">
                    <button
                        className="btn btn-outline-secondary px-4"
                        onClick={handleSave}
                    >
                        Save
                    </button>
                    <button
                        className="btn btn-outline-secondary px-4"
                        onClick={handleReset}
                    >
                        Reset
                    </button>
                </div>
                
            </div>
        </div>
    );
};

export default MachineDetailsAdd;