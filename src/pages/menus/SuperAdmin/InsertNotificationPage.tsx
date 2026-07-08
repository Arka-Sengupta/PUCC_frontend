import { useEffect, useState } from "react";
import { getStates } from "../../../services/common/LocationService";
const InsertNotification = () =>{
const [States, setStates] = useState<string[]>([]);
useEffect(()=>{
    getStates().then(setStates);
},[]);
const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement   >) => {
            const file = event.target.files?.[0];
            const maxSize = 1 * 1024 * 1024; //1 MB 
    
            if (file) {
                if (file.size > maxSize) {
                    alert("File size exceeds 1MB. Please upload a smaller document.");
                    event.target.value = ""; // Clear UI input
                    
                } else {
                    console.log("Valid file selected:", file.name);
                    
                }
            }
        };
return(
    <div className="container" id="card_comp">
        <h4 className="mb-3" id="issuePUCcol">
            <strong>Insert Notification</strong>
        </h4>
        <div className="bg-white p-4 rounded-3 shadow-sm border mb-4">
            <div className="row mb-3 align-items-center">
                <div className="col-md-3">
                    <label className="fw-bold" htmlFor="statesel" style={{paddingLeft:"70%"}}>State <span className="text-danger">*</span></label>
                </div>
                <div className="col-md-9">
                    <select className="form-select" id="statesel" style={{maxWidth:"60%"}}>
                        <option value="">select state</option>
                        {States.map((state)=>(
                            <option value={state} key={state}>{state}</option>
                        ))};
                    </select>
                </div>
            </div>
            <div className="row mb-3 align-items-center">
                <div className="col-md-3">
                    <label className="fw-bold" htmlFor="noti" style={{paddingLeft:"62%"}}>Notification No. <span className="text-danger">*</span></label>
                </div>
                <div className="col-md-9">
                    <input type="text" className="form-control" id="noti" style={{maxWidth:"60%"}} />
                </div>
            </div>
            <div className="row mb-3 align-items-center">
                <div className="col-md-3">
                    <label className="fw-bold" htmlFor="notidate" style={{paddingLeft:"62%"}}>Notification Date <span className="text-danger">*</span></label>
                </div>
                <div className="col-md-9">
                    <input type="text" className="form-control" id="notidate" style={{maxWidth:"60%"}} />
                </div>
            </div>
            <div className="row mb-3 align-items-center">
                <div className="col-md-3">
                    <label className="fw-bold" htmlFor="notidesc" style={{paddingLeft:"62%"}}>Notification Description <span className="text-danger">*</span></label>
                </div>
                <div className="col-md-9">
                    <textarea name="" id="notidesc" rows={4} className="form-control" style={{maxWidth:"60%"}}></textarea>
                </div>
            </div>
            <div className="row mb-3 align-items-center">
                <div className="col-md-3">
                    <label className="fw-bold" htmlFor="notidate" style={{paddingLeft:"62%"}}>File Upload</label>
                </div>
                <div className="col-md-9 d-flex flex-row align-items-center gap-3">
                    <input type="file" className="form-control" id="notidate" style={{maxWidth:"60%"}} onChange={handleFileUpload} accept=".pdf,.jpg,.jpeg,.png,.webp"/>
                    <small>Maximum file size is 1MB</small>
                </div>
            </div>
            <div className="d-flex flex-row justify-content-center text-center align-items-center gap-2">
                <button className="btn btn-sm btn-outline-secondary">Save Notification</button>
                <button className="btn btn-sm btn-outline-secondary">Reset</button>
            </div>
        </div>
    </div>
);
}
export default InsertNotification;