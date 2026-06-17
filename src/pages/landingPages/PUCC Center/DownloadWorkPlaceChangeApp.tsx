import { useState } from "react";
import DownloadWorkPlaceChangeService from "../../../services/menu/PUCC_center/DownloadWorkPlaceChangeService";
import "../../../assets/styles/dashboardmenu.css";
interface WorkPlaceChangeData {
    pucCenterCode:string;
    AuthPersonName:string;
    PucValidityForm:string;
    MobNo:string;
    ApplicantMobNo:string;
    PucCenterName:string;
    PucCenterAdd:string;
    PucValidUpto:string;
    EmailID:string;
    ManufactureDtls:string;
    AppCertNo:string;
    AppValidFrom:string;
    ManuYear:string;
    RectoficationDtls:string;
    BSNorm:string;
    ExistingMachineAMCFrm:string;
    ModelName:string;
    SerialNo:string;
    AppValidTo:string;
    LamTestCap:string;
    RectoficationTypeAppNo:string;
    BSNormToDate:string;
    ExistingMachineAmcUpto:string;
    Add1:string;
    Add2:string;
    PIN:string;
    rem:string;
}

const initialState:WorkPlaceChangeData={
    pucCenterCode: "WB0101",
    AuthPersonName: "Mitul Sharma",
    PucValidityForm: "2024-01-01", 
    MobNo: "9876543210",
    ApplicantMobNo: "9123456789",
    PucCenterName: "ABCD",
    PucCenterAdd: "123, Park Street, Kolkata",
    PucValidUpto: "2025-12-31",
    EmailID: "contact@abcdpuc.in",
    ManufactureDtls: "AVL India Pvt Ltd",
    AppCertNo: "APP-2024-8871",
    AppValidFrom: "2024-01-01",
    ManuYear: "2022",
    RectoficationDtls: "Annual sensor calibration completed",
    BSNorm: "BS-VI",
    ExistingMachineAMCFrm: "2024-03-01",
    ModelName: "AVL DiGas 444",
    SerialNo: "SN9876543",
    AppValidTo: "2025-12-31",
    LamTestCap: "Yes",
    RectoficationTypeAppNo: "REC-2024-009",
    BSNormToDate: "2030-12-31",
    ExistingMachineAmcUpto: "2025-02-28",
    Add1: "123, Park Street",
    Add2: "Near Park Hotel",
    PIN: "700016",
    rem: "Valid"
}
const DownloadWorkPlaceChangeApp = () =>{
    const [formData,setFormData] = useState<WorkPlaceChangeData>(initialState);

    const handleSubmit = () =>{
        DownloadWorkPlaceChangeService(formData)
    }
    return(
        <div className="container mt-4" id="card_comp">
            <div className="bg-white p-4 rounded-3 shadow-sm border mb-4">
                <h4 id="issuePUCcol" className="py-2 mb-4">
                    <strong>Download Work Place Change Application</strong>
                </h4>
                <div className="bg-white p-4 rounded-3 shadow-sm border mb-4">
                    <h5 id="issuePUCcol" className="py-2 mb-4 text-center">
                        <strong>PUC CENTER DETAILS</strong>
                    </h5>
                    {/* ROW 1 */}
                    <div className="row px-md-4 mb-3">
                        <div className="col-12 col-md-6 d-flex gap-2 mb-2 mb-md-0">
                            <p className="mb-0 fw-bold text-nowrap">
                                PUC Center Code
                            </p>
                            <p className="mb-0 text-break">
                                {formData.pucCenterCode}
                            </p>
                        </div>
                        <div className="col-12 col-md-6 d-flex gap-2">
                            <p className="mb-0 fw-bold text-nowrap">
                                PUC Center Name
                            </p>
                            <p className="mb-0 text-break">
                                {formData.PucCenterName}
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
                                {formData.AuthPersonName}
                            </p>
                        </div>
                        <div className="col-12 col-md-6 d-flex gap-2">
                            <p className="mb-0 fw-bold text-nowrap">
                                PUC Center Address
                            </p>
                            <p className="mb-0 text-break">
                                {formData.PucCenterAdd}
                            </p>
                        </div>
                    </div>
                    {/* ROW 3 */}
                    <div className="row px-md-4 mb-3">
                        <div className="col-12 col-md-6 d-flex gap-2 mb-2 mb-md-0">
                            <p className="mb-0 fw-bold text-nowrap">
                                PUC Valid From
                            </p>
                            <p className="mb-0 text-break">
                                {formData.PucValidityForm}
                            </p>
                        </div>
                        <div className="col-12 col-md-6 d-flex gap-2">
                            <p className="mb-0 fw-bold text-nowrap">
                                PUC Valid Upto
                            </p>
                            <p className="mb-0 text-break">
                                {formData.PucValidUpto}
                            </p>
                        </div>
                    </div>
                    {/* ROW 4 */}
                    <div className="row px-md-4 mb-3">
                        <div className="col-12 col-md-6 d-flex gap-2 mb-2 mb-md-0">
                            <p className="mb-0 fw-bold text-nowrap">
                                Mobile Number
                            </p>
                            <p className="mb-0 text-break">
                                {formData.MobNo}
                            </p>
                        </div>
                        <div className="col-12 col-md-6 d-flex gap-2">
                            <p className="mb-0 fw-bold text-nowrap">
                                Emaild ID
                            </p>
                            <p className="mb-0 text-break">
                                {formData.EmailID}
                            </p>
                        </div>
                    </div>
                    {/* ROW 5 */}
                    <div className="row px-md-4 mb-3">
                        <div className="col-12 col-md-6 d-flex gap-2 mb-2 mb-md-0">
                            <p className="mb-0 fw-bold text-nowrap">
                                Applicant Mobile Number
                            </p>
                            <p className="mb-0 text-break">
                                {formData.ApplicantMobNo}
                            </p>
                        </div>
                    </div>
                </div>
                <div className="bg-white p-4 rounded-3 shadow-sm border mb-4">
                    <h5 id="issuePUCcol" className="py-2 mb-4 text-center">
                        <strong>PUCC CENTER MACHINE DETAILS</strong>
                    </h5>
                    {/* ROW 1 */}
                    <div className="row px-md-4 mb-3">
                        <div className="col-12 col-md-6 d-flex gap-2 mb-2 mb-md-0">
                            <p className="mb-0 fw-bold text-nowrap">
                                Manufacturer Details
                            </p>
                            <p className="mb-0 text-break">
                                {formData.ManufactureDtls}
                            </p>
                        </div>
                        <div className="col-12 col-md-6 d-flex gap-2">
                            <p className="mb-0 fw-bold text-nowrap">
                                Model Name
                            </p>
                            <p className="mb-0 text-break">
                                {formData.ModelName}
                            </p>
                        </div>
                    </div>
                    {/* ROW 2 */}
                    <div className="row px-md-4 mb-3">
                        <div className="col-12 col-md-6 d-flex gap-2 mb-2 mb-md-0">
                            <p className="mb-0 fw-bold text-nowrap">
                                Approval Certification Number
                            </p>
                            <p className="mb-0 text-break">
                                {formData.AppCertNo}
                            </p>
                        </div>
                        <div className="col-12 col-md-6 d-flex gap-2">
                            <p className="mb-0 fw-bold text-nowrap">
                                Serial Number
                            </p>
                            <p className="mb-0 text-break">
                                {formData.SerialNo}
                            </p>
                        </div>
                    </div>
                    {/* ROW 3 */}
                    <div className="row px-md-4 mb-3">
                        <div className="col-12 col-md-6 d-flex gap-2 mb-2 mb-md-0">
                            <p className="mb-0 fw-bold text-nowrap">
                                Approval Valid From
                            </p>
                            <p className="mb-0 text-break">
                                {formData.AppValidFrom}
                            </p>
                        </div>
                        <div className="col-12 col-md-6 d-flex gap-2">
                            <p className="mb-0 fw-bold text-nowrap">
                                Approval Valid to
                            </p>
                            <p className="mb-0 text-break">
                                {formData.AppValidTo}
                            </p>
                        </div>
                    </div>
                    {/* ROW 4 */}
                    <div className="row px-md-4 mb-3">
                        <div className="col-12 col-md-6 d-flex gap-2 mb-2 mb-md-0">
                            <p className="mb-0 fw-bold text-nowrap">
                                Manufature Year
                            </p>
                            <p className="mb-0 text-break">
                                {formData.ManuYear}
                            </p>
                        </div>
                        <div className="col-12 col-md-6 d-flex gap-2">
                            <p className="mb-0 fw-bold text-nowrap">
                                Lambda Test Capability
                            </p>
                            <p className="mb-0 text-break">
                                {formData.LamTestCap}
                            </p>
                        </div>
                    </div>
                    {/* ROW 5 */}
                    <div className="row px-md-4 mb-3">
                        <div className="col-12 col-md-6 d-flex gap-2 mb-2 mb-md-0">
                            <p className="mb-0 fw-bold text-nowrap">
                                Rectofication Details
                            </p>
                            <p className="mb-0 text-break">
                                {formData.RectoficationDtls}
                            </p>
                        </div>
                        <div className="col-12 col-md-6 d-flex gap-2">
                            <p className="mb-0 fw-bold text-nowrap">
                                Rectofication Type Approval Number
                            </p>
                            <p className="mb-0 text-break">
                                {formData.RectoficationTypeAppNo}
                            </p>
                        </div>
                    </div>
                    {/* ROW 6 */}
                    <div className="row px-md-4 mb-3">
                        <div className="col-12 col-md-6 d-flex gap-2 mb-2 mb-md-0">
                            <p className="mb-0 fw-bold text-nowrap">
                                BS Norm
                            </p>
                            <p className="mb-0 text-break">
                                {formData.BSNorm}
                            </p>
                        </div>
                        <div className="col-12 col-md-6 d-flex gap-2">
                            <p className="mb-0 fw-bold text-nowrap">
                                BS Norm Upto Date
                            </p>
                            <p className="mb-0 text-break">
                                {formData.BSNormToDate}
                            </p>
                        </div>
                    </div>
                    {/* ROW 7 */}
                    <div className="row px-md-4 mb-3">
                        <div className="col-12 col-md-6 d-flex gap-2 mb-2 mb-md-0">
                            <p className="mb-0 fw-bold text-nowrap">
                                Existing AMC From
                            </p>
                            <p className="mb-0 text-break">
                                {formData.ExistingMachineAMCFrm}
                            </p>
                        </div>
                        <div className="col-12 col-md-6 d-flex gap-2">
                            <p className="mb-0 fw-bold text-nowrap">
                                Existing AMC Upto
                            </p>
                            <p className="mb-0 text-break">
                                {formData.ExistingMachineAmcUpto}
                            </p>
                        </div>
                    </div>
                </div>
                <div className="bg-white p-4 rounded-3 shadow-sm border mb-4">
                    <h5 id="issuePUCcol" className="py-2 mb-4 text-center">
                        <strong>WORK PLACE CHANGE DETAILS</strong>
                    </h5>
                    {/* ROW 1 */}
                    <div className="row px-md-4 mb-3">
                        <div className="col-12 col-md-6 d-flex gap-2 mb-2 mb-md-0">
                            <p className="mb-0 fw-bold text-nowrap">
                                Address 1
                            </p>
                            <p className="mb-0 text-break">
                                {formData.Add1}
                            </p>
                        </div>
                        <div className="col-12 col-md-6 d-flex gap-2">
                            <p className="mb-0 fw-bold text-nowrap">
                                Address 2
                            </p>
                            <p className="mb-0 text-break">
                                {formData.Add2}
                            </p>
                        </div>
                    </div>
                    {/* ROW 2 */}
                    <div className="row px-md-4 mb-3">
                        <div className="col-12 col-md-6 d-flex gap-2 mb-2 mb-md-0">
                            <p className="mb-0 fw-bold text-nowrap">
                                PIN Code
                            </p>
                            <p className="mb-0 text-break">
                                {formData.PIN}
                            </p>
                        </div>
                    </div>
                    {/* ROW 3 */}
                    <div className="row px-md-4 mb-3">
                        <div className="col-12 col-md-6 d-flex gap-2 mb-2 mb-md-0">
                            <p className="mb-0 fw-bold text-nowrap">
                                User Remarks
                            </p>
                            <p className="mb-0 text-break">
                                {formData.rem}
                            </p>
                        </div>
                    </div>
                    <div className="d-flex flex-row justify-content-center text-center">
                        <button
                            className="btn btn-outline-secondary"
                            onClick={handleSubmit}
                        >
                            Download 
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
export default DownloadWorkPlaceChangeApp