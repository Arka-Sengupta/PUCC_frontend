import "../../../assets/styles/dashboardmenu.css"
const CenterMobileConfigPage = () =>{
    const labelStyle = { width: "180px", textAlign: "right" as const };
    const inputStyle = { width: "350px" };
    return(
        <div id="card_comp" className="container mt-4">
            <h4 id="issuePUCcol" className="mb-4">
                <strong>Issue of PUCC Mobile Data Center Reset Location Configuration</strong>
            </h4>
            <form className="d-flex flex-column align-items-center mb-3">
                <div className="d-flex align-items-center mb-1">
                <label className="me-3 mb-2" style={labelStyle}>
                    Existing Mobile Number List <span className="text-danger">*</span>
                </label>
                <select
                className="form-select"
                style={inputStyle}

                >
                    <option value="">Select Mobile Number</option>
                </select>
            </div>
            </form>
        </div>
    );
}
export default CenterMobileConfigPage