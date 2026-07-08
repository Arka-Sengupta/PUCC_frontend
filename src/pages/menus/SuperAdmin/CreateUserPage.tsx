import React, { useState } from "react";
import "../../../assets/styles/dashboardmenu.css";

const CreateUserPageSA = () => {
    const [userType, setUserType] = useState<string>("");

    // Form States
    const [manufacturerName, setManufacturerName] = useState("aakash")
    const [typeApprovalAgency, setTypeApprovalAgency] = useState("");
    const [stateSelection, setStateSelection] = useState("");
    
    const [userName, setUserName] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [name, setName] = useState("");
    const [mobileNumber, setMobileNumber] = useState("");
    const [email, setEmail] = useState("");

    const handleUserTypeChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        setUserType(e.target.value);
    };

    const handleReset = () => {
        setUserType("");
        setManufacturerName("aakash");
        setTypeApprovalAgency("");
        setStateSelection("");
        setUserName("");
        setPassword("");
        setConfirmPassword("");
        setName("");
        setMobileNumber("");
        setEmail("");
    };

    const renderCommonFields = () => (
        <>
            <div className="row mb-3 align-items-center">
                <div className="col-md-3">
                    <label className="fw-bold">User Name <span className="text-danger">*</span></label>
                </div>
                <div className="col-md-9">
                    <input 
                        type="text" 
                        className="form-control" 
                        value={userName}
                        onChange={(e) => setUserName(e.target.value)}
                    />
                </div>
            </div>

            <div className="row mb-3 align-items-center">
                <div className="col-md-3">
                    <label className="fw-bold">Password <span className="text-danger">*</span></label>
                </div>
                <div className="col-md-9">
                    <input 
                        type="password" 
                        className="form-control" 
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                    />
                </div>
            </div>

            <div className="row mb-3 align-items-center">
                <div className="col-md-3">
                    <label className="fw-bold">Confirm Password <span className="text-danger">*</span></label>
                </div>
                <div className="col-md-9">
                    <input 
                        type="password" 
                        className="form-control"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                    />
                </div>
            </div>

            <div className="row mb-3 align-items-center">
                <div className="col-md-3">
                    <label className="fw-bold">Name <span className="text-danger">*</span></label>
                </div>
                <div className="col-md-9">
                    <input 
                        type="text" 
                        className="form-control" 
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                    />
                </div>
            </div>

            <div className="row mb-3 align-items-center">
                <div className="col-md-3">
                    <label className="fw-bold">Mobile Number <span className="text-danger">*</span></label>
                </div>
                <div className="col-md-9">
                    <input 
                        type="text" 
                        className="form-control" 
                        value={mobileNumber}
                        onChange={(e) => setMobileNumber(e.target.value)}
                    />
                </div>
            </div>

            <div className="row mb-3 align-items-center">
                <div className="col-md-3">
                    <label className="fw-bold">Email id <span className="text-danger">*</span></label>
                </div>
                <div className="col-md-9">
                    <input 
                        type="email" 
                        className="form-control" 
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />
                </div>
            </div>
        </>
    );

    const renderButtons = () => (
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
    );

    return (
        <div className="container mt-4" id="card_comp">
            <div className="bg-white p-4 rounded-3 shadow-sm border mb-4">
                <h3 className="mb-4" id="issuePUCcol"><strong>Create User</strong></h3>

                
            </div>

            {userType === "ReportAdmin" && (
                <div className="bg-white p-4 rounded-3 shadow-sm border mb-4">
                    <form>
                        {renderCommonFields()}
                        {renderButtons()}
                    </form>
                </div>
            )}

            {userType === "PCBUser" && (
                <div className="bg-white p-4 rounded-3 shadow-sm border mb-4">
                    <form>
                        <div className="row mb-3 align-items-center">
                            <div className="col-md-3">
                                <label className="fw-bold">Type Approval Agency <span className="text-danger">*</span></label>
                            </div>
                            <div className="col-md-9">
                                <select 
                                    className="form-select"
                                    value={typeApprovalAgency}
                                    onChange={(e) => setTypeApprovalAgency(e.target.value)}
                                >
                                    <option value="">Select type Approving Agency</option>
                                    <option value="ARAI">ARAI</option>
                                    <option value="ICAT">ICAT</option>
                                </select>
                            </div>
                        </div>
                        {renderCommonFields()}
                        {renderButtons()}
                    </form>
                </div>
            )}

            {userType === "StateAdmin" && (
                <div className="bg-white p-4 rounded-3 shadow-sm border mb-4">
                    <form>
                        <div className="row mb-3 align-items-center">
                            <div className="col-md-3">
                                <label className="fw-bold">State <span className="text-danger">*</span></label>
                            </div>
                            <div className="col-md-9">
                                <select 
                                    className="form-select"
                                    value={stateSelection}
                                    onChange={(e) => setStateSelection(e.target.value)}
                                >
                                    <option value="">Select State</option>
                                    <option value="MH">Maharashtra</option>
                                    <option value="DL">Delhi</option>
                                </select>
                            </div>
                        </div>
                        {renderButtons()}
                    </form>
                </div>
            )}

            {userType === "StateAdministrator" && (
                <div className="bg-white p-4 rounded-3 shadow-sm border mb-4">
                    <form>
                        <div className="row mb-3 align-items-center">
                            <div className="col-md-3">
                                <label className="fw-bold">State <span className="text-danger">*</span></label>
                            </div>
                            <div className="col-md-9">
                                <select 
                                    className="form-select"
                                    value={stateSelection}
                                    onChange={(e) => setStateSelection(e.target.value)}
                                >
                                    <option value="">Select State</option>
                                    <option value="MH">Maharashtra</option>
                                    <option value="DL">Delhi</option>
                                </select>
                            </div>
                        </div>
                        {renderButtons()}
                    </form>
                </div>
            )}

            {userType === "Manufacturer" && (
                <div className="bg-white p-4 rounded-3 shadow-sm border mb-4">
                    <form>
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
                                    <option value="aakash">aakash</option>
                                    <option value="aerosmartelec">aerosmart electronics</option>
                                </select>
                            </div>
                        </div>
                        {renderCommonFields()}
                        {renderButtons()}
                    </form>
                </div>
            )}

            {userType === "SuperAdmin" && (
                <div className="bg-white p-4 rounded-3 shadow-sm border mb-4">
                    <form>
                        {renderCommonFields()}
                        {renderButtons()}
                    </form>
                </div>
            )}

            {userType === "OEMUser" && (
                <div className="bg-white p-4 rounded-3 shadow-sm border mb-4">
                    <form>
                               <div className="row mb-3 align-items-center">
                            <div className="col-md-3">
                                <label className="fw-bold">State <span className="text-danger">*</span></label>
                            </div>
                            <div className="col-md-9">
                                <select 
                                    className="form-select"
                                    value={stateSelection}
                                    onChange={(e) => setStateSelection(e.target.value)}
                                >
                                    <option value="">Select State</option>
                                    <option value="MH">Maharashtra</option>
                                    <option value="DL">Delhi</option>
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
                                    <option value="aakash">aakash</option>
                                    <option value="aerosmartelec">aerosmart electronics</option>
                                </select>
                            </div>
                        </div>
                        {renderCommonFields()}
                        {renderButtons()}
                    </form>
                </div>
            )}

            {userType === "PortalAdmin" && (
                <div className="bg-white p-4 rounded-3 shadow-sm border mb-4">
                    <form>
                        {renderCommonFields()}
                        {renderButtons()}

                    </form>
                </div>
            )}
            {userType==="PortalAdmin" &&(
                <div className="bg-white p-4 rounded-3 shadow-sm border mb-4">
                    <form>

                    </form>
                </div>
            )}
            {userType==="PortalAdmin" &&(
                <div className="bg-white p-4 rounded-3 shadow-sm border mb-4">
                    <form>
                    </form>
                </div>
            )}
        </div>
    );
};

export default CreateUserPageSA;
