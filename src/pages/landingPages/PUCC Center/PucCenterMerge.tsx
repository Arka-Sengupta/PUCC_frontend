import { useState } from "react";
import "../../../assets/styles/dashboardmenu.css"
import PucCenterMergeService from "../../../services/menu/PUCC_center/PucCenterMergeService";
interface FormDataType{
    PucCenterName:string;
    PucCenterAdd:string;
    AppNo:string;
    certNo:string;
    PucValidfrm:string;
    PucValidUpto:string;
    PucCenterCode:string
}
const initialState:FormDataType = {
    PucCenterName:"ABCD",
    PucCenterAdd:"ASDF",
    AppNo:"ABCD1234",
    certNo:"QWER1234",
    PucValidfrm:"01/01/2026",
    PucValidUpto:"01/01/2027",
    PucCenterCode:""
}
const PucCenterMerge = () =>{
    const [formdata,setformdata] = useState<FormDataType>(initialState);
    const handleChange = (e:React.ChangeEvent<HTMLInputElement>) =>{
        const {name,value} = e.target;
        setformdata(prevState => ({
        ...prevState,
        [name]: value
    }));}

const handleSubmit = () =>{
    PucCenterMergeService(formdata);
}
return(
    <div className="container mt-4" id="card_comp">
        <div className="mb-4">
            <h4 id="issuePUCcol">
                <strong>PUC Merge Center</strong>
            </h4>
            <div className="text-center">
                <h5>
                    MERGE PUC CENTER DETAILS
                </h5>
            </div>
            <div className="bg-white p-4 rounded-3 shadow-sm border mb-4">
                <div className="mb-4">
                    <h5 id="issuePUCcol">
                        <strong>Existing PUC Center Details</strong>
                    </h5>
                </div>
                {/* ROW 1 */}
                    <div className="row px-md-4 mb-3">
                        <div className="col-12 col-md-6 d-flex gap-2 mb-2 mb-md-0">
                            <p className="mb-0 fw-bold text-nowrap">
                                PUC Center Name
                            </p>
                            <p className="mb-0 text-break">
                                {formdata.PucCenterName}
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
                {/* ROW 2 */}
                    <div className="row px-md-4 mb-3">
                        <div className="col-12 col-md-6 d-flex gap-2 mb-2 mb-md-0">
                            <p className="mb-0 fw-bold text-nowrap">
                                Application Number
                            </p>
                            <p className="mb-0 text-break">
                                {formdata.AppNo}
                            </p>
                        </div>
                        <div className="col-12 col-md-6 d-flex gap-2">
                            <p className="mb-0 fw-bold text-nowrap">
                                Certificate Number
                            </p>
                            <p className="mb-0 text-break">
                                {formdata.certNo}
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
                                {formdata.PucValidfrm}
                            </p>
                        </div>
                        <div className="col-12 col-md-6 d-flex gap-2">
                            <p className="mb-0 fw-bold text-nowrap">
                                PUC Validity Upto
                            </p>
                            <p className="mb-0 text-break">
                                {formdata.PucValidUpto}
                            </p>
                        </div>
                    </div>
            </div>
            <div className="bg-white p-4 rounded-3 shadow-sm border mb-4">
                <div className="mb-4">
                    <h5 id="issuePUCcol">
                        <strong>PUC Center Details to be merged</strong>
                    </h5>
                </div>
                {/* ROW 1 */}
                    <div className="row px-md-4 mb-3">
                        <div className="col-12 col-md-12 d-flex gap-3 mb-0 align-items-center mb-md-0">
                            <p className="mb-0 fw-bold text-nowrap">
                                PUCC Center Code
                            </p>
                            <input className="form-control mb-0"
                                value={formdata.PucCenterCode}
                                onChange={handleChange}
                                name="PucCenterCode"
                                style={{maxWidth:"21%"}}
                                placeholder="Enter Existing center code"
                            />
                            <button
                            className="btn btn-sm btn-secondary"
                            onClick={handleSubmit}
                            >
                                Get Center Dtls
                            </button>
                        </div>
                    </div>
            </div>
        </div>
    </div>
)
}
export default PucCenterMerge;