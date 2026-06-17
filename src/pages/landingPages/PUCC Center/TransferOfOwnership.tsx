import { useState } from "react";
import "../../../assets/styles/dashboardmenu.css"
import TransferOfOwnerShipService from "../../../services/menu/PUCC_center/TransferOfOwnershipService";
interface TransferOfOwnershipDataType {
    pucCenterCode:string;
    AuthPersonName:string;
    newAuthPersonName:string;
    PucValidityFrom:string;
    MobNo:string;
    OfficeNo:string;
    newOfficeNo:string;
    NewMobNo:string;
    PucCenterName:string;
    PucCenterAdd:string;
    PucValidUpto:string;
    newEmailID:string;
    EmailID:string;
    remark:string;
}

const initialState:TransferOfOwnershipDataType={
    pucCenterCode:"WB0101",
    AuthPersonName:"Mitul Sharma",
    newAuthPersonName:"",
    PucValidityFrom:"2024-01-01",
    MobNo:"9999999999",
    OfficeNo:"9999999999",
    newOfficeNo:"",
    NewMobNo:"",
    PucCenterName:"XYZ",
    PucCenterAdd:"ABC, CDE",
    PucValidUpto:"2025-01-01",
    newEmailID:"",
    EmailID:"ABC@mail.com",
    remark:""
}
const TransferOfOwnership = () =>{
    const [FormData,setFormData] = useState<TransferOfOwnershipDataType>(initialState);
    const [charLength, setcharLength] = useState(250);
    const handleChange = (e: React.ChangeEvent<HTMLInputElement| HTMLTextAreaElement>) => {
            const { name, value} = e.target;
            if (name === "remark") {
                setcharLength(250 - value.length);
            }
            setFormData(prevState => ({
        ...prevState,
        [name]: value

        }))};
    const resetForm = () =>{
        setFormData(initialState);
        setcharLength(250);
    }
    const handleSave = () =>{
        TransferOfOwnerShipService(FormData)
    }
    return(
        <div className="container mt-4" id="card_comp">
            <div className="bg-white p-4 rounded-3 shadow-sm border mb-4">
                <h4 id="issuePUCcol" className="py-2 mb-4">
                    <strong>Transfer Of Ownership</strong>
                </h4>
                <div className="text-center mb-5">
                    <h5>WEST BENGAL MOTOR VEHICLES DEPARTMENT</h5>
                    <h5>TRANSFER OF OWNERSHIP</h5>
                </div>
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
                                PUC Center Address
                            </p>
                            <p className="mb-0 text-break">
                                {FormData.PucCenterAdd}
                            </p>
                        </div>
                    </div>
                {/* ROW 2 */}
                    <div className="row px-md-4 mb-3">
                        <div className="col-12 col-md-6 d-flex gap-2 mb-2 mb-md-0">
                            <p className="mb-0 fw-bold text-nowrap">
                                PUC Center Code
                            </p>
                            <p className="mb-0 text-break">
                                {FormData.pucCenterCode}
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
                                {FormData.PucValidityFrom}
                            </p>
                        </div>
                        <div className="col-12 col-md-6 d-flex gap-2">
                            <p className="mb-0 fw-bold text-nowrap">
                                PUC Validity Upto
                            </p>
                            <p className="mb-0 text-break">
                                {FormData.PucValidUpto}
                            </p>
                        </div>
                    </div>
                    {/* ROW 4 */}
                    <div className="row px-md-4 mb-3">
                        <div className="col-12 col-md-6 d-flex gap-2 mb-2 mb-md-0">
                            <p className="mb-0 fw-bold text-nowrap">
                                Authorised Person Name
                            </p>
                            <p className="mb-0 text-break">
                                {FormData.AuthPersonName}
                            </p>
                        </div>
                    </div>
                    {/* ROW 5 */}
                    <div className="row px-md-4 mb-3">
                        <div className="col-12 col-md-6 d-flex gap-2 mb-2 mb-md-0">
                            <p className="mb-0 fw-bold text-nowrap">
                                Mobile Number
                            </p>
                            <p className="mb-0 text-break">
                                {FormData.MobNo}
                            </p>
                        </div>
                        <div className="col-12 col-md-6 d-flex gap-2">
                            <p className="mb-0 fw-bold text-nowrap">
                                Office Number
                            </p>
                            <p className="mb-0 text-break">
                                {FormData.OfficeNo}
                            </p>
                        </div>
                    </div>
                    {/* ROW 6 */}
                    <div className="row px-md-4 mb-3">
                        <div className="col-12 col-md-6 d-flex gap-2 mb-2 mb-md-0">
                            <p className="mb-0 fw-bold text-nowrap">
                                Email ID
                            </p>
                            <p className="mb-0 text-break">
                                {FormData.EmailID}
                            </p>
                        </div>
                    </div>
                    {/* ROW 7 */}
                    <div className="row px-md-4 mb-3">
                        <div className="col-12 col-md-6 d-flex align-items-center gap-2 mb-2 mb-md-0">
                            <p className="mb-0 fw-bold text-nowrap">
                                New Authorised Person Name <span className="text-danger">*</span>
                            </p>
                            {/* <p className="mb-0 text-break">
                                {formData.pucCenterCode}
                            </p> */}
                            <input
                            //  disabled
                            name="newAuthPersonName"
                              value={FormData.newAuthPersonName}
                              onChange={handleChange}
                            className="form-control mb-0 flex-grow-1"/>
                        </div>
                    </div>
                    {/* ROW 8 */}
                    <div className="row px-md-4 mb-3">
                        <div className="col-12 col-md-6 d-flex gap-2 mb-2 mb-md-0 align-items-center">
                            <p className="mb-0 fw-bold text-nowrap">
                                Mobile Number
                            </p>
                            <input
                            name="NewMobNo"
                            //  disabled 
                             value={FormData.NewMobNo}
                             onChange={handleChange}
                             style={{marginLeft:"20%"}} className="form-control mb-0 flex-grow-1"/>
                        </div>
                        <div className="col-12 col-md-6 d-flex gap-2">
                            <p className="mb-0 fw-bold text-nowrap">
                                Office Number <span className="text-danger">*</span>
                            </p>
                            <input 
                            name="newOfficeNo"
                            // disabled 
                            onChange={handleChange}
                            value={FormData.newOfficeNo} style={{maxWidth:"40%"}} className="form-control mb-0"/>
                        </div>
                    </div>
                    {/* ROW 9 */}
                    <div className="row px-md-4 mb-3">
                        <div className="col-12 col-md-6 d-flex gap-2 mb-2 mb-md-0 align-items-center">
                            <p className="mb-0 fw-bold text-nowrap">
                                Email ID <span className="text-danger">*</span>
                            </p>
                            <input 
                            name="newEmailID"
                            // disabled 
                            onChange={handleChange}
                            value={FormData.newEmailID} style={{marginLeft:"27%"}} className="form-control mb-0 flex-grow-1"/>
                        </div>
                    </div>
                    {/* ROW 10 */}
                    <div className="mb-4 px-md-4">
                        <p className="mb-0 fw-bold text-nowrap">
                            Transfer of Ownership Remark
                        </p>
                        <textarea 
                        name="remark"
                        value={FormData.remark}
                        onChange={handleChange}
                        className="form-control"
                        placeholder="Write remarks here...(250 characters max)"
                        maxLength={250}
                        // disabled
                    />
                    </div>
                    <div className="text-end mt-1">
                        <small className={`fw-semibold ${charLength === 0 ? 'text-danger' : 'text-muted'}`}>
                            {charLength} characters
                        </small>
                    </div>
                    <div className="d-flex flex-row gap-4 px-md-4">
                        <p style={{minWidth:"30%"}}><strong>Service Fee</strong></p>
                        <p>20</p>
                    </div>
                    <div className="d-flex flex-row gap-4 px-md-4">
                        <p style={{minWidth:"30%"}}><strong>Transaction Fee </strong></p>
                        <p>20</p>
                    </div>
                    <div className="d-flex flex-row gap-4 px-md-4">
                        <p style={{minWidth:"30%"}}><strong>Total Amount</strong></p>
                        <p>1040</p>
                    </div>
                    {/* Buttons */}
                <div className="d-flex flex-row gap-3 justify-content-center">
                    <button className="btn btn-outline-secondary px-4" onClick={handleSave}>
                        Save
                    </button>
                    <button className="btn btn-outline-secondary px-4" onClick={resetForm}>
                        Reset
                    </button>
                </div>
            </div>
        </div>
    )
}
export default TransferOfOwnership;