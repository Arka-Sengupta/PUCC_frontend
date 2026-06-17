import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../../../assets/styles/dashboardmenu.css";
import { getApplicationDetails } from "../../../services/landing/ApplicationTrackerService";
const ApplicationTrackerMainPage = () =>{
    const [applicationNumber,SetApplicationNumber] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleShow = async (e?:React.SyntheticEvent<HTMLFormElement>): Promise<void> => {
            if (e) e.preventDefault();
            if (!applicationNumber.trim()) {
                setError("Please enter Application number");
                return;
            }
            try {
                setError("");
                setLoading(true);
    
                const data = await getApplicationDetails(applicationNumber);
    
                navigate("/view-application-status", {
                    state: {
                        applicationNumber,
                        applicationData: data
                    }
                });
    
            } catch (err) {
                console.error(err);
                setError("Failed to fetch Application details");
            } finally {
                setLoading(false);
            }
        };
    
    return(
        <div className="container mt-4 " id="card_comp">
            <h4 className="mb-4" id="issuePUCcol">
            <strong>Track your PUC Application</strong>
        </h4>
        <form className="row justify-content-center mb-3" onSubmit={handleShow}>
            <div className="col-md-4 d-flex flex-column align-items-center">
                
                <label className="w-100 text-start">
                    PUC Application Number<span className="text-danger">*</span>
                </label>

                <input
                    className="form-control text-center mb-2"
                    placeholder="Enter PUC Application Number.."
                    value={applicationNumber}
                    onChange={(e) => SetApplicationNumber(e.target.value)}
                />
                {error && (
                    <small className="text-danger mt-1">{error}</small>
                )}
                <br />
                <button
                    type="submit"
                    className="btn btn-outline-secondary"
                    disabled={loading}
                >
                    {loading ? "Loading..." : "Show"}
                </button>
            </div>
        </form>
        </div>
    );
}
export default ApplicationTrackerMainPage