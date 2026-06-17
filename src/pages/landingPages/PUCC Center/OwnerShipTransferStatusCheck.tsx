import { useState } from "react";
import "../../../assets/styles/dashboardmenu.css"
import OwnershipTransferStatusDownload from "../../../services/menu/PUCC_center/OwnershipTransferStatusDownload";
interface FormDataTypes{
        centercode:string;
        centername:string;
        workplacechangeid:string;
        paymentStatus:string;
        docuploadstatus:string;
        siteverstatus:string;
        finalApproval:string;
    }
    const initialvalues:FormDataTypes = {
        centercode:"WB031412",
        centername:"ABCD",
        workplacechangeid:"WB26TABCD",
        paymentStatus:"pending Amount is Rs. 1040",
        docuploadstatus:"pending",
        siteverstatus:"pending",
        finalApproval:"pending"
    }
const OwnershipTransferStatusCheck = () =>{
    const [FormData,SetFormData] = useState<FormDataTypes>(initialvalues);
    const handleDownload = () =>{
        OwnershipTransferStatusDownload(FormData);
    }
    return(
            <div className="container mt-4" id="card_comp">
                <div className="bg-white p-4 rounded-3 shadow-sm border mb-4">
                    <h4 id="issuePUCcol" className="py-2 mb-4">
                        <strong>Transfer of Ownership Status Report</strong>
                    </h4>
                    {/* ROW 1 */}
                    <div className="row px-md-4 mb-3">
                        <div className="col-12 col-md-6 d-flex gap-2 mb-2 mb-md-0">
                            <p className="mb-0 fw-bold text-nowrap">
                                PUCC Center code
                            </p>
                            <p className="mb-0 text-break col-6">
                                {FormData.centercode}
                            </p>
                        </div>
                        <div className="col-12 col-md-6 d-flex gap-2">
                            <p className="mb-0 fw-bold text-nowrap">
                                PUCC Center Name
                            </p>
                            <p className="mb-0 text-break">
                                {FormData.centername}
                            </p>
                        </div>
                    </div>
                    {/* ROW 2 */}
                    <div className="row px-md-4 mb-3">
                        <div className="col-12 col-md-6 d-flex gap-2 mb-2 mb-md-0">
                            <p className="mb-0 fw-bold text-nowrap">
                                Work Place Change Application ID
                            </p>
                            <p className="mb-0 text-break">
                                {FormData.workplacechangeid}
                            </p>
                        </div>
                        <div className="col-12 col-md-6 d-flex gap-2">
                            <p className="mb-0 fw-bold text-nowrap">
                                Application Amount Payment Status
                            </p>
                            <p className="mb-0 text-break text-danger">
                                {FormData.paymentStatus}
                            </p>
                        </div>
                    </div>
                    {/* ROW 3 */}
                    <div className="row px-md-4 mb-3">
                        <div className="col-12 col-md-6 d-flex gap-2 mb-2 mb-md-0">
                            <p className="mb-0 fw-bold text-nowrap">
                                Document Upload Status
                            </p>
                            <p className="mb-0 text-break text-danger">
                                {FormData.docuploadstatus}
                            </p>
                        </div>
                        <div className="col-12 col-md-6 d-flex gap-2">
                            <p className="mb-0 fw-bold text-nowrap">
                                Site Verification Status
                            </p>
                            <p className="mb-0 text-break text-danger">
                                {FormData.siteverstatus}
                            </p>
                        </div>
                    </div>
                    {/* ROW 4 */}
                    <div className="row px-md-4 mb-3">
                        <div className="col-12 col-md-6 d-flex gap-2 mb-2 mb-md-0">
                            <p className="mb-0 fw-bold text-nowrap">
                                Approval Status
                            </p>
                            <p className="mb-0 text-break text-danger">
                                {FormData.finalApproval}
                            </p>
                        </div>
                    </div>
                    {/* ROW 5 */}
                    <div className="row px-md-4 mb-3">
                        <div className="col-12 col-md-6 d-flex gap-2 mb-2 mb-md-0">
                            <button className="btn btn-outline-secondary" onClick={handleDownload}>
                                Download Status
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        );
}
export default OwnershipTransferStatusCheck