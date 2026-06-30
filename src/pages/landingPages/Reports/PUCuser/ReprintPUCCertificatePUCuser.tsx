import { useState } from "react";
import "../../../../assets/styles/dashboardmenu.css"
import ReprintPUCCertificateService from "../../../../services/menu/Reports/ReprintPUCCertificateService";
import Swal from "sweetalert2";
const ReprintPUCCertificate = () =>{
    const labelStyle = { width: "140px", textAlign: "right" as const };
    const inputStyle = { width: "350px" };
    interface FormDataType{
        Vnum :string
    }
    const [formData,setformData] = useState<FormDataType>({
        Vnum:""
    });
    const [errors, setErrors] = useState<Partial<Record<keyof FormDataType, string>>>({});//state to track errrors
    const validateForm = (): boolean => {
        const currentErrors: Partial<Record<keyof FormDataType, string>> = {};
        let isValid = true;

        // Validate PUC code
        if (!formData.Vnum.trim()) {
            currentErrors.Vnum = "Vehicle Number is required.";
            isValid = false;
        }
       // Update state with any errors found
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
            //API CALL
            ReprintPUCCertificateService(formData)

            Swal.fire({
                icon: "success",
                title: "Success",
                text: "vehicle number have been submitted successfully.",
                confirmButtonColor: "#198754",
            });
        };
    return(
        <div id="card_comp" className="container mt-4">
            <h4 id="issuePUCcol" className="mb-4">
                <strong>Reprint PUC Certificate</strong>
            </h4>
            <form className="d-flex flex-column align-items-center mb-3"
            onSubmit={handleSubmit}
            >
                <div className="d-flex align-items-center mb-3">
                    <label className="me-3 mb-0" style={labelStyle}>
                        Vehicle Number <span className="text-danger">*</span>
                    </label>
                
                <div style={inputStyle}>
                    <input
                        className="form-control"
                        placeholder="Enter Vehicle Number..."
                        value={formData.Vnum}
                        onChange={(e)=>{
                            setformData({ ...formData, Vnum: e.target.value });
                            if (errors.Vnum) setErrors({ ...errors, Vnum: "" });
                        }}
                    />
                </div>
                </div>
                {/* ERROR */}
                <div className="d-flex flex-row align-items-center justify-content-center">
                    <button
                    className="btn btn-sm btn-outline-secondary" 
                    type="submit"
                    >
                        PUC Details
                    </button>
                </div>
            </form>
        </div>
    );
}
export default ReprintPUCCertificate