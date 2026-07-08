import React, { useState, useEffect } from "react";
import "../../../assets/styles/dashboardmenu.css";
import { fetchPendingCalibrations, approveCalibration, rejectCalibration } from "../../../services/menu/Machine/MachineCalibrationApprovePCBService";
import type { CalibrationRequest } from "../../../services/menu/Machine/MachineCalibrationApprovePCBService";
import { FaCheck, FaTimes, FaFileAlt } from "react-icons/fa";

const MachineCalibrationApprovePCB = () => {
  const [requests, setRequests] = useState<CalibrationRequest[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [remark, setRemark] = useState("");
  const [message, setMessage] = useState<{ type: string; text: string } | null>(null);

  const loadData = async () => {
    try {
      const data = await fetchPendingCalibrations();
      setRequests(data);
    } catch (error) {
      setMessage({ type: "danger", text: "Failed to load pending calibration requests." });
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleApprove = async () => {
    if (!selectedId) {
      setMessage({ type: "warning", text: "Please select a request first." });
      return;
    }
    if (!remark) {
      setMessage({ type: "warning", text: "Please enter a verification remark." });
      return;
    }
    try {
      const result = await approveCalibration(selectedId, remark);
      if (result) {
        setMessage({ type: "success", text: `Calibration request ${selectedId} approved successfully.` });
        setSelectedId(null);
        setRemark("");
        loadData();
      }
    } catch (error) {
      setMessage({ type: "danger", text: "Error approving request." });
    }
  };

  const handleReject = async () => {
    if (!selectedId) {
      setMessage({ type: "warning", text: "Please select a request first." });
      return;
    }
    if (!remark) {
      setMessage({ type: "warning", text: "Please enter a verification remark for rejection." });
      return;
    }
    try {
      const result = await rejectCalibration(selectedId, remark);
      if (result) {
        setMessage({ type: "success", text: `Calibration request ${selectedId} rejected.` });
        setSelectedId(null);
        setRemark("");
        loadData();
      }
    } catch (error) {
      setMessage({ type: "danger", text: "Error rejecting request." });
    }
  };

  return (
    <div className="section-body" id="card_comp">
      <div className="container mt-4">
        <div className="mb-4">
          <h4 id="issuePUCcol" className="mb-4"><strong>Approve Machine Calibration (PCB)</strong></h4>
        </div>

        {message && (
          <div className={`alert alert-${message.type} alert-dismissible fade show`} role="alert">
            {message.text}
            <button type="button" className="btn-close" onClick={() => setMessage(null)}></button>
          </div>
        )}

        <div className="row justify-content-center">
          <div className="col-12">
            <div className="bg-white p-4 rounded-3 shadow-sm border mb-4">
              <h5 className="fw-bold text-primary mb-3">Pending Calibration Requests</h5>
              <div className="table-responsive">
                <table className="table table-bordered table-hover align-middle">
                  <thead className="table-light">
                    <tr>
                      <th scope="col">Select</th>
                      <th scope="col">Application ID</th>
                      <th scope="col">Centre Code</th>
                      <th scope="col">Centre Name</th>
                      <th scope="col">Machine ID</th>
                      <th scope="col">Request Date</th>
                      <th scope="col">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {requests.length > 0 ? (
                      requests.map((req) => (
                        <tr key={req.id} className={selectedId === req.id ? "table-active" : ""}>
                          <td className="text-center">
                            <input
                              type="radio"
                              name="calibrationSelection"
                              className="form-check-input"
                              checked={selectedId === req.id}
                              onChange={() => setSelectedId(req.id)}
                            />
                          </td>
                          <td className="fw-bold">{req.id}</td>
                          <td>{req.centreCode}</td>
                          <td>{req.centreName}</td>
                          <td>{req.machineId}</td>
                          <td>{req.requestDate}</td>
                          <td>
                            <span className="badge bg-warning text-dark">{req.status}</span>
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan={7} className="text-center py-4 text-muted">
                          No pending calibration requests found.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>

            {selectedId && (
              <div className="bg-light p-4 rounded-3 shadow-sm border text-center animate__animated animate__fadeIn">
                <h5 className="fw-bold text-primary mb-3">Action for {selectedId}</h5>
                <div className="row justify-content-center mb-4">
                  <div className="col-md-8">
                    <label className="fw-bold mb-2">Document Verification Remark <span className="text-danger">*</span></label>
                    <textarea 
                      className="form-control" 
                      rows={3} 
                      value={remark}
                      onChange={(e) => setRemark(e.target.value)}
                      placeholder="Enter remarks regarding document verification..."
                    ></textarea>
                  </div>
                </div>
                
                <div className="d-flex justify-content-center gap-3">
                  <button className="btn btn-info px-4 shadow-sm text-white" type="button">
                    <FaFileAlt className="me-2" /> View Document
                  </button>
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
    </div>
  );
};

export default MachineCalibrationApprovePCB;
