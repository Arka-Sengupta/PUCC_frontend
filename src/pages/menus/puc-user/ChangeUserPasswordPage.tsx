import "../../../assets/styles/dashboardmenu.css";
import React, { useState } from "react";
import Swal from "sweetalert2";
import { ChangePasswordService } from "../../../services/menu/User/ChangePasswordService";
const ChangeUserPasswordPage = () => {
    interface FormDataType {
        OldPassword: string;
        NewPassword: string;
        ConfirmPassword: string;
    }
    
    const [formData, setFormData] = useState<FormDataType>({
        OldPassword: "",
        NewPassword: "",
        ConfirmPassword: "",
    });

    const [errors, setErrors] = useState<Partial<Record<keyof FormDataType, string>>>({});

    const validateForm = (): boolean => {
        const currentErrors: Partial<Record<keyof FormDataType, string>> = {};
        let isValid = true;

        // Validate Old Password
        if (!formData.OldPassword.trim()) {
            currentErrors.OldPassword = "Old Password is required.";
            isValid = false;
        }

        // Validate New Password
        if (!formData.NewPassword.trim()) {
            currentErrors.NewPassword = "New password is required.";
            isValid = false;
        } else if (!/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/.test(formData.NewPassword)) {
            currentErrors.NewPassword = "Password must be at least 8 characters long and contain uppercase, lowercase, numbers, and special characters.";
            isValid = false;
        }

        // Validate Confirm Password
        if (!formData.ConfirmPassword.trim()) {
            currentErrors.ConfirmPassword = "You must re-enter your new password.";
            isValid = false;
        } else if (formData.NewPassword !== formData.ConfirmPassword) {
            currentErrors.ConfirmPassword = "Passwords do not match.";
            isValid = false;
        }

        // Update state with any errors found
        setErrors(currentErrors);
        return isValid;
    };

    const handleSubmit = (e: React.SyntheticEvent) => {
        e.preventDefault();
        
        // 1. Check form fields first
        if (!validateForm()) {
            Swal.fire({
                icon: "warning",
                title: "Validation Error",
                text: "Please fix the highlighted fields before submitting.",
                confirmButtonColor: "#198754",
            });
            return;
        }

        
        ChangePasswordService(formData);

        // 3. Success
        Swal.fire({
            icon: "success",
            title: "Success",
            text: "Your Password has been updated!",
            confirmButtonColor: "#198754",
        });
        
        // Clear form after successful submit
        handleReset();
    };

    const handleReset = (): void => {
        setFormData({
            OldPassword: "",
            NewPassword: "",
            ConfirmPassword: "",
        });
        setErrors({});
    };

    const labelStyle = { width: "180px", textAlign: "right" as const };
    const inputStyle = { width: "350px" };

    return (
        <div className="container mt-4" id="card_comp">
            <h4 className="mb-4" id="issuePUCcol">
                <strong>Change Password</strong>
            </h4>
            
            <form className="d-flex flex-column align-items-center mb-3" onSubmit={handleSubmit}>
                
                {/* Old Password */}
                <div className="d-flex align-items-center mb-1">
                    <label className="me-3 mb-0" style={labelStyle}>
                        Old Password <span className="text-danger">*</span>
                    </label>
                    <div style={inputStyle}>
                        <input
                            type="password"
                            className={`form-control ${errors.OldPassword ? 'is-invalid' : ''}`}
                            placeholder="Enter Old Password"
                            value={formData.OldPassword}
                            onChange={(e) => {
                                setFormData({ ...formData, OldPassword: e.target.value });
                                if (errors.OldPassword) setErrors({ ...errors, OldPassword: "" });
                            }}
                        />
                    </div>
                </div>
                {errors.OldPassword && (
                    <div className="text-danger text-start mb-3" style={{ width: "530px", paddingLeft: "195px", fontSize: "0.875rem" }}>
                        {errors.OldPassword}
                    </div>
                )}
                {!errors.OldPassword && <div className="mb-3"></div>}
                
                {/* New Password */}
                <div className="d-flex align-items-center mb-1">
                    <label className="me-3 mb-0" style={labelStyle}>
                        New Password <span className="text-danger">*</span>
                    </label>
                    <div style={inputStyle}>
                        <input
                            type="password"
                            className={`form-control ${errors.NewPassword ? 'is-invalid' : ''}`}
                            placeholder="Enter New Password"
                            value={formData.NewPassword}
                            onChange={(e) => {
                                setFormData({ ...formData, NewPassword: e.target.value });
                                if (errors.NewPassword) setErrors({ ...errors, NewPassword: "" });
                            }}
                        />
                    </div>
                </div>
                {errors.NewPassword && (
                    <div className="text-danger text-start mb-3" style={{ width: "530px", paddingLeft: "195px", fontSize: "0.875rem" }}>
                        {errors.NewPassword}
                    </div>
                )}
                {!errors.NewPassword && <div className="mb-3"></div>}
                
                {/* Confirm Password Check */}
                <div className="d-flex align-items-center mb-1">
                    <label className="me-3 mb-0" style={labelStyle}>
                        Re-enter New Password <span className="text-danger">*</span>
                    </label>
                    <div style={inputStyle}>
                        <input
                            type="password"
                            className={`form-control ${errors.ConfirmPassword ? 'is-invalid' : ''}`}
                            placeholder="Re-enter New Password"
                            value={formData.ConfirmPassword}
                            onChange={(e) => {
                                setFormData({ ...formData, ConfirmPassword: e.target.value });
                                if (errors.ConfirmPassword) setErrors({ ...errors, ConfirmPassword: "" });
                            }}
                        />
                    </div>
                </div>
                {errors.ConfirmPassword && (
                    <div className="text-danger text-start mb-3" style={{ width: "530px", paddingLeft: "195px", fontSize: "0.875rem" }}>
                        {errors.ConfirmPassword}
                    </div>
                )}
                {!errors.ConfirmPassword && <div className="mb-3"></div>}
                
                <div className="d-flex flex-row gap-5 mt-4">
                    <button type="submit" className="btn btn-outline-success px-4">
                        Save
                    </button>   
                    
                    <button type="button" className="btn btn-outline-danger px-4" onClick={handleReset}>
                        Cancel
                    </button>  
                </div>               
            </form>
        </div>
    );
};

export default ChangeUserPasswordPage;