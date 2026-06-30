import { useState } from "react";
import "../../../assets/styles/dashboardmenu.css"
import Pagination from "../../../components/common/Pagination";
import { useEffect } from "react";
import { getPendingMachineEditList, type PendingMachineEditRecord } from "../../../services/menu/Machine/MachineDetailsEditPendingService";

const MachineDetailsEditPending = () =>{
      const [Data, setData] = useState<PendingMachineEditRecord[]>([]);
      const [filteredData, setFilteredData] = useState<PendingMachineEditRecord[]>([]);

      useEffect(() => {
        getPendingMachineEditList().then(data => {
            setData(data);
            setFilteredData(data);
        });
      }, []);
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