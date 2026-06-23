import React, { useState } from "react";
import EditPUCUserService from "../../../services/menu/User/EditPUCUserService";
interface FormData {
    puccCenterCode: string;
    puccUserName:string;
    puccCenterName: string;
    address1: string;
    address2: string;
    pin: string;
    AuthPersonName: string;
    MobNo: string;
    OffNo: string;
    EmailID: string;
}

const EditPUCUser: React.FC = () => {
    const [selectedCenter, setSelectedCenter] = useState<string>("");
    const [formSubmit, setFormSubmit] = useState<FormData>({
        puccCenterCode: "WB0310155",
        puccUserName: "DEMOPUCCENTER",
        puccCenterName: "ABCDFG",
        address1: "ABC DEF",
        address2: "GHI JKL",
        pin: "700125",
        AuthPersonName: "XYZ",
        MobNo: "9999999999",
        OffNo: "",
        EmailID: "ABC@mail.com",
    });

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
        puccCenterCode: selectedCenter,
        puccUserName: "DEMOPUCCENTER",
        puccCenterName: "ABCDFG",
        address1: "ABC DEF",
        address2: "GHI JKL",
        pin: "700125",
        AuthPersonName: "XYZ",
        MobNo: "9999999999",
        OffNo: "",
        EmailID: "ABC@mail.com",
    });
};

    const handleSubmit = (e: React.SyntheticEvent) => {
        e.preventDefault();
        const payload = {
            ...formSubmit,
        };

        EditPUCUserService(payload);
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
                            
                            <div className="col-12 col-md-6">
                                <label className="form-label fw-bold">User Name <span className="text-danger">*</span></label>
                                <input type="text" className="form-control " value={formSubmit.puccUserName} disabled />
                            </div>
                            <div className="col-12 col-md-6">
                                <label className="form-label fw-bold">PUC Centre Name</label>
                                <input type="text" name="puccCenterName" className="form-control " onChange={handleChange} value={formSubmit.puccCenterName}  />
                            </div>
                            
                            <div className="col-12 col-md-6">
                                <label className="form-label fw-bold">Current Address 1</label>
                                <input type="text" name="address1" className="form-control " onChange={handleChange} value={formSubmit.address1}  />
                            </div>
                            
                            <div className="col-12 col-md-6">
                                <label className="form-label fw-bold">Current Address 2</label>
                                <input type="text" name="address2" className="form-control " onChange={handleChange} value={formSubmit.address2}  /> 
                            </div>

                            <div className="col-12 col-md-6">
                                <label className="form-label fw-bold">Current Address PIN Code</label>
                                <input type="text" name="pin" className="form-control " onChange={handleChange} value={formSubmit.pin}  />
                            </div>
                            
                            <div className="col-12 col-md-6">
                                <label className="form-label fw-bold">Authorised Person Name</label>
                                <input type="text" name="AuthPersonName" className="form-control " onChange={handleChange} value={formSubmit.AuthPersonName}  />
                            </div>
                            <div className="col-12 col-md-6">
                                <label className="form-label fw-bold">Mobile Number <span className="text-danger">*</span></label>
                                <input type="text" name="MobNo" className="form-control " onChange={handleChange} value={formSubmit.MobNo}  />
                            </div>
                            <div className="col-12 col-md-6">
                                <label className="form-label fw-bold">Office Number</label>
                                <input type="text" name="OffNo" className="form-control " onChange={handleChange} value={formSubmit.OffNo}  />
                            </div>
                            <div className="col-12 col-md-6">
                                <label className="form-label fw-bold">Email ID <span className="text-danger">*</span></label>
                                <input type="text" name="EmailID" className="form-control" onChange={handleChange} value={formSubmit.EmailID} />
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

export default EditPUCUser;