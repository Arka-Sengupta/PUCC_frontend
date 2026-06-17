import { useState } from "react";
import "../../../assets/styles/dashboardmenu.css"
import OwnershipTransferDocUploadService from "../../../services/menu/PUCC_center/WorkPlaceChangeUploadDocService";
interface FormDataTypes{
    PucCenterName:string;
    Address1:string;
    State:string;
    Office:string
}
const initialState:FormDataTypes = {
    PucCenterName:"WB0101",
    Address1:"DEFG",
    State:"West Bengal",
    Office:"New Town",
}
const OwnershipTransferDocUpload = () =>{
    const [FormData,SetFormData] = useState<FormDataTypes>(initialState);
    const handleFileUpload = (event:React.ChangeEvent<HTMLInputElement>) =>{
        const file = event.target.files?.[0];
        const maxsize = 200*1024;
        if (file){
            if(file.size>maxsize){
                alert("File Size Extended 200KB");
                event.target.value="";
                SetFormData((prev)=>({ ...prev, document: null }));
            }else{
                console.log("file valid",file.name);
                SetFormData((prev) => ({ ...prev, document: file }));
            }
        }
    }
    const handleSubmit = () =>{
        OwnershipTransferDocUploadService(FormData);
    }
    return(
        <div className="container mt-4" id="card_comp">
            <div className="bg-white p-4 rounded-3 shadow-sm border mb-4">
                <h4 id="issuePUCcol" className="py-2 mb-4">
                    <strong>Upload Documents</strong>
                </h4>
                {/* ROW 1 */}
                <div className="row px-md-4 mb-3">
                    <div className="col-12 col-md-6 d-flex gap-2 mb-2 mb-md-0">
                        <p className="mb-0 fw-bold text-nowrap">
                            PUC Center Name
                        </p>
                        <p className="mb-0 text-break">
                            {FormData.PucCenterName}
                        </p>
                    </div>
                    <div className="col-12 col-md-6 d-flex gap-2">
                        <p className="mb-0 fw-bold text-nowrap">
                            Address 1
                        </p>
                        <p className="mb-0 text-break">
                            {FormData.Address1}
                        </p>
                    </div>
                </div>
                {/* ROW 2 */}
                <div className="row px-md-4 mb-3">
                    <div className="col-12 col-md-6 d-flex gap-2 mb-2 mb-md-0">
                        <p className="mb-0 fw-bold text-nowrap">
                            State
                        </p>
                        <p className="mb-0 text-break">
                            {FormData.State}
                        </p>
                    </div>
                    <div className="col-12 col-md-6 d-flex gap-2">
                        <p className="mb-0 fw-bold text-nowrap">
                            Office
                        </p>
                        <p className="mb-0 text-break">
                            {FormData.Office}
                        </p>
                    </div>
                </div>
                {/* ROW 3 */}
                <div className="row px-md-4 mb-3">
                    <div className="col-12 col-md-6 d-flex align-items-center gap-3 mb-2 mb-md-0">
                        <p className="mb-0 fw-bold text-nowrap">
                            Upload Document
                        </p>
                        <input 
                            type="file" 
                            id="doc_upload"
                            className="form-control" 
                            onChange={handleFileUpload}
                            accept=".pdf, .jpg, .jpeg, .png" 
                        />
                        <small className="text-muted">Max size 200KB</small>
                    </div>
                </div>
                <div className="d-flex flex-row justify-content-center text-center">
                    <button
                    className="btn btn-outline-secondary"
                    onClick={handleSubmit}
                    >
                        View / Modify Documents
                    </button>
                </div>
            </div>
        </div>
    );
}
export default OwnershipTransferDocUpload;