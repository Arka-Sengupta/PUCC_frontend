import React, { useState } from "react";
import "../../../assets/styles/dashboardmenu.css";
// Adjust the import path based on where you save the service file:
import { workPlaceChangeService} from "../../../services/menu/PUCC_center/WorkPlaceChangeService"

interface WorkPlaceChangeFormData {
    add1: string;
    add2: string;
    pin: string;
    remark: string;
    paymentType: string;
}

const initialState: WorkPlaceChangeFormData = {
    add1: "",
    add2: "",
    pin: "",
    remark: "",
    paymentType: "" // Added to handle the dropdown
};

const WorkPlaceChange = () => {
    const [charLength, setcharLength] = useState(250);
    const [formData, setFormData] = useState<WorkPlaceChangeFormData>(initialState);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        const { name, value, type } = e.target;
        
        // Dynamically update the character count if the user is typing in the remark field
        if (name === "remark") {
            setcharLength(250 - value.length);
        }
        
        if (type === "checkbox") {
            const checked = (e.target as HTMLInputElement).checked;
            setFormData((prev) => ({ ...prev, [name]: checked }));
        } else {
            setFormData((prev) => ({ ...prev, [name]: value }));
        }
    };

    const handleSave = () => {
        // Calls the service and passes the current state object
        workPlaceChangeService.saveData(formData);
    };

    const handleReset = () => {
        setFormData(initialState);
        setcharLength(250); // Reset the character counter
    };

    return (
        <div className="container mt-4" id="card_comp">
            <div className="bg-white p-4 rounded-3 shadow-sm border mb-4">
                <h4 id="issuePUCcol" className="py-2 mb-4">
                    <strong>Work Place Change</strong>
                </h4>

                <div className="text-center mb-5">
                    <h5>WORK PLACE CHANGE</h5>
                </div>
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
                <div className="d-flex flex-row justify-content-center text-center">
                    <strong className="">
                        Select Machine Type <span className="text-danger">* </span>:
                    </strong>
                    <select className="form-select" style={{maxWidth:"19%",marginLeft:"5%"}} disabled>
                        <option value="">CONTAI ARTO</option>
                    </select> 
                </div>

                <div className="bg-white p-4 rounded-3 shadow-sm border mb-4">
                    <h4 id="issuePUCcol" className="py-2 mb-4">
                        <strong>New PUC Center Address</strong>
                    </h4>

                    {/* ROW 1 */}
                    <div className="row px-md-4 mb-3">
                        <div className="col-12 col-md-6 d-flex align-items-center gap-3 mb-2 mb-md-0">
                            <label className="mb-0 fw-semibold" style={{ width: "200px" }}>
                                Address 1<span className="text-danger">*</span>
                            </label>
                            <input name="add1" value={formData.add1} onChange={handleChange} className="form-control flex-grow-1" style={{ width: "43%" }} />
                        </div>
                        <div className="col-12 col-md-6 d-flex align-items-center gap-3">
                            <label className="mb-0 fw-semibold" style={{ width: "200px" }}>
                                Address 2 <span className="text-danger">*</span>
                            </label>
                            <input name="add2" value={formData.add2} onChange={handleChange} className="form-control flex-grow-1" />
                        </div>
                    </div>

                    {/* ROW 2 */}
                    <div className="row px-md-4 mb-3">
                        <div className="col-12 col-md-6 d-flex align-items-center gap-3 mb-2 mb-md-0">
                            <label className="mb-0 fw-semibold" style={{ width: "200px" }}>
                                PIN Code <span className="text-danger">*</span>
                            </label>
                            <input name="pin" maxLength={6} value={formData.pin} onChange={handleChange} className="form-control flex-grow-1" />
                        </div>
                    </div>
                </div>

                <div className="mb-4 px-md-4">
                    <label className="mb-1 fw-semibold">
                        Work place change address remark by PUC User
                    </label>
                    <textarea 
                        name="remark"
                        value={formData.remark}
                        onChange={handleChange}
                        className="form-control"
                        placeholder="Write remarks here...(250 characters max)"
                        maxLength={250}
                    />
                    {/* Dynamic character counter display */}
                    <div className="text-end mt-1">
                        <small className={`fw-semibold ${charLength === 0 ? 'text-danger' : 'text-muted'}`}>
                            {charLength} characters
                        </small>
                    </div>
                </div>
                <div className="d-flex flex-row gap-4 px-md-4">
                    <p style={{minWidth:"30%"}}><strong>Application Amount <span className="text-danger">*</span></strong></p>
                    <p>790</p>
                </div>
                <div className="d-flex flex-row gap-4 px-md-4">
                    <p style={{minWidth:"30%"}}><strong>Total Amount <span className="text-danger">*</span></strong></p>
                    <p>790</p>
                </div>
                <div className="d-flex flex-row gap-4 px-md-4 mb-4 align-items-center">
                    <p className="mb-0" style={{minWidth:"30%"}}><strong>Payment Type <span className="text-danger">*</span></strong></p>
                    {/* Added name, value, and onChange to bind it to state */}
                    <select 
                        name="paymentType" 
                        value={formData.paymentType} 
                        onChange={handleChange} 
                        className="form-select" 
                        style={{width:"17%"}}
                    >
                        <option value="">Select Payment</option>
                        <option value="Online">Online</option>
                        <option value="Counter Payment">Counter Payment</option>
                    </select>
                </div>

                {/* Buttons */}
                <div className="d-flex flex-row gap-3 justify-content-center">
                    {/* Added onClick={handleSave} */}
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

export default WorkPlaceChange;