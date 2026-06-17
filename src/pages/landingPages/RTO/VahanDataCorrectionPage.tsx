import { vahanDataCorrectionService } from "../../../services/menu/RTO/vahanDataCorrectionService";
import { useState } from "react";
import "../../../assets/styles/dashboardmenu.css"
import Swal from "sweetalert2";
const VahanDataCorrectionPage = () =>{
    const labelStyle = { width: "180px", textAlign: "right" as const };
    const inputStyle = { width: "350px" };
    interface FormDataType{
        Vnum : string;
        vdatachgid : string
    }
    const [formData,setFormData] = useState<FormDataType>({
        Vnum:"",
        vdatachgid:""
    });
    const [errors,setErrors] = useState <Partial<Record<keyof FormDataType,string>>>({});
    const validateForm = ():boolean =>{
        const currentErrors: Partial<Record<keyof FormDataType,string>> = {};
        let isValid = true;
        if(!formData.Vnum.trim()){
            currentErrors.Vnum = "Vehicle Number is Required!";
            isValid = false;
        }else if(formData.Vnum.trim().length !==10){
            currentErrors.Vnum = "Vehicle Number should be exactly 10 characters!"
        }
        setErrors(currentErrors);
        return isValid;
    };
    const handleSubmit = (e: React.SyntheticEvent) =>{
        e.preventDefault();
        if(!validateForm()){
            return;
        }
        // API CALL HERE
        vahanDataCorrectionService(formData);

        Swal.fire({
            icon:"success",
            title:"success",
            text:"Vahan Data correction request has been submitted!",
            confirmButtonColor: "#198754",
        });

    }
return(
    <div id="card_comp" className="container mt-4">
        <h4 id="issuePUCcol" className="mb-4">
            <strong>Vahan Data Correction</strong>
        </h4>
        <form className="d-flex flex-column align-items-center mb-3" onSubmit={handleSubmit}>
            {/* VEHICLE NUMBER */}
            <div className="d-flex align-items-center mb-1">
                <label className="me-3 mb-2" style={labelStyle}>
                    Vehicle Number <span className="text-danger">*</span>
                </label>
                <input
                className="form-control mb-2"
                placeholder="Enter Vehicle Number.."
                style={inputStyle}
                value={formData.Vnum}
                onChange={(e)=>{
                    setFormData({ ...formData, Vnum: e.target.value.toUpperCase() });
                    if (errors.Vnum) setErrors({ ...errors, Vnum: "" });
                }}
                maxLength={10}
                />
            </div>
            {/* VAHAN DATA CHANGE ID */}
            <div className="d-flex align-items-center mb-1">
                <label className="me-3 mb-2" style={labelStyle}>
                    Vahan Data Change ID <span>:</span>
                </label>
                <select
                className="form-select"
                style={inputStyle}
                value={formData.vdatachgid}
                onChange={(e)=>setFormData({...formData,vdatachgid:e.target.value})}
                >
                    <option value="">Select</option>
                    <option value="norms">Vehicle Norms</option>
                </select>
            </div>
            {/* ERROR DISPLAY */}
            {
                errors.Vnum &&(
                    <div className="text-danger text-start mb-3" style={{ width: "530px", paddingLeft: "195px", fontSize: "0.875rem" }}>
                        {errors.Vnum}
                    </div>
                )
            }
            {!errors.Vnum && <div className="mb-3"></div>}

            <div className="mt-3">
                <button type="submit" className="btn btn-outline-secondary">
                save
                </button>
            </div>
        </form>
    </div>
);
}
export default VahanDataCorrectionPage;