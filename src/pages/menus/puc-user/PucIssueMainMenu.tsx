import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../../../assets/styles/dashboardmenu.css";
import { getVehicleDetails } from "../../../services/menu/PUCC_center/issuePucService";
const IssuePucMain = () => {

    const navigate = useNavigate();
    const [vehicleNumber, setVehicleNumber] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleShow = async (e?:React.SyntheticEvent<HTMLFormElement>): Promise<void> => {
        if (e) e.preventDefault();
        if (!vehicleNumber.trim()) {
            setError("Please enter vehicle number");
            return;
        }

        try {
            setError("");
            setLoading(true);

            const data = await getVehicleDetails(vehicleNumber);

            navigate("/pucc-dashboard/issue-puc", {
                state: {
                    vehicleNumber,
                    vehicleData: data
                }
            });

        } catch (err) {
            console.error(err);
            setError("Failed to fetch vehicle details");
        } finally {
            setLoading(false);
        }
    };
    return (
    <div className="container mt-4" id="card_comp">
        <h4 className="mb-4" id="issuePUCcol">
            <strong>Issue PUC</strong>
        </h4>

       
        <form className="row justify-content-center mb-3" onSubmit={handleShow}>
            <div className="col-md-4 d-flex flex-column align-items-center">
                
                <label className="w-100 text-start">
                    Vehicle Number <span className="text-danger">*</span>
                </label>

                <input
                    className="form-control text-center mb-4"
                    placeholder="Enter Vehicle Number.."
                    value={vehicleNumber}
                    onChange={(e) => setVehicleNumber(e.target.value)}
                />

                {error && (
                    <small className="text-danger mt-1">{error}</small>
                )}

                <br />

                <button
                    type="submit" // Add this so the form knows this is the submit button
                    className="btn btn-outline-secondary"
                    disabled={loading}
                >
                    {loading ? "Loading..." : "Show"}
                </button>
            </div>
        </form>
    </div>
);
};

export default IssuePucMain;