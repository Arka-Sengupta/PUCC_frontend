import "../../../assets/styles/dashboardmenu.css";
import { useState } from "react";
import Swal from "sweetalert2";
import { ApplicationService } from "../../../services/menu/Common/ApplicationSlipService";

const ApplicationSlipPage = () => {
    // Generate a 6-character random string for the captcha
    const generateCaptcha = (): string => Math.random().toString(36).substring(2, 8);
    
    const [captcha, setCaptcha] = useState<string>(generateCaptcha());
    const [captchaInput, setCaptchaInput] = useState<string>("");

    interface FormDataType {
       ApplicationId: string;
       MobileNumber: string;
    }
    
    const [formData, setFormData] = useState<FormDataType>({
        ApplicationId: "",
        MobileNumber: "",
    });

    // State to track and display field-specific validation errors
    const [errors, setErrors] = useState<Partial<Record<keyof FormDataType, string>>>({});

    const validateForm = (): boolean => {
        const currentErrors: Partial<Record<keyof FormDataType, string>> = {};
        let isValid = true;

        // Validate Application ID
        if (!formData.ApplicationId.trim()) {
            currentErrors.ApplicationId = "Application ID is required.";
            isValid = false;
        }

        // Validate Mobile Number
        if (!formData.MobileNumber.trim()) {
            currentErrors.MobileNumber = "Mobile number is required.";
            isValid = false;
        } else if (!/^\d{9,10}$/.test(formData.MobileNumber)) {
            currentErrors.MobileNumber = "Enter a valid 9 to 10 digit mobile number.";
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
        ApplicationService(formData);

        // 2. Check Captcha
        if (captchaInput !== captcha) {
            Swal.fire({
                icon: "error", 
                title: "Incorrect Captcha",
                text: "Please try again.",
                confirmButtonColor: "#dc3545",
            });
            setCaptcha(generateCaptcha());
            setCaptchaInput("");
            return;
        }

        // 3. Success
        Swal.fire({
            icon: "success",
            title: "Success",
            text: "Application details have been submitted successfully.",
            confirmButtonColor: "#198754",
        });
        
        // Optional: clear form after successful submit
        // handleReset();
    };

    const handleReset = (): void => {
        setFormData({
            ApplicationId: "",
            MobileNumber: "",
        });
        setCaptchaInput("");
        setCaptcha(generateCaptcha());
        setErrors({}); // Clear validation errors on reset
    };

    // Shared styling to guarantee uniform sizes and perfect centering
    const labelStyle = { width: "140px", textAlign: "right" as const };
    const inputStyle = { width: "350px" };

    return (
        <div className="container mt-4" id="card_comp">
            <h4 className="mb-4" id="issuePUCcol">
                <strong>Application Slip</strong>
            </h4>
            
            <form className="d-flex flex-column align-items-center mb-3" onSubmit={handleSubmit}>
                
                {/* Application ID */}
                <div className="d-flex align-items-center mb-1">
                    <label className="me-3 mb-0" style={labelStyle}>
                        Application ID <span className="text-danger">*</span>
                    </label>
                    <div style={inputStyle}>
                        <input
                            className={`form-control ${errors.ApplicationId ? 'is-invalid' : ''}`}
                            placeholder="Enter Application ID"
                            value={formData.ApplicationId}
                            onChange={(e) => {
                                setFormData({ ...formData, ApplicationId: e.target.value });
                                if (errors.ApplicationId) setErrors({ ...errors, ApplicationId: "" });
                            }}
                        />
                    </div>
                </div>
                {errors.ApplicationId && (
                    <div className="text-danger text-start mb-3" style={{ width: "490px", paddingLeft: "155px", fontSize: "0.875rem" }}>
                        {errors.ApplicationId}
                    </div>
                )}
                {!errors.ApplicationId && <div className="mb-3"></div>}
                
                {/* Mobile Number */}
                <div className="d-flex align-items-center mb-1">
                    <label className="me-3 mb-0" style={labelStyle}>
                        Mobile Number <span className="text-danger">*</span>
                    </label>
                    <div style={inputStyle}>
                        <input
                            className={`form-control ${errors.MobileNumber ? 'is-invalid' : ''}`}
                            placeholder="Enter Mobile Number"
                            value={formData.MobileNumber}
                            onChange={(e) => {
                                setFormData({ ...formData, MobileNumber: e.target.value });
                                if (errors.MobileNumber) setErrors({ ...errors, MobileNumber: "" });
                            }}
                        />
                    </div>
                </div>
                {errors.MobileNumber && (
                    <div className="text-danger text-start mb-3" style={{ width: "490px", paddingLeft: "155px", fontSize: "0.875rem" }}>
                        {errors.MobileNumber}
                    </div>
                )}
                {!errors.MobileNumber && <div className="mb-3"></div>}
                
                {/* Captcha Input */}
                <div className="d-flex align-items-center mb-3">
                    <label className="me-3 mb-0" style={labelStyle}>
                        Enter Captcha <span className="text-danger">*</span>
                    </label>
                    <div style={inputStyle}>
                        <input
                            type="text"
                            className="form-control"
                            placeholder="Enter captcha"
                            value={captchaInput}
                            onChange={(e) => setCaptchaInput(e.target.value)}
                            required
                        />
                    </div>
                </div>

                {/* Captcha Display & Refresh Button - Using mb-1 to keep spacing tight */}
                <div className="d-flex flex-column justify-content-center align-items-center mb-1">
                    <div className="me-3" style={labelStyle}></div>
                    
                    <div className=" d-flex flex-row align-items-center justify-content-center" style={inputStyle}>
                        <h3
                            className="mb-0 "
                            style={{
                                color: "#fff", 
                                textDecoration: "line-through", 
                                userSelect: "none",
                                backgroundColor: "black", 
                                borderRadius: "5px", 
                                width: "100px",
                                height: "30px", 
                                fontSize: "22px", 
                                textAlign: "center",
                                lineHeight: "30px",
                                marginRight: "10px"
                            }}
                        >
                            {captcha}
                            <br />
                        </h3>
                        <button 
                            type="button" 
                            className="btn btn-sm btn-secondary" 
                            onClick={() => setCaptcha(generateCaptcha())}
                        >
                            <i className="fa fa-refresh"></i> Refresh
                        </button>
                    </div>
                </div>
                
                {/* Buttons - Added mt-3 to control exact distance from captcha */}
                <div className="d-flex flex-row gap-5 mt-3" >
                    <button type="submit" className="btn btn-outline-success">
                        View Application Details
                    </button>   
                    
                    <button type="button" className="btn btn-outline-danger" onClick={handleReset}>
                        Reset Form
                    </button>  
                </div>               
            </form>
        </div>
    );
};

export default ApplicationSlipPage;