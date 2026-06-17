import React, { useState } from "react";
import "../../../assets/styles/dashboardmenu.css";
import { machineDetailsService } from "../../../services/menu/Machine/MachineDetailsEditService";

// 1. Define the Interface for all form elements (Editable & Static)
interface MachineFormData {
    machine_type: string;
    man_name: string;
    mod_name: string;
    app_type: string;
    serial_no: string;
    appr: string; // Static
    app_date: string; // Static
    app_date_upto: string; // Static
    man_year: string;
    lambda_test: boolean;
    rect_det: string;
    rect_type_appr: string;
    bs_norms: string;
    amc_date: string; // Static
    amc_exp_date: string; // Static
    calb_from_date: string; // Static
    calb_to_date: string; // Static
    document: File | null;
}

// 2. Define the Initial State
const initialState: MachineFormData = {
    machine_type: "",
    man_name: "",
    mod_name: "",
    app_type: "",
    serial_no: "",
    appr: "ARAI",
    app_date: "15/05/2026",
    app_date_upto: "15/05/2027",
    man_year: "",
    lambda_test: false,
    rect_det: "",
    rect_type_appr: "",
    bs_norms: "",
    amc_date: "01/05/2026",
    amc_exp_date: "01/05/2027",
    calb_from_date: "01/04/2026",
    calb_to_date: "01/04/2027",
    document: null,
};

// 3. Mock Service to handle the save action


const MachineDetailsEdit = () => {
    // Initialize State
    const [formData, setFormData] = useState<MachineFormData>(initialState);

    // Generic handler for text inputs and selects
    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value, type } = e.target;
        
        if (type === "checkbox") {
            const checked = (e.target as HTMLInputElement).checked;
            setFormData((prev) => ({ ...prev, [name]: checked }));
        } else {
            setFormData((prev) => ({ ...prev, [name]: value }));
        }
    };

    // Specific handler for file uploads
    const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement   >) => {
        const file = event.target.files?.[0];
        const maxSize = 200 * 1024; // 200KB in bytes

        if (file) {
            if (file.size > maxSize) {
                alert("File size exceeds 200KB. Please upload a smaller document.");
                event.target.value = ""; // Clear UI input
                setFormData((prev) => ({ ...prev, document: null })); // Clear state
            } else {
                console.log("Valid file selected:", file.name);
                setFormData((prev) => ({ ...prev, document: file }));
            }
        }
    };

    // Form Action Handlers
    const handleSave = () => {
        machineDetailsService.saveData(formData);
    };

    const handleReset = () => {
        // Reset state, but we need to grab the file input element to clear its text visually
        setFormData(initialState);
        const fileInput = document.getElementById("doc_upload") as HTMLInputElement;
        if (fileInput) fileInput.value = "";
    };

    return (
        <div className="container mt-4" id="card_comp">
            <div className="bg-white p-4 rounded-3 shadow-sm border mb-4">
                <h4 id="issuePUCcol" className="py-2 mb-4">
                    <strong>Machine Details Edit</strong>
                </h4>

                <div className="text-center mb-5">
                    <h5>WEST BENGAL MOTOR VEHICLES DEPARTMENT</h5>
                    <h5>EDIT MACHINE DETAILS</h5>
                </div>

                {/* Read Only Form Data (Unchanged) */}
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

                    {/* ROW 1 - Centered */}
                    <div className="row mb-3 px-md-4 justify-content-center">
                        <div className="col-auto d-flex flex-column flex-md-row align-items-center gap-3">
                            <label htmlFor="machine_type" className="mb-0 fw-semibold text-md-end" style={{ width: "160px" }}>
                                Select Machine Type <span className="text-danger">*</span>
                            </label>
                            <select name="machine_type" value={formData.machine_type} onChange={handleChange} className="form-select" style={{ width: "43%" }}>
                                <option value="">Select Machine Type</option>
                                <option value="diesel">Opacity Meter (DIESEL)</option>
                                <option value="mga">Multi Gas Analyser (PETROL/CNG/LPG)</option>
                            </select>
                        </div>
                    </div>

                    {/* ROW 2 */}
                    <div className="row px-md-4 mb-3">
                        <div className="col-12 col-md-6 d-flex align-items-center gap-3 mb-2 mb-md-0">
                            <label className="mb-0 fw-semibold" style={{ width: "200px" }}>
                                Manufacturer Name <span className="text-danger">*</span>
                            </label>
                            <select name="man_name" value={formData.man_name} onChange={handleChange} className="form-select flex-grow-1" style={{ width: "43%" }}>
                                <option value="">Select Manufacturer</option>
                                <option value="man_1">Manufacturer 1</option>
                            </select>
                        </div>
                        <div className="col-12 col-md-6 d-flex align-items-center gap-3">
                            <label className="mb-0 fw-semibold" style={{ width: "200px" }}>
                                Machine Model <span className="text-danger">*</span>
                            </label>
                            <select name="mod_name" value={formData.mod_name} onChange={handleChange} className="form-select flex-grow-1" >
                                <option value="">Select Model</option>
                                <option value="mod_1">Model 1</option>
                            </select>
                        </div>
                    </div>

                    {/* ROW 3 */}
                    <div className="row px-md-4 mb-3">
                        <div className="col-12 col-md-6 d-flex align-items-center gap-3 mb-2 mb-md-0">
                            <label className="mb-0 fw-semibold" style={{ width: "200px" }}>
                                Machine Approval Type <span className="text-danger">*</span>
                            </label>
                            <select name="app_type" value={formData.app_type} onChange={handleChange} className="form-select flex-grow-1">
                                <option value="">Select Approval Type</option>
                                <option value="type_1">Type 1</option>
                            </select>
                        </div>
                        <div className="col-12 col-md-6 d-flex align-items-center gap-3">
                            <label className="mb-0 fw-semibold" style={{ width: "200px" }}>
                                Machine Serial No. <span className="text-danger">*</span>
                            </label>
                            {/* Changed name from mod_name to serial_no */}
                            <input name="serial_no" value={formData.serial_no} onChange={handleChange} className="form-control flex-grow-1" placeholder="Enter Machine Serial Number" />
                        </div>
                    </div>

                    {/* ROW 4 - Centered */}
                    <div className="row mb-3 px-md-4 justify-content-center">
                        <div className="col-auto d-flex flex-column flex-md-row align-items-center gap-3">
                            <label htmlFor="appr" className="mb-0 fw-semibold text-md-end" style={{ width: "160px" }}>
                                Approval Agency <span className="text-danger">*</span>
                            </label>
                            {/* Bound to formData but kept disabled */}
                            <input name="appr" value={formData.appr} className="form-control" disabled style={{ width: "43%" }}/>
                        </div>
                    </div>

                    {/* ROW 5 */}
                    <div className="row px-md-4 mb-3">
                        <div className="col-12 col-md-6 d-flex align-items-center gap-3 mb-2 mb-md-0">
                            <label className="mb-0 fw-semibold" style={{ width: "200px" }}>
                                Approve Date <span className="text-danger">*</span>
                            </label>
                            <input name="app_date" value={formData.app_date} className="form-control flex-grow-1" disabled />
                        </div>
                        <div className="col-12 col-md-6 d-flex align-items-center gap-3">
                            <label className="mb-0 fw-semibold" style={{ width: "200px" }}>
                                Approving Date Upto <span className="text-danger">*</span>
                            </label>
                            <input name="app_date_upto" value={formData.app_date_upto} className="form-control flex-grow-1" disabled />
                        </div>
                    </div>

                    {/* ROW 6 */}
                    <div className="row px-md-4 mb-3">
                        <div className="col-12 col-md-6 d-flex align-items-center gap-3 mb-2 mb-md-0">
                            <label className="mb-0 fw-semibold" style={{ width: "200px" }}>
                                Manufacturer Year <span className="text-danger">*</span>
                            </label>
                            <input name="man_year" value={formData.man_year} onChange={handleChange} className="form-control flex-grow-1" placeholder="Enter Manufacturer year" />
                        </div>
                        <div className="col-12 col-md-6 d-flex align-items-center gap-3">
                            <label className="form-check-label fw-semibold mb-0" style={{ width: "200px" }}>
                                Lambda Test Capability <span className="text-danger">*</span>
                            </label>
                            {/* Added name and bound checked attribute */}
                            <input name="lambda_test" checked={formData.lambda_test} onChange={handleChange} className="form-check-input mt-0" type="checkbox" id="check_machine" />
                        </div>
                    </div>

                    {/* ROW 7 */}
                    <div className="row px-md-4 mb-3">
                        <div className="col-12 col-md-6 d-flex align-items-center gap-3 mb-2 mb-md-0">
                            <label className="mb-0 fw-semibold" style={{ width: "200px" }}>
                                Rectification Details <span className="text-danger">*</span>
                            </label>
                            <input name="rect_det" value={formData.rect_det} onChange={handleChange} className="form-control flex-grow-1" />
                        </div>
                        <div className="col-12 col-md-6 d-flex align-items-center gap-3">
                            <label className="mb-0 fw-semibold" style={{ width: "200px" }}>
                                Rectification Type Appr. No. <span className="text-danger">*</span>
                            </label>
                            <input name="rect_type_appr" value={formData.rect_type_appr} onChange={handleChange} className="form-control flex-grow-1" />
                        </div>
                    </div>

                    {/* ROW 8 - Centered */}
                    <div className="row mb-3 px-md-4 justify-content-center">
                        <div className="col-auto d-flex flex-column flex-md-row align-items-center gap-3">
                            <label htmlFor="bs_norms" className="mb-0 fw-semibold text-md-end" style={{ width: "160px" }}>
                                BS Norms <span className="text-danger">*</span>
                            </label>
                            <select name="bs_norms" value={formData.bs_norms} onChange={handleChange} className="form-select" style={{ minWidth: "250px" }}>
                                <option value="">Select BS Norms</option>
                                <option value="bs1">BS-I</option>
                                <option value="bs2">BS-II</option>
                                <option value="bs3">BS-III</option>
                                <option value="bs4">BS-IV</option>
                                <option value="bs5">BS-V</option>
                                <option value="bs6">BS-VI</option>
                            </select>
                        </div>
                    </div>

                    {/* ROW 9 */}
                    <div className="row px-md-4 mb-3">
                        <div className="col-12 col-md-6 d-flex align-items-center gap-3 mb-2 mb-md-0">
                            <label className="mb-0 fw-semibold" style={{ width: "200px" }}>
                                AMC Date <span className="text-danger">*</span>
                            </label>
                            <input name="amc_date" value={formData.amc_date} className="form-control flex-grow-1" disabled />
                        </div>
                        <div className="col-12 col-md-6 d-flex align-items-center gap-3">
                            <label className="mb-0 fw-semibold" style={{ width: "200px" }}>
                                AMC Expiry Date <span className="text-danger">*</span>
                            </label>
                            <input name="amc_exp_date" value={formData.amc_exp_date} className="form-control flex-grow-1" disabled />
                        </div>
                    </div>

                    {/* ROW 10 */}
                    <div className="row px-md-4 mb-3">
                        <div className="col-12 col-md-6 d-flex align-items-center gap-3 mb-2 mb-md-0">
                            <label className="mb-0 fw-semibold" style={{ width: "200px" }}>
                                Machine Calibration From <span className="text-danger">*</span>
                            </label>
                            <input name="calb_from_date" value={formData.calb_from_date} className="form-control flex-grow-1" disabled />
                        </div>
                        <div className="col-12 col-md-6 d-flex align-items-center gap-3">
                            <label className="mb-0 fw-semibold" style={{ width: "216px" }}>
                                Machine Calibration To <span className="text-danger">*</span>
                            </label>
                            <input name="calb_to_date" value={formData.calb_to_date} className="form-control flex-grow-1" disabled />
                        </div>
                    </div>

                    {/* ROW 11 */}
                    <div className="row px-md-4 mb-3">
                        <div className="col-12 col-md-6 d-flex align-items-center gap-3 mb-2 mb-md-0">
                            <label className="mb-0 fw-semibold" style={{ width: "200px" }}>
                                Upload Document <span className="text-danger">*</span>
                            </label>
                            <div className="flex-grow-1">
                                <input 
                                    type="file" 
                                    id="doc_upload"
                                    className="form-control" 
                                    onChange={handleFileUpload}
                                    accept=".pdf, .jpg, .jpeg, .png" 
                                />
                            </div>
                        </div>
                        
                        <div className="col-12 col-md-6 d-flex align-items-center gap-3">
                            <span className="text-muted" style={{ fontSize: "0.85rem" }}>
                                (Maximum file size: 200KB)
                            </span>
                        </div>
                    </div>
                </div>

                {/* Buttons */}
                <div className="d-flex flex-row gap-3 justify-content-center">
                    <button className="btn btn-outline-secondary px-4" onClick={handleSave}>
                        Save
                    </button>
                    <button className="btn btn-outline-secondary px-4" onClick={handleReset}>
                        Reset
                    </button>
                </div>
            </div>
        </div>
    );
};

export default MachineDetailsEdit;