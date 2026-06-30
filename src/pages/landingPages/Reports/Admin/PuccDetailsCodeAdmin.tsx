import { useState } from "react";
import "../../../../assets/styles/dashboardmenu.css"
import pucDetailscodeServiceAdmin from "../../../../services/menu/Reports/PucDetailsCodeServiceAdmin";
import Swal from "sweetalert2";
const PuccDetailsCodeAdmin = () =>{
    const labelStyle = { width: "140px", textAlign: "right" as const };
    const inputStyle = { width: "350px" };
    interface FormDataType{
        PUCcode :string
    }
    const [formData,setformData] = useState<FormDataType>({
        PUCcode:""
    });
    const [errors, setErrors] = useState<Partial<Record<keyof FormDataType, string>>>({});//state to track errrors
    const validateForm = (): boolean => {
        const currentErrors: Partial<Record<keyof FormDataType, string>> = {};
        let isValid = true;

        // Validate PUC code
        if (!formData.PUCcode.trim()) {
            currentErrors.PUCcode = "Application ID is required.";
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
            pucDetailscodeServiceAdmin(formData)

            Swal.fire({
                icon: "success",
                title: "Success",
                text: "PUCC center code have been submitted successfully.",
                confirmButtonColor: "#198754",
            });
        };
    return(
        <div id="card_comp" className="container mt-4">
            <h4 id="issuePUCcol" className="mb-4">
                <strong>PUC Center Details</strong>
            </h4>
            <form className="d-flex flex-column align-items-center mb-3"
            onSubmit={handleSubmit}
            >
                <div className="d-flex align-items-center mb-3">
                    <label className="me-3 mb-0" style={labelStyle}>
                        PUC Center Code <span className="text-danger">*</span>
                    </label>
                
                <div style={inputStyle}>
                    <input
                        className="form-control"
                        placeholder="Enter PUC Center code..."
                        value={formData.PUCcode}
                        onChange={(e)=>{
                            setformData({ ...formData, PUCcode: e.target.value });
                            if (errors.PUCcode) setErrors({ ...errors, PUCcode: "" });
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
export default PuccDetailsCodeAdmin