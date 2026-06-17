import { useState } from "react";
import "../../../assets/styles/dashboardmenu.css"
import Pagination from "../../../components/common/Pagination";
const MachineDetailsEditPending = () =>{
    const Data = [
        {
            puccCode : "WB01010",
            AppID: "WBABCD",
            PuccAuthName: "ABCD",
            PuccAddress: "CDEF",
            RequestDate: "01/08/2026"
        },
        {
            puccCode : "AP01011",
            AppID: "APABCD",
            PuccAuthName: "ABCD",
            PuccAddress: "CDEF",
            RequestDate: "01/07/2026"
        },
        {
            puccCode : "AR01012",
            AppID: "ARABCD",
            PuccAuthName: "ABCD",
            PuccAddress: "CDEF",
            RequestDate: "01/06/2026"
        },
        {
            puccCode : "CH01013",
            AppID: "CHABCD",
            PuccAuthName: "ABCD",
            PuccAddress: "CDEF",
            RequestDate: "01/05/2026"
        },
        {
            puccCode : "CG01014",
            AppID: "CGABCD",
            PuccAuthName: "ABCD",
            PuccAddress: "CDEF",
            RequestDate: "01/04/2026"
        },
        {
            puccCode : "GJ01015",
            AppID: "GJABCD",
            PuccAuthName: "ABCD",
            PuccAddress: "CDEF",
            RequestDate: "01/03/2026"
        },
        {
            puccCode : "MH01016",
            AppID: "MHABCD",
            PuccAuthName: "ABCD",
            PuccAddress: "CDEF",
            RequestDate: "01/02/2026"
        }
    ];
      const [filteredData, setFilteredData] = useState(Data);
      const [currentPage, setCurrentPage] = useState(1);
      const rowsPerPage = 5;
      const lastRowIndex = currentPage * rowsPerPage;
      const firstRowIndex = lastRowIndex - rowsPerPage;
      const currentRows = filteredData.slice(firstRowIndex, lastRowIndex);
      const totalPage = Math.ceil(filteredData.length / rowsPerPage);

    return(
        <div className="container mt-4" id="card_comp">
            <div className="bg-white p-4 rounded-3 shadow-sm border mb-4">
                <h4 id="issuePUCcol">
                    <strong>Machine Details Add</strong>
                </h4>
                <div className="text-center mb-5">
                    <h5>WEST BENGAL MOTOR VEHICLES DEPARTMENT</h5>
                    <h5>MACHINE DETAILS EDIT PENDING REQUEST</h5>
                </div>
                <div className="row mb-3 px-md-4">
                    <div className="col-12 col-md-6 d-flex gap-3 mb-2 mb-md-0">
                        <span className="text-muted">Pending Machine List</span>
                    </div>
                </div>
                <div className="row justify-content-center">
                    <div className="col-md-12">
                        <div className="bg-white p-4 rounded-3 shadow-sm border">
                            <div className="table-responsive">
                                <table className="table table-hover align-middle text-center" >
                                    <thead className="table-light align-middle">
                                        <tr>
                                            <th>PUCC Center Code</th>
                                            <th>Application ID</th>
                                            <th>PUCC Authorised Name</th>
                                            <th>PUCC Address</th>
                                            <th>Request Date</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {currentRows.length>0 ?(
                                            currentRows.map((row,index)=>(
                                                <tr key={index}>
                                                    <td className="text-start">{row.puccCode}</td>
                                                    <td>{row.AppID}</td>
                                                    <td>{row.PuccAuthName}</td>
                                                    <td>{row.PuccAddress}</td>
                                                    <td>{row.RequestDate}</td>
                                                </tr>
                                            ))
                                        ):(
                                            <tr>
                                                <td colSpan={5}>
                                                    No Data Found
                                                </td>
                                            </tr>
                                        )}
                                    </tbody>
                                </table>
                            </div>
                            {/* PAGINATION */}
                            {totalPage > 0 && (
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
        </div>
    );
}
export default MachineDetailsEditPending;