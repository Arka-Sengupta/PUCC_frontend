import React, { useState } from "react";
import CenterMobileConfigurationApprovalService from "../../../services/menu/RTO/CenterMobileConfigurationApprovalService";

interface FormData {
    puccCenterCode: string;
    puccAuthName: string;
    address1: string;
    validFrom: string;
    validTo: string;
    reason: string;
}

const CenterMobileConfigurationApproval: React.FC = () => {
    const [selectedCenter, setSelectedCenter] = useState<string>("");
    const [selectedNumber, setSelectedNumber] = useState<string>("");
    const [formSubmit, setFormSubmit] = useState<FormData>({
        puccCenterCode: "WB0310155",
        puccAuthName: "DEMO PUC CENTER",
        address1: "ABC, DFG",
        validFrom: "2024-05-22",
        validTo: "2024-05-22",
        reason: ""
    });

    const handleCenterChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        const val = e.target.value;
        setSelectedCenter(val);
        setSelectedNumber("");
        

        setFormSubmit(prev => ({ ...prev, puccCenterCode: val }));
    };

    const handleNumberChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        setSelectedNumber(e.target.value);
    };


    const handleReasonChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
        setFormSubmit(prev => ({ ...prev, reason: e.target.value }));
    };

    const handleReset = () => {
        setFormSubmit(prev => ({ ...prev, reason: "" }));
    };

    const handleSubmit = (e: React.SyntheticEvent) => {
        e.preventDefault();
        const payload = {
            ...formSubmit,
            selectedMobileNumber: selectedNumber
        };

        CenterMobileConfigurationApprovalService(payload);
        
    };

    return (
        <div className="container mt-4" id="card_comp">
            <div className="bg-white p-4 rounded-3 shadow-sm border mb-4">
                <h4 className="mb-4 pb-2 border-bottom" id="issuePUCcol">
                    <strong>Issue of PUCC Mobile Data Center Reset Location Configuration</strong>
                </h4>
                
                {/* First Dropdown */}
                <div className="mb-3">
                    <label className="form-label">PUCC Center Code <span className="text-danger">*</span></label>
                    <select 
                        className="form-select" 
                        value={selectedCenter} 
                        onChange={handleCenterChange}
                    >
                        <option value="">Select PUC Center</option>
                        <option value="WB0310155">WB0310155</option>
                    </select>
                </div>

                {/* Second Dropdown */}
                {selectedCenter !== "" && (
                    <div className="mb-4">
                        <label className="form-label">Existing Mobile Number List <span className="text-danger">*</span></label>
                        <select 
                            className="form-select" 
                            value={selectedNumber}
                            onChange={handleNumberChange}
                        >
                            <option value="">Choose an option...</option>
                            <option value="9999999999">9999999999</option>
                        </select>
                    </div>
                )}

                {/* Details Grid & Form Submission */}
                {selectedNumber !== "" && (
                    <form onSubmit={handleSubmit} className="mt-4 pt-3 border-top">
                        <div className="row g-3">
                            
                            <div className="col-12 col-md-6">
                                <label className="form-label fw-bold">PUCC Center Code</label>
                                <input type="text" className="form-control bg-light" value={formSubmit.puccCenterCode} disabled />
                            </div>
                            
                            <div className="col-12 col-md-6">
                                <label className="form-label fw-bold">PUCC Authorised Name</label>
                                <input type="text" className="form-control bg-light" value={formSubmit.puccAuthName} disabled />
                            </div>
                            
                            <div className="col-12 col-md-6">
                                <label className="form-label fw-bold">Address 1</label>
                                <input type="text" className="form-control bg-light" value={formSubmit.address1} disabled />
                            </div>
                            
                            <div className="col-12 col-md-6"></div> {/* Empty space for layout balance if needed */}

                            <div className="col-12 col-md-6">
                                <label className="form-label fw-bold">Existing Center Validity From <span className="text-danger">*</span></label>
                                <input type="date" className="form-control bg-light" value={formSubmit.validFrom} disabled />
                            </div>
                            
                            <div className="col-12 col-md-6">
                                <label className="form-label fw-bold">Existing Center Validity To <span className="text-danger">*</span></label>
                                <input type="date" className="form-control bg-light" value={formSubmit.validTo} disabled />
                            </div>
                            
                            <div className="col-12">
                                <label className="form-label fw-bold">Reason <span className="text-danger">*</span></label>
                                <textarea 
                                    className="form-control" 
                                    placeholder="Enter reason for reset..." 
                                    rows={3}
                                    value={formSubmit.reason}
                                    onChange={handleReasonChange}
                                    required
                                ></textarea>
                            </div>

                        </div>
                        
                        {/* Action Buttons */}
                        <div className="d-flex justify-content-center gap-3 mt-4">
                            <button 
                                type="button" 
                                className="btn btn-sm btn-outline-secondary px-4"
                                onClick={handleReset}
                            >
                                Clear
                            </button>
                            <button 
                                type="submit" 
                                className="btn btn-sm btn-outline-secondary px-4"
                            >
                                Deactivate
                            </button>
                        </div>
                    </form>
                )}
            </div>
        </div>
    );
};

export default CenterMobileConfigurationApproval;