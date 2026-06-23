import { useState } from "react";
import "../../../assets/styles/dashboardmenu.css"
import MachineAMCUpdateRequestService from "../../../services/menu/Machine/MachineAMCUpdateRequestService";
interface MachineFormData {
    PucCenterCode:string;
    AuthPerson:string;
    PucCenterName:string;
    PucCenterAdd:string;
    PucValidFrm:string;
    PUCValidUpto:string;
    MobNo:string;
    EmailID:string;
    AppMobNo:string;
    ManName:string;
    ModName:string;
    TypeAppCertNo:string;
    Sno:string;
    TypeAppAgencyName:string;
    TypeAppValidFrm:string;
    TypeAppValidUpto:string;
    ManYear:string;
    LamTestCap:string;
    RectoTypeAppNo:string;
    RectoDtls:string;
    BSNorms:string;
    BSNormsUptoDate:string;
    ExistingMachineAMCFrm:string;
    ExistingMachineAMCUpto:string;
    MachineAMCFrmDate:string;
    MachineAMCToDate:string;
    DocUpload:File | null;
}

const initialState:MachineFormData={
    PucCenterCode:"WB1234",
    AuthPerson:"ABCD",
    PucCenterName:"ASDF",
    PucCenterAdd:"QWER ASDF",
    PucValidFrm:"01/01/2026",
    PUCValidUpto:"01/01/2027",
    MobNo:"9999999999",
    EmailID:"ABCD@mail.com",
    AppMobNo:"8888888888",
    ManName:"XYZ",
    ModName:"Alpha",
    TypeAppCertNo:"WB01ABCD",
    Sno:"01",
    TypeAppAgencyName:"ARAI",
    TypeAppValidFrm:"02/02/2026",
    TypeAppValidUpto:"02/02/2027",
    ManYear:"2025",
    LamTestCap:"true",
    RectoTypeAppNo:"ABCD1234",
    BSNorms:"BSVI",
    BSNormsUptoDate:"05/05/2027",
    ExistingMachineAMCFrm:"05/05/2026",
    ExistingMachineAMCUpto:"05/05/2027",
    MachineAMCFrmDate:"",
    MachineAMCToDate:"",
    DocUpload:null,
    RectoDtls:"ASDF"
}
const MachineAMCUpdateRequest = () =>{
    const [formdata,setformdata] = useState<MachineFormData>(initialState);
    const handleChange = (e:React.ChangeEvent<HTMLInputElement>) =>{
        const {name,value} = e.target;
        setformdata(prevState => ({
        ...prevState,
        [name]: value
    }));}
    const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement   >) => {
            const file = event.target.files?.[0];
            const maxSize = 200 * 1024; // 200KB in bytes
    
            if (file) {
                if (file.size > maxSize) {
                    alert("File size exceeds 200KB. Please upload a smaller document.");
                    event.target.value = ""; // Clear UI input
                    setformdata((prev) => ({ ...prev, document: null })); // Clear state
                } else {
                    console.log("Valid file selected:", file.name);
                    setformdata((prev) => ({ ...prev, document: file }));
                }
            }
        };
        const resetform = () =>{
            setformdata(initialState);
            const fileInput = document.getElementById("doc_upload") as HTMLInputElement;
            if (fileInput) fileInput.value = "";
        }
        const handleSave = () =>{
            MachineAMCUpdateRequestService(formdata)
        }
return(
    <div className="container mt-4" id="card_comp">
        <div className="">
            <div className="bg-white p-4 rounded-3 shadow-sm border mb-4">
                <div className="mb-4">
                    <h4 id="issuePUCcol">
                        <strong>Machine AMC Request</strong>
                    </h4>
                </div>
                <div className="fw-bold text-center">
                    <h4><strong>EDIT MACHINE AMC DETAILS</strong></h4>
                </div>
                    {/* ROW 1 */}
                    <div className="row px-md-4 mb-3">
                        <div className="col-12 col-md-6 d-flex gap-2 mb-2 mb-md-0">
                            <p className="mb-0 fw-bold text-nowrap">
                                PUC Center Code
                            </p>
                            <p className="mb-0 text-break">
                                {formdata.PucCenterCode}
                            </p>
                        </div>
                        <div className="col-12 col-md-6 d-flex gap-2">
                            <p className="mb-0 fw-bold text-nowrap">
                                PUC Center Name
                            </p>
                            <p className="mb-0 text-break">
                                {formdata.PucCenterName}
                            </p>
                        </div>
                    </div>
                    {/* ROW 2 */}
                    <div className="row px-md-4 mb-3">
                        <div className="col-12 col-md-6 d-flex gap-2 mb-2 mb-md-0">
                            <p className="mb-0 fw-bold text-nowrap">
                                Authorised Person Name
                            </p>
                            <p className="mb-0 text-break">
                                {formdata.AuthPerson}
                            </p>
                        </div>
                        <div className="col-12 col-md-6 d-flex gap-2">
                            <p className="mb-0 fw-bold text-nowrap">
                                PUC Center Address
                            </p>
                            <p className="mb-0 text-break">
                                {formdata.PucCenterAdd}
                            </p>
                        </div>
                    </div>
                    {/* ROW 3 */}
                    <div className="row px-md-4 mb-3">
                        <div className="col-12 col-md-6 d-flex gap-2 mb-2 mb-md-0">
                            <p className="mb-0 fw-bold text-nowrap">
                                PUC Validity From
                            </p>
                            <p className="mb-0 text-break">
                                {formdata.PucValidFrm}
                            </p>
                        </div>
                        <div className="col-12 col-md-6 d-flex gap-2">
                            <p className="mb-0 fw-bold text-nowrap">
                                PUC Validity Upto
                            </p>
                            <p className="mb-0 text-break">
                                {formdata.TypeAppValidUpto}
                            </p>
                        </div>
                    </div>
                    {/* ROW 4 */}
                        <div className="row px-md-4 mb-3">
                        <div className="col-12 col-md-6 d-flex gap-2 mb-2 mb-md-0">
                            <p className="mb-0 fw-bold text-nowrap">
                                Mobile No.
                            </p>
                            <p className="mb-0 text-break">
                                {formdata.MobNo}
                            </p>
                        </div>
                        <div className="col-12 col-md-6 d-flex gap-2">
                            <p className="mb-0 fw-bold text-nowrap">
                                Email ID
                            </p>
                            <p className="mb-0 text-break">
                                {formdata.EmailID}
                            </p>
                        </div>
                        </div>
                        {/* ROW 5 */}
                        <div className="row px-md-4 mb-3">
                        <div className="col-12 col-md-6 d-flex gap-2 mb-2 mb-md-0">
                            <p className="mb-0 fw-bold text-nowrap">
                                Applicant Mobile No.
                            </p>
                            <p className="mb-0 text-break">
                                {formdata.AppMobNo}
                            </p>
                        </div>
                    </div>
                    {/* ROW 6*/}
                    <div className="row px-md-4 mb-3">
                        <div className="col-12 col-md-6 d-flex gap-2 mb-2 mb-md-0">
                            <p className="mb-0 fw-bold text-nowrap">
                                Manufacturer Name
                            </p>
                            <p className="mb-0 text-break">
                                {formdata.ManName}
                            </p>
                        </div>
                        <div className="col-12 col-md-6 d-flex gap-2">
                            <p className="mb-0 fw-bold text-nowrap">
                                Model Name
                            </p>
                            <p className="mb-0 text-break">
                                {formdata.ModName}
                            </p>
                        </div>
                    </div>
                    {/* ROW 7*/}
                    <div className="row px-md-4 mb-3">
                        <div className="col-12 col-md-6 d-flex gap-2 mb-2 mb-md-0">
                            <p className="mb-0 fw-bold text-nowrap">
                                Type Approval Certificate Number
                            </p>
                            <p className="mb-0 text-break">
                                {formdata.TypeAppCertNo}
                            </p>
                        </div>
                        <div className="col-12 col-md-6 d-flex gap-2">
                            <p className="mb-0 fw-bold text-nowrap">
                                Serial Number
                            </p>
                            <p className="mb-0 text-break">
                                {formdata.Sno}
                            </p>
                        </div>
                    </div>
                    {/* ROW 8 */}
                    <div className="row px-md-4 mb-3">
                        <div className="col-12 col-md-6 d-flex gap-2 mb-2 mb-md-0">
                            <p className="mb-0 fw-bold text-nowrap">
                                Type Approval Agency Name
                            </p>
                            <p className="mb-0 text-break">
                                {formdata.TypeAppAgencyName}
                            </p>
                        </div>
                    </div>
                    {/* ROW 9 */}
                    <div className="row px-md-4 mb-3">
                        <div className="col-12 col-md-6 d-flex gap-2 mb-2 mb-md-0">
                            <p className="mb-0 fw-bold text-nowrap">
                                Type Approval Valid From
                            </p>
                            <p className="mb-0 text-break">
                                {formdata.TypeAppValidFrm}
                            </p>
                        </div>
                        <div className="col-12 col-md-6 d-flex gap-2">
                            <p className="mb-0 fw-bold text-nowrap">
                                Type Approval Valid Upto
                            </p>
                            <p className="mb-0 text-break">
                                {formdata.TypeAppValidUpto}
                            </p>
                        </div>
                    </div>
                    {/* ROW 10 */}
                    <div className="row px-md-4 mb-3">
                        <div className="col-12 col-md-6 d-flex gap-2 mb-2 mb-md-0">
                            <p className="mb-0 fw-bold text-nowrap">
                                Manufacturing Year
                            </p>
                            <p className="mb-0 text-break">
                                {formdata.ManYear}
                            </p>
                        </div>
                        <div className="col-12 col-md-6 d-flex gap-2">
                            <p className="mb-0 fw-bold text-nowrap">
                                Lambda Test Capability
                            </p>
                            <p className="mb-0 text-break">
                                {formdata.LamTestCap}
                            </p>
                        </div>
                    </div>
                    {/* ROW 11 */}
                    <div className="row px-md-4 mb-3">
                        <div className="col-12 col-md-6 d-flex gap-2 mb-2 mb-md-0">
                            <p className="mb-0 fw-bold text-nowrap">
                                Rectofication Details
                            </p>
                            <p className="mb-0 text-break">
                                {formdata.RectoDtls}
                            </p>
                        </div>
                        <div className="col-12 col-md-6 d-flex gap-2">
                            <p className="mb-0 fw-bold text-nowrap">
                                Rectofication Type Approval Number
                            </p>
                            <p className="mb-0 text-break">
                                {formdata.RectoTypeAppNo}
                            </p>
                        </div>
                    </div>
                    {/* ROW 12 */}
                    <div className="row px-md-4 mb-3">
                        <div className="col-12 col-md-6 d-flex gap-2 mb-2 mb-md-0">
                            <p className="mb-0 fw-bold text-nowrap">
                                BS Norms
                            </p>
                            <p className="mb-0 text-break">
                                {formdata.BSNorms}
                            </p>
                        </div>
                        <div className="col-12 col-md-6 d-flex gap-2">
                            <p className="mb-0 fw-bold text-nowrap">
                                BS Norms Upto Date
                            </p>
                            <p className="mb-0 text-break">
                                {formdata.BSNormsUptoDate}
                            </p>
                        </div>
                    </div>
                    {/* ROW 13 */}
                    <div className="row px-md-4 mb-3">
                        <div className="col-12 col-md-6 d-flex gap-2 mb-2 mb-md-0">
                            <p className="mb-0 fw-bold text-nowrap">
                                Existing Machine AMC From
                            </p>
                            <p className="mb-0 text-break">
                                {formdata.ExistingMachineAMCFrm}
                            </p>
                        </div>
                        <div className="col-12 col-md-6 d-flex gap-2">
                            <p className="mb-0 fw-bold text-nowrap">
                                Existing Machine AMC Upto
                            </p>
                            <p className="mb-0 text-break">
                                {formdata.ExistingMachineAMCUpto}
                            </p>
                        </div>
                    </div>
                    <div className="bg-white p-4 rounded-3 shadow-sm border mb-4">
                        <h5 id="issuePUCcol">
                            <strong>AMC Details</strong>
                        </h5>
                       {/* ROW 1 */}
                    <div className="row px-md-4 mb-3">
                        <div className="col-12 col-md-6 align-items-center d-flex gap-2 mb-2 mb-md-0">
                            <p className="mb-0 fw-bold text-nowrap">
                                Machine AMC From Date <span className="text-danger">*</span>
                            </p>
                            <input
                                type="date"
                                name="MachineAMCFrmDate"
                                className="form-control"
                                value={formdata.MachineAMCFrmDate}
                                onChange={handleChange}
                                placeholder="Enter AMC From Date.."
                            />
                        </div>
                        <div className="col-12 col-md-6 d-flex gap-2">
                            <p className="mb-0 fw-bold text-nowrap">
                                Machine AMC Upto Date <span className="text-danger">*</span>
                            </p>
                            <input
                                type="date"
                                name="MachineAMCToDate"
                                className="form-control"
                                value={formdata.MachineAMCToDate}
                                onChange={handleChange}
                                placeholder="Enter AMC To Date.."  
                            />
                        </div>
                    </div>
                    {/* ROW 2 */}
                    <div className="row px-md-4 mb-3">
                        <div className="col-12 col-md-6 d-flex align-items-center gap-3 mb-2 mb-md-0">
                            <p className="mb-0 fw-bold text-nowrap">
                                Document Upload <span className="text-danger">*</span>
                            </p>
                            <div className="flex-grow-1">
                                <input 
                                    type="file" 
                                    id="doc_upload"
                                    className="form-control" 
                                    onChange={handleFileUpload}
                                    accept=".pdf, .jpg, .jpeg, .png" 
                                />
                            </div>
                        </div>
                        
                        <div className="col-12 col-md-6 d-flex align-items-center gap-3">
                            <span className="text-muted" style={{ fontSize: "0.85rem" }}>
                                (Maximum file size: 200KB)
                            </span>
                        </div>
                    </div>
                    </div>
                    {/* Buttons */}
                    <div className="d-flex flex-row gap-3 justify-content-center">
                        <button className="btn btn-outline-secondary px-4" onClick={handleSave}>
                            Save
                        </button>
                        <button className="btn btn-outline-secondary px-4" onClick={resetform}>
                            Reset
                        </button>
                    </div>
            </div>
        </div>
    </div>
)
}
export default MachineAMCUpdateRequest;