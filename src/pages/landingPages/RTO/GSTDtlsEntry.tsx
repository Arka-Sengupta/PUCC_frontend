import { useState } from "react";
import "../../../assets/styles/dashboardmenu.css"
import GSTDtlsEntryService from "../../../services/menu/RTO/GSTDtlsEntryService";
interface DataType {
    id:string;
    CenterCode:string;
    Centername: string;
    Add: string;
    AuthPersonName:string;
    Mob: string;
    OffNum:string;
    Email: string;
    GstNum:string;
}

const centerDatabase: Record<string, DataType> = {
    a: {id:"a", Centername: "Center A", CenterCode: "WB0101", Email: "ABC@mail.com", Mob: "9999999999", Add: "XYZ", AuthPersonName:"ABCD",OffNum:"6666666666",GstNum:"ABCD1234"},
    b: {id:"b", Centername: "Center B", CenterCode: "AP0101", Email: "XYZ@mail.com", Mob: "8888888888", Add: "ABC", AuthPersonName:"ABCD",OffNum:"6666666666",GstNum:"ABCD1234"},
    c: {id:"c", Centername: "Center C", CenterCode: "MP0101", Email: "ASD@mail.com", Mob: "7777777777", Add: "QWE", AuthPersonName:"ABCD",OffNum:"6666666666",GstNum:"ABCD1234"},
    d: {id:"d", Centername: "Center D", CenterCode: "UP0101", Email: "QWE@mail.com", Mob: "6666666666", Add: "RST", AuthPersonName:"ABCD",OffNum:"6666666666",GstNum:"ABCD1234"},
    e: {id:"e", Centername: "Center E", CenterCode: "MH0101", Email: "GHI@mail.com", Mob: "5555555555", Add: "TUV", AuthPersonName:"ABCD",OffNum:"6666666666",GstNum:"ABCD1234"},
};
const GSTDtlsEntry = () => {
    const [selectedCenter, setSelectedCenter] = useState<DataType | null>(null);
    const handleSelectChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        const centerId = e.target.value;
        if (centerId && centerDatabase[centerId]) {
            setSelectedCenter(centerDatabase[centerId]);
        } else {
            setSelectedCenter(null);
        }
    };
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setSelectedCenter(prevState => {
            if (!prevState) return null;
            return {
                ...prevState,
                [name]: value
            };
        });
    };
    const handleSubmit = () =>{
        GSTDtlsEntryService(selectedCenter);
    }
    const handleReset = () => {
    if (selectedCenter && selectedCenter.id) {
        setSelectedCenter(centerDatabase[selectedCenter.id]);
    }
};

    return(
        
            <div className="container" id="card_comp">
                
                <div className="bg-white p-4 rounded-3 shadow-sm border mb-4">
                    <h4 id="issuePUCcol" className="mb-4">
                        <strong>Edit User Details</strong>
                    </h4>
                    <div className="mb-4">
                    <label>User Name <span className="text-danger">*</span></label>
                    <select
                        className="form-select"
                        onChange={handleSelectChange}
                        value={selectedCenter ? selectedCenter.id : ""}
                    >
                        <option value="">Select PUC Center Code</option>
                        <option value="a">WB0101</option>
                        <option value="b">AP0101</option>
                        <option value="c">MP0101</option>
                        <option value="d">UP0101</option>
                        <option value="e">MH0101</option>
                    </select>
                    {selectedCenter&&(
                        <div>
                            <label>PUC Center Name <span className="text-danger">*</span></label>
                            <div>
                                <input
                                    disabled
                                    className="form-control"
                                    value={selectedCenter.Centername}
                                />
                            </div>
                            <label>Address 1 <span className="text-danger">*</span></label>
                            <div>
                                <input
                                    disabled
                                    className="form-control"
                                    value={selectedCenter.Add}
                                />
                            </div>
                            <label>Authorised Person Name</label>
                            <div>
                                <input
                                    disabled
                                    className="form-control"
                                    value={selectedCenter.AuthPersonName}
                                />
                            </div>
                            <label>Mobile Number</label>
                            <div>
                                <input
                                    disabled
                                    className="form-control"
                                    value={selectedCenter.Mob}
                                />
                            </div>
                            <label>Office Number</label>
                            <div>
                                <input
                                    disabled
                                    className="form-control"
                                    value={selectedCenter.OffNum}
                                />
                            </div>
                            <label>Email ID <span className="text-danger">*</span></label>
                            <div>
                                <input
                                    disabled
                                    className="form-control"
                                    value={selectedCenter.Email}
                                />
                            </div>
                            <label>GST Number</label>
                            <div>
                                <input
                                    name = "GstNum"
                                    onChange={handleChange}
                                    className="form-control"
                                    value={selectedCenter.GstNum}
                                />
                            </div>
                        </div>
                    )}
                </div>
                <div className="d-flex flex-row justify-content-center text-center gap-2">
                    <button
                    className="btn btn-sm btn-outline-secondary"
                    onClick={handleSubmit}
                    >
                        Update
                    </button>
                    <button
                    className="btn btn-sm btn-outline-secondary"
                    onClick={handleReset}
                    >
                        Reset
                    </button>
                </div>               
                </div>
            </div>
        
    );
}

export default GSTDtlsEntry;