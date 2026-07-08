import React, { useState, useEffect, useMemo } from "react";
import { getEditTypeApprovalData, type TypeApprovalData } from "../../../services/menu/PcbUser/EditTypeApprovalService";
import Pagination from "../../../components/common/Pagination";
import { FaEdit } from "react-icons/fa";
import "../../../assets/styles/dashboardmenu.css";

const EditTypeApprovalPage = () => {
  const [data, setData] = useState<TypeApprovalData[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [machineType, setMachineType] = useState<string>("");

  // Pagination state
  const [currentPage, setCurrentPage] = useState<number>(1);
  const itemsPerPage = 5;

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const result = await getEditTypeApprovalData();
        setData(result);
      } catch (error) {
        console.error("Failed to fetch type approval data", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const filteredData = useMemo(() => {
    if (!machineType) return data;
    return data.filter((item) => item.pucMachineType === machineType);
  }, [data, machineType]);

  // Reset pagination when filter changes
  useEffect(() => {
    setCurrentPage(1);
  }, [machineType]);

  const totalPages = Math.ceil(filteredData.length / itemsPerPage);

  const currentData = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    return filteredData.slice(startIndex, startIndex + itemsPerPage);
  }, [filteredData, currentPage, itemsPerPage]);

  const handleEditClick = (id: string) => {
    console.log("Edit clicked for type approval id:", id);
    // Add real edit logic here later
  };

  return (
    <div className="container mt-4" id="card_comp">
      <div className="bg-white p-4 rounded-3 shadow-sm border mb-4">
        <h3 className="mb-4"id="issuePUCcol"><strong>Edit Type Approval Details</strong></h3>
        
        {/* Filter Section */}
        <div className="row mb-4 align-items-center">
            <div className="col-md-3">
                <label className="fw-bold">Machine Type <span className="text-danger">*</span></label>
            </div>
            <div className="col-md-9">
                <select 
                    className="form-select"
                    value={machineType}
                    onChange={(e) => setMachineType(e.target.value)}
                >
                    <option value="">Select Machine Type</option>
                    <option value="Opacity Meter(Diesel)">Opacity Meter(Diesel)</option>
                    <option value="Multi Gas Analyser(Petrol/CNG/LPG)">Multi Gas Analyser(Petrol/CNG/LPG)</option>
                </select>
            </div>
        </div>
        
        {loading ? (
          <div className="text-center">Loading...</div>
        ) : (
          <>
            <div className="table-responsive">
              <table className="table table-bordered table-striped table-hover text-center align-middle" style={{ fontSize: "0.85rem" }}>
                <thead className="table-light">
                  <tr>
                    <th>Puc Machine Type</th>
                    <th>Manufacturer Name</th>
                    <th>Model Name</th>
                    <th>Type Approval No</th>
                    <th>Type Approval Agency</th>
                    <th>Type Approval Valid From</th>
                    <th>Type Approval Valid Upto</th>
                    <th>Cop Valid Upto</th>
                    <th>Status</th>
                    <th>Created By</th>
                    <th>Edit</th>
                  </tr>
                </thead>
                <tbody>
                  {currentData.length > 0 ? (
                    currentData.map((item) => (
                      <tr key={item.id}>
                        <td className="text-start">{item.pucMachineType}</td>
                        <td className="text-start">{item.manufacturerName}</td>
                        <td>{item.modelName}</td>
                        <td>{item.typeApprovalNo}</td>
                        <td>{item.typeApprovalAgency}</td>
                        <td>{item.typeApprovalValidFrom}</td>
                        <td>{item.typeApprovalValidUpto}</td>
                        <td>{item.copValidUpto}</td>
                        <td>{item.status.toString()}</td>
                        <td>{item.createdBy}</td>
                        <td>
                          <button
                            className="btn btn-sm btn-outline-success border-0 p-1"
                            onClick={() => handleEditClick(item.id)}
                            title="Edit"
                          >
                            <FaEdit size="1.2em" />
                          </button>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={11} className="text-center text-muted">
                        No Data Available
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            {filteredData.length > 0 && (
              <div className="mt-3">
                <Pagination
                  currentPage={currentPage}
                  setCurrentPage={setCurrentPage}
                  totalPage={totalPages}
                />
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default EditTypeApprovalPage;
