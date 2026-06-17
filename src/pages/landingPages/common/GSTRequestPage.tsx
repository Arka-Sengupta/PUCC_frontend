import { useState } from "react";
import "../../../assets/styles/dashboardmenu.css";
import Swal from "sweetalert2";
import { GSTRequestService } from "../../../services/menu/Common/GSTRequestPageService";

const GSTRequestPage = () => {

    const labelStyle = { width: "180px", textAlign: "right" as const };
    const inputStyle = { width: "350px" };
    
    interface FormDataType {
        PUCname:string;
        Address1:string;
        AuthPersonName:string;
        MobNum:string;
        EmailID:string;
        GSTNum: string;
    }
    
    const [formData, setFormData] = useState<FormDataType>({
        PUCname:"",
        Address1:"",
        AuthPersonName:"",
        MobNum:"",
        EmailID:"",
        GSTNum: ""
    });
    
    const [errors, setErrors] = useState<Partial<Record<keyof FormDataType, string>>>({});
    
    const validateForm = (): boolean => {
        const currentErrors: Partial<Record<keyof FormDataType, string>> = {};
        let isValid = true;
        
        if (!formData.GSTNum.trim()) {
            currentErrors.GSTNum = "GST Number is Required!";
            isValid = false;
        } else if (formData.GSTNum.trim().length !== 15) {
          
            currentErrors.GSTNum = "GST Number must be exactly 15 characters.";
            isValid = false;
        }

        setErrors(currentErrors);
        return isValid; 
    };

    const handleSubmit = (e: React.SyntheticEvent) => {
        e.preventDefault();
        
        if (!validateForm()) {
            return; 
        }

        GSTRequestService(formData);
        Swal.fire({
            icon: "success",
            title: "Success",
            text: "GST Details have been submitted!",
            confirmButtonColor: "#198754",
        });

        console.log("Submitted Data:", formData);
        
    };

    return (
        <div id="card_comp" className="container mt-4">
            <h4 className="mb-4" id="issuePUCcol">
                <strong>GST Details</strong>
            </h4>
            
            <form className="d-flex flex-column align-items-center mb-3" onSubmit={handleSubmit}>
                
                {/* CENTER NAME */}
                <div className="d-flex align-items-center mb-1">
                    <label className="me-3 mb-2" style={labelStyle}>
                        PUC Center Name <span className="text-danger">*</span>
                    </label>
                    <input 
                        placeholder="Enter PUC Center Name"
                        className="form-control mb-2"
                        style={inputStyle}
                        disabled
                        value={"ABC"} // to be replaced by sessionStorage
                    />
                </div>
                
                {/* ADDRESS 1 */}
                <div className="d-flex align-items-center mb-1">
                    <label className="me-3 mb-2" style={labelStyle}>
                        Address 1 <span className="text-danger">*</span>
                    </label>
                    <input 
                        className="form-control mb-2"
                        style={inputStyle}
                        disabled
                        value={"ABC CDE"} // to be replaced by sessionStorage
                    />
                </div>
                
                {/* AUTHORISED PERSON NAME */}
                <div className="d-flex align-items-center mb-1">
                    <label className="me-3 mb-2" style={labelStyle}>
                        Authorised Person Name <span className="text-danger">*</span>
                    </label>
                    <input 
                        className="form-control mb-2"
                        style={inputStyle}
                        disabled
                        value={"XYZ"} // to be replaced by sessionStorage
                    />
                </div>
                
                {/* MOBILE NUMBER */}
                <div className="d-flex align-items-center mb-1">
                    <label className="me-3 mb-2" style={labelStyle}>
                        Mobile Number <span className="text-danger">*</span>
                    </label>
                    <input 
                        className="form-control mb-2"
                        style={inputStyle}
                        disabled
                        value={"9999999999"} // to be replaced by sessionStorage
                    />
                </div>
                
                {/* EMAIL ID */}
                <div className="d-flex align-items-center mb-1">
                    <label className="me-3 mb-2" style={labelStyle}>
                        Email ID <span className="text-danger">*</span>
                    </label>
                    <input 
                        className="form-control mb-2"
                        style={inputStyle}
                        disabled
                        value={"abc@mail.com"} // to be replaced by sessionStorage
                    />
                </div>
                
                {/* GST NO */}
                <div className="d-flex align-items-center mb-1">
                    <label className="me-3 mb-0" style={labelStyle}>
                        GST Number <span className="text-danger">*</span>
                    </label>
                    <div style={inputStyle}>
                        <input 
                            className={`form-control ${errors.GSTNum ? 'is-invalid' : ''}`}
                            placeholder="Enter 15-character GST Number"
                            maxLength={15}
                            value={formData.GSTNum}
                            onChange={(e) => {
                                
                                setFormData({ ...formData, GSTNum: e.target.value.toUpperCase() });
                                if (errors.GSTNum) setErrors({ ...errors, GSTNum: "" });
                            }}
                        />
                    </div>
                </div>
                
                {/* Error Message Display */}
                {errors.GSTNum && (
                    <div className="text-danger text-start mb-3" style={{ width: "530px", paddingLeft: "195px", fontSize: "0.875rem" }}>
                        {errors.GSTNum}
                    </div>
                )}
                {!errors.GSTNum && <div className="mb-3"></div>}

                {/* Submit Button */}
                <div className="mt-3">
                    <button type="submit" className="btn btn-outline-success px-4">
                        Save GST Certificate
                    </button>
                </div>
                
            </form>
        </div>
    );
};

export default GSTRequestPage;