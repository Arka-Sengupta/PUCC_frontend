import React, { useState } from "react";
import "../../../assets/styles/dashboardmenu.css";
import { fetchPendingModelApprovals, approveManufacturerModel, rejectManufacturerModel } from "../../../services/menu/Manufacturer/ApproveManufacturerModelDtlsService";
import type { ManufacturerModelApproval } from "../../../services/menu/Manufacturer/ApproveManufacturerModelDtlsService";
import { FaSearch, FaCheck, FaTimes, FaSync } from "react-icons/fa";

const ApproveManufacturerModelDtls = () => {
  const [machineType, setMachineType] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [records, setRecords] = useState<ManufacturerModelApproval[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [remark, setRemark] = useState("");
  const [message, setMessage] = useState<{ type: string; text: string } | null>(null);

  const handleSearch = async () => {
    if (!machineType || !companyName) {
      setMessage({ type: "warning", text: "Please select both Machine Type and Company Name." });
      return;
    }
    try {
      const data = await fetchPendingModelApprovals(machineType, companyName);
      setRecords(data);
      if (data.length === 0) {
        setMessage({ type: "info", text: "No pending model approvals found." });
      } else {
        setMessage(null);
      }
    } catch (error) {
      setMessage({ type: "danger", text: "Error fetching pending records." });
    }
  };

  const handleApprove = async () => {
    if (!selectedId) {
      setMessage({ type: "warning", text: "Please select a model." });
      return;
    }
    try {
      const success = await approveManufacturerModel(selectedId, remark);
      if (success) {
        setMessage({ type: "success", text: `Model ${selectedId} approved.` });
        setRecords(records.filter(r => r.id !== selectedId));
        setSelectedId(null);
        setRemark("");
      }
    } catch (error) {
      setMessage({ type: "danger", text: "Error approving model." });
    }
  };

  const handleReject = async () => {
    if (!selectedId) {
      setMessage({ type: "warning", text: "Please select a model." });
      return;
    }
    if (!remark) {
      setMessage({ type: "warning", text: "Remark is required for rejection." });
      return;
    }
    try {
      const success = await rejectManufacturerModel(selectedId, remark);
      if (success) {
        setMessage({ type: "success", text: `Model ${selectedId} rejected.` });
        setRecords(records.filter(r => r.id !== selectedId));
        setSelectedId(null);
        setRemark("");
      }
    } catch (error) {
      setMessage({ type: "danger", text: "Error rejecting model." });
    }
  };

  const handleReset = () => {
    setMachineType("");
    setCompanyName("");
    setRecords([]);
    setSelectedId(null);
    setRemark("");
    setMessage(null);
  };

  return (
    <div className="section-body" id="card_comp">
      <div className="container mt-4">
        <div className="mb-4">
          <h4 id="issuePUCcol" className="mb-4"><strong>Approve Manufacturer Model Details</strong></h4>
        </div>

        {message && (
          <div className={`alert alert-${message.type} alert-dismissible fade show`} role="alert">
            {message.text}
            <button type="button" className="btn-close" onClick={() => setMessage(null)}></button>
          </div>
        )}

        <div className="row justify-content-center mb-4">
          <div className="col-md-10">
            <div className="bg-light p-4 rounded-3 shadow-sm border text-center">
              <div className="row g-3">
                <div className="col-md-5">
                  <label className="fw-bold mb-2">Machine Type <span className="text-danger">*</span></label>
                  <select className="form-select" value={machineType} onChange={(e) => setMachineType(e.target.value)}>
                    <option value="">Select Machine Type</option>
                    <option value="DIESEL">Diesel Smoke Meter</option>
                    <option value="PETROL">Petrol Gas Analyzer</option>
                  </select>
                </div>
                <div className="col-md-5">
                  <label className="fw-bold mb-2">Company Name <span className="text-danger">*</span></label>
                  <select className="form-select" value={companyName} onChange={(e) => setCompanyName(e.target.value)}>
                    <option value="">Select Company</option>
                    <option value="COMP1">AutoTest Systems</option>
                    <option value="COMP2">EcoMeasure Corp</option>
                  </select>
                </div>
                <div className="col-md-2 d-flex align-items-end">
                  <button className="btn btn-primary w-100 shadow-sm" type="button" onClick={handleSearch}>
                    <FaSearch className="me-2" /> Search
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {records.length > 0 && (
          <div className="row justify-content-center mb-4">
            <div className="col-md-10">
              <div className="bg-white p-4 rounded-3 shadow-sm border">
                <h5 className="fw-bold text-primary mb-3">Pending Models</h5>
                <div className="table-responsive">
                  <table className="table table-bordered table-hover align-middle text-center">
                    <thead className="table-light">
                      <tr>
                        <th scope="col">Select</th>
                        <th scope="col">Model ID</th>
                        <th scope="col">Model Name</th>
                        <th scope="col">Request Date</th>
                        <th scope="col">Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {records.map((rec) => (
                        <tr key={rec.id} className={selectedId === rec.id ? "table-active" : ""}>
                          <td>
                            <input
                              type="radio"
                              name="modelSelect"
                              className="form-check-input"
                              checked={selectedId === rec.id}
                              onChange={() => setSelectedId(rec.id)}
                            />
                          </td>
                          <td className="fw-bold">{rec.id}</td>
                          <td>{rec.modelName}</td>
                          <td>{rec.requestDate}</td>
                          <td><span className="badge bg-warning text-dark">{rec.status}</span></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {selectedId && (
                  <div className="bg-light p-3 border rounded-3 mt-4 animate__animated animate__fadeIn">
                    <h5 className="fw-bold text-primary mb-3 text-center">Action for {selectedId}</h5>
                    <div className="row justify-content-center mb-3">
                      <div className="col-md-8">
                        <label className="fw-bold mb-2">Remarks</label>
                        <textarea 
                          className="form-control" 
                          rows={2} 
                          value={remark}
                          onChange={(e) => setRemark(e.target.value)}
                          placeholder="Enter approval or rejection remarks..."
                        ></textarea>
                      </div>
                    </div>
                    <div className="d-flex justify-content-center gap-3">
                      <button className="btn btn-success px-4 shadow-sm" type="button" onClick={handleApprove}>
                        <FaCheck className="me-2" /> Approve
                      </button>
                      <button className="btn btn-danger px-4 shadow-sm" type="button" onClick={handleReject}>
                        <FaTimes className="me-2" /> Reject
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        <div className="text-center mt-3 mb-5">
          <button className="btn btn-outline-secondary px-4 shadow-sm" type="button" onClick={handleReset}>
            <FaSync className="me-2" /> Reset Form
          </button>
        </div>

      </div>
    </div>
  );
};

export default ApproveManufacturerModelDtls;
