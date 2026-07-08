import React, { useState } from "react";
import "../../../assets/styles/dashboardmenu.css";
import { fetchMachineCalibrationOEMDetails, saveMachineCalibrationOEM } from "../../../services/menu/Machine/MachineCalibrationOEMService";
import { FaSearch, FaSave, FaSync, FaEdit, FaTrash } from "react-icons/fa";

const MachineCalibrationOEM = () => {
  const [applicationId, setApplicationId] = useState("");
  const [details, setDetails] = useState<any>(null);
  const [message, setMessage] = useState<{ type: string; text: string } | null>(null);

  const [formData, setFormData] = useState({
    stateCode: "",
    rtoCode: "",
    puccCentreCode: "",
    opDate: "",
    pcbVerifiedBy: "",
    pcbVerificationRemark: "",
    rtoVerificationStatus: "",
    rtoVerifiedBy: "",
    rtoVerificationRemark: ""
  });

  const handleFetch = async () => {
    if (!applicationId) {
      setMessage({ type: "danger", text: "Application ID is required to fetch details." });
      return;
    }
    try {
      const response = await fetchMachineCalibrationOEMDetails(applicationId);
      if (response) {
        setDetails(response);
        setFormData({
          stateCode: response.stateCode || "",
          rtoCode: response.rtoCode || "",
          puccCentreCode: response.puccCentreCode || "",
          opDate: response.opDate || "",
          pcbVerifiedBy: response.pcbVerifiedBy || "",
          pcbVerificationRemark: response.pcbVerificationRemark || "",
          rtoVerificationStatus: response.rtoVerificationStatus || "",
          rtoVerifiedBy: response.rtoVerifiedBy || "",
          rtoVerificationRemark: response.rtoVerificationRemark || ""
        });
        setMessage(null);
      } else {
        setMessage({ type: "warning", text: "No details found for the given Application ID." });
        setDetails(null);
      }
    } catch (error) {
      setMessage({ type: "danger", text: "Error fetching details." });
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSave = async () => {
    try {
      const result = await saveMachineCalibrationOEM({ applicationId, ...formData });
      if (result) {
        setMessage({ type: "success", text: "Machine Calibration OEM Request saved successfully." });
      }
    } catch (error) {
      setMessage({ type: "danger", text: "Error saving request." });
    }
  };

  const handleReset = () => {
    setApplicationId("");
    setDetails(null);
    setFormData({
      stateCode: "", rtoCode: "", puccCentreCode: "", opDate: "",
      pcbVerifiedBy: "", pcbVerificationRemark: "", rtoVerificationStatus: "", rtoVerifiedBy: "", rtoVerificationRemark: ""
    });
    setMessage(null);
  };

  return (
    <div className="section-body" id="card_comp">
      <div className="container mt-4">
        <div className="mb-4">
          <h4 id="issuePUCcol" className="mb-4"><strong>Machine Calibration Request (OEM)</strong></h4>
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
              <label className="fw-bold mb-3 d-block" style={{ fontSize: "1.1em" }}>
                Application ID <span className="text-danger">*</span>
              </label>
              <div className="d-flex justify-content-center align-items-center gap-3">
                <input 
                  className="form-control text-center " 
                  type="text" 
                  value={applicationId} 
                  onChange={(e) => setApplicationId(e.target.value)} 
                  placeholder="Enter Application ID"
                  style={{ width: "250px", fontSize: "1.1em", height: "45px" }}
                />
              </div>
              <div className="mt-3">
                <button className="btn btn-outline-secondary px-4 shadow-sm" type="button" onClick={handleFetch}>
                  <FaSearch className="me-2" /> Fetch Calibration Details
                </button>
              </div>
            </div>
          </div>
        </div>

        {details && (
          <div className="row justify-content-center">
            <div className="col-md-10">
              <div className="bg-white p-4 rounded-3 shadow-sm border">
                <h5 className="fw-bold text-primary mb-4 border-bottom pb-2">Calibration Information (OEM)</h5>
                <div className="row g-3">
                  <div className="col-md-4">
                    <label className="form-label fw-bold">State Code</label>
                    <input type="text" className="form-control" name="stateCode" value={formData.stateCode} onChange={handleInputChange} />
                  </div>
                  <div className="col-md-4">
                    <label className="form-label fw-bold">RTO Code</label>
                    <input type="text" className="form-control" name="rtoCode" value={formData.rtoCode} onChange={handleInputChange} />
                  </div>
                  <div className="col-md-4">
                    <label className="form-label fw-bold">PUCC Centre Code</label>
                    <input type="text" className="form-control" name="puccCentreCode" value={formData.puccCentreCode} onChange={handleInputChange} />
                  </div>
                  <div className="col-md-4">
                    <label className="form-label fw-bold">OP Date</label>
                    <input type="date" className="form-control" name="opDate" value={formData.opDate} onChange={handleInputChange} />
                  </div>
                </div>

                <h5 className="fw-bold text-primary mt-4 mb-3 border-bottom pb-2">PCB Verification</h5>
                <div className="row g-3">
                  <div className="col-md-6">
                    <label className="form-label fw-bold">Verified By</label>
                    <input type="text" className="form-control" name="pcbVerifiedBy" value={formData.pcbVerifiedBy} onChange={handleInputChange} />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label fw-bold">Verification Remark</label>
                    <input type="text" className="form-control" name="pcbVerificationRemark" value={formData.pcbVerificationRemark} onChange={handleInputChange} />
                  </div>
                </div>

                <h5 className="fw-bold text-primary mt-4 mb-3 border-bottom pb-2">RTO Verification</h5>
                <div className="row g-3 mb-4">
                  <div className="col-md-4">
                    <label className="form-label fw-bold">Verification Status</label>
                    <input type="text" className="form-control" name="rtoVerificationStatus" value={formData.rtoVerificationStatus} onChange={handleInputChange} />
                  </div>
                  <div className="col-md-4">
                    <label className="form-label fw-bold">Verified By</label>
                    <input type="text" className="form-control" name="rtoVerifiedBy" value={formData.rtoVerifiedBy} onChange={handleInputChange} />
                  </div>
                  <div className="col-md-4">
                    <label className="form-label fw-bold">Verification Remark</label>
                    <input type="text" className="form-control" name="rtoVerificationRemark" value={formData.rtoVerificationRemark} onChange={handleInputChange} />
                  </div>
                </div>

                {/* Actions */}
                <div className="bg-light p-3 border rounded-3 d-flex justify-content-center gap-3">
                  <button className="btn btn-success px-4 shadow-sm" type="button" onClick={handleSave}>
                    <FaSave className="me-2" /> Save
                  </button>
                  <button className="btn btn-warning px-4 shadow-sm text-dark" type="button">
                    <FaEdit className="me-2" /> Edit
                  </button>
                  <button className="btn btn-danger px-4 shadow-sm" type="button">
                    <FaTrash className="me-2" /> Delete
                  </button>
                  <button className="btn btn-outline-secondary px-4 shadow-sm" type="button" onClick={handleReset}>
                    <FaSync className="me-2" /> Reset
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};

export default MachineCalibrationOEM;
