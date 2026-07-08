import React, { useState } from "react";
import "../../../assets/styles/dashboardmenu.css";
import { fetchVehicleDetails, saveExemption } from "../../../services/menu/Reports/CertificateIssueExemptedVehicleService";
import { FaSearch, FaSave, FaSync } from "react-icons/fa";

const CertificateIssueExemptedVehicle = () => {
  const [regnNo, setRegnNo] = useState("");
  const [vehicleDetails, setVehicleDetails] = useState<any>(null);
  
  // Exemption Settings
  const [otpExempted, setOtpExempted] = useState(false);
  const [ageExempted, setAgeExempted] = useState(false);
  const [orderNo, setOrderNo] = useState("");
  const [orderDate, setOrderDate] = useState("");

  const [message, setMessage] = useState<{ type: string; text: string } | null>(null);

  const handleFetchDetails = async () => {
    if (!regnNo) {
      setMessage({ type: "danger", text: "Vehicle Registration Number is required." });
      return;
    }
    try {
      const response = await fetchVehicleDetails(regnNo);
      if (response) {
        setVehicleDetails(response);
        setOtpExempted(response.otpExempted || false);
        setAgeExempted(response.vehicleAgeExempted || false);
        setOrderNo(response.orderNo || "");
        setOrderDate(response.orderDate || "");
        setMessage(null);
      } else {
        setVehicleDetails(null);
        setMessage({ type: "warning", text: "No vehicle found with the given registration number." });
      }
    } catch (error) {
      setMessage({ type: "danger", text: "Error fetching vehicle details." });
    }
  };

  const handleSaveExemption = async () => {
    if (!orderNo || !orderDate) {
      setMessage({ type: "danger", text: "Order Number and Order Date are required." });
      return;
    }
    try {
      const payload = {
        regnNo,
        otpExempted,
        ageExempted,
        orderNo,
        orderDate
      };
      const result = await saveExemption(payload);
      if (result) {
        setMessage({ type: "success", text: "Exemption saved successfully." });
      }
    } catch (error) {
      setMessage({ type: "danger", text: "Error saving exemption." });
    }
  };

  const handleReset = () => {
    setRegnNo("");
    setVehicleDetails(null);
    setOtpExempted(false);
    setAgeExempted(false);
    setOrderNo("");
    setOrderDate("");
    setMessage(null);
  };

  return (
    <div className="section-body" id="card_comp">
      <div className="container mt-4">
        
        <div className="mb-4">
          <h4 id="issuePUCcol" className="mb-4">
            <strong>Vehicle Certificate Issue Exemption</strong>
          </h4>
        </div>

        {message && (
          <div className={`alert alert-${message.type} alert-dismissible fade show`} role="alert">
            {message.text}
            <button type="button" className="btn-close" onClick={() => setMessage(null)}></button>
          </div>
        )}

        {/* SEARCH SECTION */}
        <div className="row justify-content-center mb-4">
          <div className="col-md-10">
            <div className="bg-light p-4 rounded-3 shadow-sm border text-center">
              <label className="fw-bold mb-3 d-block">
                Vehicle Registration Number <span className="text-danger">*</span>
              </label>
              <div className="d-flex justify-content-center align-items-center gap-3 mb-2">
                <input 
                  className="form-control text-center text-uppercase" 
                  type="text" 
                  value={regnNo} 
                  onChange={(e) => setRegnNo(e.target.value)} 
                  maxLength={10}
                  style={{ width: "250px", height: "45px" }}
                />
              </div>
              <small>keep DL01AB1234 for prototype results</small>
              <div className="mt-3">
                <button className="btn btn-outline-secondary px-4 shadow-sm" type="button" onClick={handleFetchDetails}>
                  <FaSearch className="me-2" /> Fetch Vehicle Details
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* DETAILS SECTION */}
        {vehicleDetails && (
          <div className="row justify-content-center">
            <div className="col-md-10">
              <div className="bg-white p-0 rounded-3 shadow-sm border overflow-hidden">
                <div className="row g-0">
                  
                  {/* Vehicle Information */}
                  <div className="col-md-5 p-4 border-end bg-light">
                    <h5 className="fw-bold text-danger mb-4">Please Verify Vehicle Information</h5>
                    
                    <div className="mb-3">
                      <span className="d-block text-muted fw-bold small mb-1">State Name</span>
                      <span className="fw-bold fs-6 text-dark">{vehicleDetails.stateName}</span>
                    </div>
                    
                    <div className="mb-3">
                      <span className="d-block text-muted fw-bold small mb-1">Registration Number</span>
                      <span className="fw-bold fs-6 text-dark">{vehicleDetails.regnNo}</span>
                    </div>
                    
                    <div className="mb-3">
                      <span className="d-block text-muted fw-bold small mb-1">Owner Name</span>
                      <span className="fw-bold fs-6 text-dark">{vehicleDetails.ownerName}</span>
                    </div>
                    
                    <div className="mb-3">
                      <span className="d-block text-muted fw-bold small mb-1">Vehicle Category</span>
                      <span className="fw-bold fs-6 text-dark">{vehicleDetails.vchCatg}</span>
                    </div>
                    
                    <div className="mb-3">
                      <span className="d-block text-muted fw-bold small mb-1">Manufacturer</span>
                      <span className="fw-bold fs-6 text-dark">{vehicleDetails.makerDescr}</span>
                    </div>
                    
                    <div className="mb-3">
                      <span className="d-block text-muted fw-bold small mb-1">Model</span>
                      <span className="fw-bold fs-6 text-dark">{vehicleDetails.makerModelDesc}</span>
                    </div>
                    
                    <div className="mb-3">
                      <span className="d-block text-muted fw-bold small mb-1">Emission Norms</span>
                      <span className="fw-bold fs-6 text-dark">{vehicleDetails.normsDesc}</span>
                    </div>
                    
                    <div className="mb-2">
                      <span className="d-block text-muted fw-bold small mb-1">Current Status</span>
                      <span className={`badge ${vehicleDetails.otpExempted ? 'bg-success' : 'bg-info'} fs-6`}>
                        {vehicleDetails.otpExempted ? 'OTP EXEMPTED' : 'NORMAL'}
                      </span>
                    </div>
                  </div>

                  {/* Exemption Settings */}
                  <div className="col-md-7 p-4">
                    <h5 className="fw-bold text-primary mb-4 border-bottom pb-2">Exemption Settings</h5>
                    
                    <div className="row mb-4 align-items-center">
                      <div className="col-sm-5 fw-medium">Allow OTP Exemption?</div>
                      <div className="col-sm-7">
                        <div className="form-check form-switch">
                          <input 
                            className="form-check-input fs-5" 
                            type="checkbox" 
                            checked={otpExempted} 
                            onChange={(e) => setOtpExempted(e.target.checked)} 
                          />
                        </div>
                      </div>
                    </div>

                    <div className="row mb-4 align-items-center">
                      <div className="col-sm-5 fw-medium">Allow Age Exemption?</div>
                      <div className="col-sm-7">
                        <div className="form-check form-switch">
                          <input 
                            className="form-check-input fs-5" 
                            type="checkbox" 
                            checked={ageExempted} 
                            onChange={(e) => setAgeExempted(e.target.checked)} 
                          />
                        </div>
                      </div>
                    </div>

                    <div className="row mb-4 align-items-center">
                      <div className="col-sm-5 fw-medium">Order Number <span className="text-danger">*</span></div>
                      <div className="col-sm-7">
                        <input 
                          type="text" 
                          className="form-control" 
                          value={orderNo} 
                          onChange={(e) => setOrderNo(e.target.value)} 
                          required 
                        />
                      </div>
                    </div>

                    <div className="row mb-4 align-items-center">
                      <div className="col-sm-5 fw-medium">Order Date <span className="text-danger">*</span></div>
                      <div className="col-sm-7">
                        <input 
                          type="date" 
                          className="form-control" 
                          value={orderDate} 
                          onChange={(e) => setOrderDate(e.target.value)} 
                          required 
                        />
                      </div>
                    </div>

                  </div>
                </div>

                {/* Actions */}
                <div className="bg-light p-3 border-top d-flex justify-content-center gap-3">
                  <button className="btn btn-success px-4 shadow-sm" type="button" onClick={handleSaveExemption}>
                    <FaSave className="me-2" /> Save Exemption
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

export default CertificateIssueExemptedVehicle;
