import { useState } from "react";
import "../../assets/styles/dashboardmenu.css"
import CancelPucCenterService from "../../services/menu/site-verifier/CancelPucCenterService";

interface CenterData {
    id:string;
    Centername: string;
    CenterCode: string;
    Email: string;
    Mob: string;
    Add: string;
    Status: string;
    ManName: string;
    ManCode: string;
    OrderDate: string;
    OrderCopy: File | null;
    remark : string;
}

const centerDatabase: Record<string, CenterData> = {
    a: {id:"a", Centername: "Center A", CenterCode: "WB0101", Email: "ABC@mail.com", Mob: "9999999999", Add: "XYZ", Status: "Active", ManName: "Netel (India) Ltd.", ManCode: "nete", OrderDate: "", OrderCopy: null, remark:""},
    b: {id:"b", Centername: "Center B", CenterCode: "AP0101", Email: "XYZ@mail.com", Mob: "8888888888", Add: "ABC", Status: "Active", ManName: "AIRSON ELECTRONICS", ManCode: "air", OrderDate: "", OrderCopy: null , remark:""},
    c: {id:"c", Centername: "Center C", CenterCode: "MP0101", Email: "ASD@mail.com", Mob: "7777777777", Add: "QWE", Status: "Active", ManName: "AIRVISOR TECHNOLOGIES PVT. LTD.", ManCode: "airv", OrderDate: "", OrderCopy: null , remark:""},
    d: {id:"d", Centername: "Center D", CenterCode: "UP0101", Email: "QWE@mail.com", Mob: "6666666666", Add: "RST", Status: "Active", ManName: "Netel (India) Ltd.", ManCode: "nete", OrderDate: "", OrderCopy: null , remark:""},
    e: {id:"e", Centername: "Center E", CenterCode: "MH0101", Email: "GHI@mail.com", Mob: "5555555555", Add: "TUV", Status: "Active", ManName: "AIRVISOR TECHNOLOGIES PVT. LTD.", ManCode: "airv", OrderDate: "", OrderCopy: null , remark:""},
};

const CancelPUCCCenter = () => {
    const [charLength, setcharLength] = useState(150);
    const [selectedCenter, setSelectedCenter] = useState<CenterData | null>(null);
    const handleSelectChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        const centerId = e.target.value;
        if (centerId && centerDatabase[centerId]) {
            setSelectedCenter(centerDatabase[centerId]);
        } else {
            setSelectedCenter(null);
        }
    };
     const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    const maxSize = 200 * 1024; // 200KB in bytes
    if (file) {
        if (file.size > maxSize) {
            alert("File size exceeds 200KB.");
            event.target.value = "";
            setSelectedCenter(prev => {
                if (!prev) return null;
                return { ...prev, OrderCopy: null }; 
            });
        } else {
            console.log("Valid file selected:", file.name);
            setSelectedCenter(prev => {
                if (!prev) return null;
                return { ...prev, OrderCopy: file };
            });
        }
    }
};
    
    const handleChange = (e: React.ChangeEvent<HTMLInputElement> | React.ChangeEvent<HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        if (name === "remark") {
                setcharLength(150 - value.length);
            }
        setSelectedCenter(prevState => {
            if (!prevState) return null;
            return {
                ...prevState,
                [name]: value
            };
        });
    };

    // const handleClearSelection = () => {
    //     setSelectedCenter(null);
    // };

    const handleCancel = () =>{
        CancelPucCenterService(selectedCenter);
    }

    return (
        <div className="container mt-4" id="card_comp">
            <div className="bg-white p-4 rounded-3 shadow-sm border mb-4">
                <h3 className="mb-4">Cancel Pucc Center</h3>

                {/* Dropdown Section */}
                <div className="mb-4">
                    <select
                        className="form-select"
                        onChange={handleSelectChange}
                        value={selectedCenter ? selectedCenter.id : ""}
                    >
                        <option value="">Select Pollution Center</option>
                        <option value="a">Center A</option>
                        <option value="b">Center B</option>
                        <option value="c">Center C</option>
                        <option value="d">Center D</option>
                        <option value="e">Center E</option>
                    </select>
                </div>
            </div>

            {/* Inline Container */}
            {selectedCenter && (
                <div className="bg-white p-4 rounded-3 shadow-sm border mb-4">
                    <h5>PUCC Details</h5>
                    <hr />
                    <div className="mb-3">
                        <p className="mb-1"><strong>PUC Center Name:</strong> {selectedCenter.Centername}</p>
                        <p className="mb-1"><strong>PUC Center Code:</strong> {selectedCenter.CenterCode}</p>
                        <p className="mb-1"><strong>Email:</strong> {selectedCenter.Email}</p>
                        <p className="mb-1"><strong>Mobile:</strong> {selectedCenter.Mob}</p>
                        <p className="mb-1"><strong>Address:</strong> {selectedCenter.Add}</p>
                        <p className="mb-1"><strong>Status:</strong> {selectedCenter.Status}</p>
                    </div>

                    <h5>Machine Details</h5>
                    <hr />
                    <div className="mb-3">
                        <p className="mb-1"><strong>Manufacturer Name:</strong> {selectedCenter.ManName}</p>
                        <p className="mb-1"><strong>Manufacturer Code:</strong> {selectedCenter.ManCode}</p>
                    </div>

                    <h5>Cancellation Input</h5>
                    <hr />
                    <div className="row px-md-4 mb-3">
                        <div className="col-12 col-md-6 d-flex gap-2 mb-2 mb-md-0 align-items-center">
                            <p className="mb-0 fw-bold text-nowrap">
                                Order Date: <span className="text-danger">*</span>
                            </p>
                            <input
                                className="form-control mb-0"
                                value={selectedCenter.OrderDate}
                                onChange={handleChange}
                                name="OrderDate" 
                                type="date"
                            />
                        </div>
                    </div>

                    <div className="row px-md-4 mb-3">
                        <div className="col-12 col-md-6 d-flex align-items-center gap-3 mb-2 mb-md-0">
                            <p className="mb-0 fw-bold text-nowrap">
                                Upload Order Copy: <span className="text-danger">*</span>
                            </p>
                            <div className="flex-grow-1">
                                <input 
                                    type="file" 
                                    id="doc_upload"
                                    className="form-control" 
                                    onChange={handleFileUpload}
                                    accept=".pdf, .jpg, .jpeg, .png" 
                                />
                            </div>
                        </div>
                        
                        <div className="col-12 col-md-6 d-flex align-items-center gap-3">
                            <span className="text-danger" style={{ fontSize: "0.85rem" }}>
                                Document extension allowed as: .png, .jpg, .jpeg, .pdf format only and file size &lt; 200KB
                            </span>
                        </div>
                    </div>
                    <div className="row px-md-4 mb-3">
                        <div className="col-12 col-md-6 d-flex align-items-center gap-3 mb-2 mb-md-0">
                            <p className="mb-0 fw-bold text-nowrap">
                                Site Verifier Remark <span className="text-danger">*</span>
                            </p>
                            <div className="flex-grow-1">
                                <textarea
                                name="remark"
                                value={selectedCenter.remark}
                                onChange={handleChange}
                                className="form-control"
                                placeholder="Write remarks here...(150 characters max)"
                                maxLength={150}
                                />
                            </div>
                            <div className="text-end mt-1">
                        <small className={`fw-semibold ${charLength === 0 ? 'text-danger' : 'text-muted'}`}>
                            {charLength} characters
                        </small>
                    </div>
                        </div>
                    </div>
                    
                    <div className="d-flex gap-2 mb-3 justify-content-center">
                        <button
                            type="button"
                            className="btn btn-outline-danger"
                            onClick={handleCancel}
                        >
                            Cancel Center
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default CancelPUCCCenter;