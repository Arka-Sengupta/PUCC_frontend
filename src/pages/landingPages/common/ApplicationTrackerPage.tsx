
import "../../../assets/styles/dashboardmenu.css";
import { useLocation, useNavigate } from "react-router-dom";
// import { downloadCenterCertificate } from "../../services/menu/downloadCertificateService";
// import { useState } from "react";

const ApplicationTrackerPage = () => {
    const location = useLocation();
    const navigate = useNavigate();
    // const [isDownloading, setIsDownloading] = useState(false);
    
    // Receiving the data from previous page
    const { applicationNumber, applicationData } = location.state || {};
    
    // Fallback if accessed directly without data
    if (!applicationData) {
        return (
            <div className="container mt-5 text-center">
                <h5 className="text-danger">No application data found.</h5>
                <button className="btn btn-secondary mt-3" onClick={() => navigate(-1)}>
                    Go Back to Search
                </button>
            </div>
        );
    }

    // Check if the final status is approved to show the download button
    // const finalStatus = applicationData.approveStatus?.toUpperCase();
    // const isApproved = finalStatus === "APPROVED" || finalStatus === "SUCCESS";
    
    // Mapping the sequences with the stages AND their respective date keys from the API
    const stages = [
        { key: "applicationSubmitted", label: "Application Submitted", defaultStatus: "SUCCESS", dateKey: "createdAt" },
        { key: "documentUploadStatus", label: "Document Upload", dateKey: "documentUploadedAt" },
        { key: "payment1Status", label: "First Payment", dateKey: "payment1At" },
        { key: "documentsVerifiedStatus", label: "Document Verification", dateKey: "documentsVerifiedAt" },
        { key: "siteApprovedStatus", label: "Site Verification", dateKey: "siteVerifiedAt" },
        { key: "pcbApprovedStatus", label: "PCB Verification", dateKey: "pcbVerifiedAt" },
        { key: "payment2Status", label: "Second Payment", dateKey: "payment2At" },
        { key: "approveStatus", label: "Approval Status", dateKey: "approvedAt" } 
    ];

    // Assigning colors and symbols
    const getStatusUI = (status: string) => {
        const normalized = status?.toUpperCase() || "NULL";
        
        if (normalized === "APPROVED" || normalized === "SUCCESS" || normalized === "UPLOADED") {
            return { bg: "bg-success text-white", border: "border-success", text: "text-success", icon: "✓" };
        } else if (normalized === "PENDING" || normalized === "NULL") {
            return { bg: "bg-warning text-dark", border: "border-warning", text: "text-warning", icon: "⏳" };
        } else if (normalized === "REJECTED") {
            return { bg: "bg-danger text-white", border: "border-danger", text: "text-danger", icon: "✗" };
        }
        
        return { bg: "bg-light text-secondary", border: "border-secondary", text: "text-secondary", icon: "○" };
    };

    // Helper function to format the ISO date string into a readable format
    const formatDate = (dateString: string) => {
        if (!dateString) return null;
        const date = new Date(dateString);
        return date.toLocaleDateString("en-IN", {
            day: "2-digit",
            month: "short",
            year: "numeric"
        });
    };

    // const handleDownload = async () => { ... } // Left commented out as in your original code

    return (
        <div className="container mt-4 " id="card_comp">
            <h4 className="mb-5" id="issuePUCcol">
                <strong>Application Tracker: {applicationNumber || applicationData.centerId}</strong>
            </h4>
            
            <div className="position-relative mx-3 mb-5 px-3">
                {/* Horizontal Connecting Line Background */}
                <div
                    style={{
                        height: "4px",
                        backgroundColor: "#e9ecef",
                        position: "absolute",
                        top: "20px",
                        left: "6%",
                        right: "6%",
                        zIndex: 1,
                    }}
                ></div>

                {/* Steps */}
                <div className="d-flex justify-content-between position-relative" style={{ zIndex: 2 }}>
                    {stages.map((stage, index) => {
                        const statusValue = applicationData[stage.key] || stage.defaultStatus;
                        const dateValue = applicationData[stage.dateKey];
                        const ui = getStatusUI(statusValue);

                        return (
                            <div key={index} className="d-flex flex-column align-items-center" style={{ width: "12.5%" }}>
                                {/* Step Circle */}
                                <div
                                    className={`rounded-circle d-flex align-items-center justify-content-center border border-2 ${ui.border} ${ui.bg}`}
                                    style={{ width: "40px", height: "40px", fontSize: "1.2rem", backgroundColor: "#fff" }}
                                >
                                    {ui.icon}
                                </div>
                                
                                {/* Stage Label */}
                                <div className="mt-2 text-wrap" style={{ fontSize: "0.80rem", fontWeight: "600" }}>
                                    {stage.label}
                                </div>
                                
                                {/* Status Text */}
                                <div className={`mt-1 fw-bold ${ui.text}`} style={{ fontSize: "0.75rem" }}>
                                    {statusValue === "NULL" ? "PENDING" : statusValue || "PENDING"}
                                </div>

                                {/* Date Text */}
                                <div className="text-secondary" style={{ fontSize: "0.65rem", marginTop: "2px" }}>
                                    {formatDate(dateValue) || "--"}
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
            
            <div className="mt-5 d-flex justify-content-center gap-3">
                <button className="btn btn-outline-secondary px-4" onClick={() => navigate(-1)}>
                    Back
                </button>
            </div>
        </div>
    );
}

export default ApplicationTrackerPage;