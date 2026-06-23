import React, { useState } from "react";
import EditPUCCenterValidityService from "../../../services/menu/User/EditPUCCenterValidityService";
interface FormData {
    puccCenterCode: string;
    puccAuthName: string;
    puccMachineType: string;
    address1: string;
    ExistingCenterValidFrom: string;
    ExistingCenterValidTo: string;
    NewCenterValidFrom: string;
    NewCenterValidTo: string;
    Reason: string;
}

const EditPUCCenterValidity: React.FC = () => {
    const [selectedCenter, setSelectedCenter] = useState<string>("");
    const [formSubmit, setFormSubmit] = useState<FormData>({
        puccCenterCode: "WB0310155",
        puccAuthName: "DEMOPUCCENTER",
        puccMachineType: "Opacity Meter",
        address1: "ABC DEF",
        ExistingCenterValidFrom: "2026-01-01",
        ExistingCenterValidTo: "2027-01-01",
        NewCenterValidFrom: "2026-05-05",
        NewCenterValidTo: "2027-05-05",
        Reason:""
    });

    const handleReasonChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
        const {name, value} = e.target;
        setFormSubmit(prev =>({
            ...prev,
            [name]:value
        }))
    };
    const handleCenterChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        const val = e.target.value;
        setSelectedCenter(val);
        

        setFormSubmit(prev => ({ ...prev, puccCenterCode: val }));
    };
 
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) =>{
        const {name, value} = e.target;
        setFormSubmit(prev =>({
            ...prev,
            [name]:value
        }))
    }

    const handleReset = () => {
    setFormSubmit({
        puccCenterCode: "WB0310155",
        puccAuthName: "DEMOPUCCENTER",
        puccMachineType: "Opacity Meter",
        address1: "ABC DEF",
        ExistingCenterValidFrom: "2026-01-01",
        ExistingCenterValidTo: "2027-01-01",
        NewCenterValidFrom: "2026-05-05",
        NewCenterValidTo: "2027-05-05",
        Reason:""
    });
};

    const handleSubmit = (e: React.SyntheticEvent) => {
        e.preventDefault();
        const payload = {
            ...formSubmit,
        };

        EditPUCCenterValidityService(payload);
    };

    return (
        <div className="container mt-4" id="card_comp">
            <div className="bg-white p-4 rounded-3 shadow-sm border mb-4">
                <h4 className="mb-4 pb-2 border-bottom" id="issuePUCcol">
                    <strong>Edit User Details</strong>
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

                
                {/* inner modal */}
                {selectedCenter !== "" && (
                    <form onSubmit={handleSubmit} className="mt-4 pt-3 border-top">
                        <div className="row g-3">
                            
                            <div className="col-12 col-md-6 d-flex flex-row align-items-center gap-3">
                                <label className="form-label fw-bold">PUC Authorised Name </label>
                                <div className="mt-2">
                                    <p>{formSubmit.puccAuthName}</p>
                                </div>
                            </div>

                            <div className="col-12 col-md-6">
                            </div>
                            
                            <div className="col-12 col-md-6 d-flex flex-row align-items-center gap-3">
                                <label className="form-label fw-bold">PUC Machine Type </label>
                                <div className="mt-2">
                                    <p>{formSubmit.puccMachineType}</p>
                                </div>
                            </div>

                            <div className="col-12 col-md-6">
                            </div>
                            
                            <div className="col-12 col-md-6 d-flex flex-row align-items-center gap-3">
                                <label className="form-label fw-bold">Address 1 </label>
                                <div className="mt-2">
                                    <p>{formSubmit.address1}</p>
                                </div>
                            </div>

                            <div className="col-12 col-md-6">
                            </div>
                                                        
                            <div className="col-12 col-md-6">
                                <label className="form-label fw-bold">Existing Center Validity From <span className="text-danger">*</span></label>
                                <input type="date" name="ExistingCenterValidFrom" className="form-control " disabled value={formSubmit.ExistingCenterValidFrom}  /> 
                            </div>

                            <div className="col-12 col-md-6">
                                <label className="form-label fw-bold">Existing Center Validity To</label>
                                <input type="date" name="ExistingCenterValidTo" className="form-control " disabled value={formSubmit.ExistingCenterValidTo}  />
                            </div>
                            
                            <div className="col-12 col-md-6">
                                <label className="form-label fw-bold">New Center Validity From <span className="text-danger">*</span></label>
                                <input type="date" name="NewCenterValidFrom" className="form-control " onChange={handleChange} value={formSubmit.NewCenterValidFrom}  />
                            </div>
                            <div className="col-12 col-md-6">
                                <label className="form-label fw-bold"> New Center Validity To<span className="text-danger">*</span></label>
                                <input type="date" name="NewCenterValidTo" className="form-control " onChange={handleChange} value={formSubmit.NewCenterValidTo}  />
                            </div>
                            <div className="col-12">
                                <label className="form-label fw-bold">Reason <span className="text-danger">*</span></label>
                                <textarea 
                                    className="form-control" 
                                    placeholder="Enter reason ..." 
                                    rows={3}
                                    value={formSubmit.Reason}
                                    name="Reason"
                                    onChange={handleReasonChange}
                                    required
                                    maxLength={50}
                                ></textarea>
                            </div>
                        </div>
                        
                        {/* Action Buttons */}
                        <div className="d-flex justify-content-center gap-3 mt-4">
                            <button 
                                type="submit" 
                                className="btn btn-sm btn-outline-secondary px-4"
                            >
                                Update
                            </button>
                            <button 
                                type="button" 
                                className="btn btn-sm btn-outline-secondary px-4"
                                onClick={handleReset}
                            >
                                Reset
                            </button>
                        </div>
                    </form>
                )}
            </div>
        </div>
    );
};

export default EditPUCCenterValidity;