import { useState } from "react";
import Pagination from "../../../components/common/Pagination";
import "../../../assets/styles/dashboardmenu.css"
const ApproveRenewalRequest = () =>{
    const Data = [
    {
        AppNo:"WBAB1234",
        PuCCenterCode:"ABCD",
        PucCenterName:"XYZ",
        Add1:"ASDF GHJK",
        RequestDate:"01/01/2026",
        PuccApprStatus:"Approved"
    },
    {
        AppNo:"WBAB2345",
        PuCCenterCode:"ABCD",
        PucCenterName:"XYZ",
        Add1:"ASDF GHJK",
        RequestDate:"01/01/2026",
        PuccApprStatus:"Approved"
    },
    {
        AppNo:"WBAB3456",
        PuCCenterCode:"ABCD",
        PucCenterName:"XYZ",
        Add1:"ASDF GHJK",
        RequestDate:"01/01/2026",
        PuccApprStatus:"Approved"
    },
    {
        AppNo:"WBAB4567",
        PuCCenterCode:"ABCD",
        PucCenterName:"XYZ",
        Add1:"ASDF GHJK",
        RequestDate:"01/01/2026",
        PuccApprStatus:"Approved"
    },
    {
        AppNo:"WBAB1234",
        PuCCenterCode:"ABCD",
        PucCenterName:"XYZ",
        Add1:"ASDF GHJK",
        RequestDate:"01/01/2026",
        PuccApprStatus:"Approved"
    },
    {
        AppNo:"WBAB2345",
        PuCCenterCode:"ABCD",
        PucCenterName:"XYZ",
        Add1:"ASDF GHJK",
        RequestDate:"01/01/2026",
        PuccApprStatus:"Approved"
    },
    {
        AppNo:"WBAB3456",
        PuCCenterCode:"ABCD",
        PucCenterName:"XYZ",
        Add1:"ASDF GHJK",
        RequestDate:"01/01/2026",
        PuccApprStatus:"Approved"
    },
    {
        AppNo:"WBAB4567",
        PuCCenterCode:"ABCD",
        PucCenterName:"XYZ",
        Add1:"ASDF GHJK",
        RequestDate:"01/01/2026",
        PuccApprStatus:"Approved"
    }
];
    const [currentPage, setCurrentPage] = useState(1);
    const rowsPerPage = 5;
    const lastRowIndex = currentPage * rowsPerPage;
    const firstRowIndex = lastRowIndex - rowsPerPage;
    const currentRows = Data.slice(firstRowIndex, lastRowIndex);
    const totalPage = Math.ceil(Data.length / rowsPerPage);


    return(
        <div className="container mt-4" id="card_comp">
            <h4 id="issuePUCcol">
               <strong>Pending PUC User List with state West Bengal and office CONTAI ARTO </strong>{/*Here now the data of state and office is hardcoded, later it would be dynamically changed either by taking the data from sessionstorage or calling an API for that */}
            </h4>
            <div className="row justify-content-center">
                <div className="col-md-12">
                    <div className="bg-white p-4 rounded-3 shadow-sm border">
                        <div className="table table-responsive">
                            <table className="table table-hover align-middle text-center">
                                <thead className="table-light align-middle">
                                    <tr>
                                        <th>
                                            Application Number
                                        </th>
                                        <th>
                                            PUC Center Code
                                        </th>
                                        <th>
                                            PUC Center Name
                                        </th>
                                        <th>
                                            Address 1
                                        </th>
                                        <th>
                                            Request Date
                                        </th>
                                        <th>
                                            PUCC Approval Status
                                        </th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {currentRows.length>0 ?(
                                        currentRows.map((row,index)=>(
                                            <tr key={index}>
                                                <td>{row.AppNo}</td>
                                                <td>{row.PuCCenterCode}</td>
                                                <td>{row.PucCenterName}</td>
                                                <td>{row.Add1}</td>
                                                <td>{row.RequestDate}</td>
                                                <td>{row.PuccApprStatus}</td>
                                            </tr>
                                        ))
                                    ):(
                                        <tr>
                                            <td colSpan={6} className="text-muted">
                                                No Records
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                        {totalPage>0&&(
                            <div className="d-flex justify-content-center mt-3">
                                <Pagination
                                currentPage={currentPage}
                                setCurrentPage={setCurrentPage}
                                totalPage={totalPage}
                                />
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
export default ApproveRenewalRequest;