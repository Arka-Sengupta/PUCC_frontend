import "../../../assets/styles/dashboardmenu.css"
import { useState } from "react";
import Swal from "sweetalert2";
import { OnlinePuccVehicleOwnerPaymentService } from "../../../services/menu/Payments/OnlinePuccVehicleOwnerPaymentService";
const OnlineVehiclePaymentPage = () =>{
        // generate a 6-character random       string for     the captcha
        const generateCaptcha = (): string => Math.random().toString(36).substring(2, 8);
        
        const [captcha, setCaptcha] = useState<string>(generateCaptcha());
        const [captchaInput, setCaptchaInput] = useState<string>("");
    
        interface FormDataType {
           RegistrationNumber: string;
           
        }
        
        const [formData, setFormData] = useState<FormDataType>({
            RegistrationNumber: "",
            
        });

        const [errors, setErrors] = useState<Partial<Record<keyof FormDataType, string>>>({});
    
        const validateForm = (): boolean => {
            const currentErrors: Partial<Record<keyof FormDataType, string>> = {};
            let isValid = true;

            if (!formData.RegistrationNumber.trim()) {
                currentErrors.RegistrationNumber = "Registration Number is required.";
                isValid = false;
            }

            setErrors(currentErrors);
            return isValid;
        };
    
        const handleSubmit = (e: React.SyntheticEvent) => {
            e.preventDefault();

            if (!validateForm()) {
                Swal.fire({
                    icon: "warning",
                    title: "Validation Error",
                    text: "Please fix the highlighted fields before submitting.",
                    confirmButtonColor: "#198754",
                });
                return;
            }
            OnlinePuccVehicleOwnerPaymentService    (formData);
    
            // 2. check captcha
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

            Swal.fire({
                icon: "success",
                title: "Success",
                text: "Application details have been submitted successfully.",
                confirmButtonColor: "#198754",
            });

        };
    
        const handleReset = (): void => {
            setFormData({
                RegistrationNumber: "",
                
            });
            setCaptchaInput("");
            setCaptcha(generateCaptcha());
            setErrors({}); 
        };

        const labelStyle = { width: "140px", textAlign: "right" as const };
        const inputStyle = { width: "350px" };
    
        return (
            <div className="container mt-4" id="card_comp">
                <h4 className="mb-4" id="issuePUCcol">
                    <strong>Online Payment for PUCC certificate expiry (vehicle owner)</strong>
                </h4>
                
                <form className="d-flex flex-column align-items-center mb-3" onSubmit={handleSubmit}>

                    <div className="d-flex align-items-center mb-1">
                        <label className="me-3 mb-0" style={labelStyle}>
                            Registration Number <span className="text-danger">*</span>
                        </label>
                        <div style={inputStyle}>
                            <input
                                className={`form-control ${errors.RegistrationNumber ? 'is-invalid' : ''}`}
                                placeholder="Enter Registration Number"
                                value={formData.RegistrationNumber}
                                onChange={(e) => {
                                    setFormData({ ...formData, RegistrationNumber: e.target.value });
                                    if (errors.RegistrationNumber) setErrors({ ...errors, RegistrationNumber: "" });
                                }}
                            />
                        </div>
                    </div>
                    {errors.RegistrationNumber && (
                        <div className="text-danger text-start mb-3" style={{ width: "490px", paddingLeft: "155px", fontSize: "0.875rem" }}>
                            {errors.RegistrationNumber}
                        </div>
                    )}
                    {!errors.RegistrationNumber && <div className="mb-3"></div>}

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

                    <div className="d-flex flex-row gap-5 mt-3" >
                        <button type="submit" className="btn btn-outline-success">
                            View PUC Details
                        </button>   
                        
                        <button type="button" className="btn btn-outline-danger" onClick={handleReset}>
                            Reset Form
                        </button>  
                    </div>               
                </form>
            </div>
        );
}
export default OnlineVehiclePaymentPage