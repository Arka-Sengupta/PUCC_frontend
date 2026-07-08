import React, { useState } from "react";
import "../../../assets/styles/dashboardmenu.css";

const CreateUserPage = () => {
    const [userType, setUserType] = useState<string>("");

    // Form States
    const [manufacturerName, setManufacturerName] = useState("aakash");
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
        setUserName("");
        setPassword("");
        setConfirmPassword("");
        setName("");
        setMobileNumber("");
        setEmail("");
    };

    return (
        <div className="container mt-4" id="card_comp">
            <div className="bg-white p-4 rounded-3 shadow-sm border mb-4">
                <h3 className="mb-4" id="issuePUCcol"><strong>Create User</strong></h3>

                <div className="mb-4 row align-items-center">
                    <div className="col-md-3">
                        <label className="fw-bold">User Type <span className="text-danger">*</span></label>
                    </div>
                    <div className="col-md-9">
                        <select
                            className="form-select"
                            onChange={handleUserTypeChange}
                            value={userType}
                        >
                            <option value="">Select User Type</option>
                            <option value="Manufacturer">Manufacturer</option>
                        </select>
                    </div>
                </div>
            </div>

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
            )}
        </div>
    );
};

export default CreateUserPage;
