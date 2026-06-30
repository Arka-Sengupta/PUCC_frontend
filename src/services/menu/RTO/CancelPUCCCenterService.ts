// CancelPUCCCenterService — data fetching for center cancellation
// Used by both RTO and site-verifier pages
// When real API is ready, replace mock data with API calls

export interface CenterData {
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

export const getCancelCenterDatabase = async (): Promise<Record<string, CenterData>> => {
  // TODO: Replace with API call: return await apiClient.get('/centers/cancellations')
  return {
    a: {id:"a", Centername: "Center A", CenterCode: "WB0101", Email: "ABC@mail.com", Mob: "9999999999", Add: "XYZ", Status: "Active", ManName: "Netel (India) Ltd.", ManCode: "nete", OrderDate: "", OrderCopy: null, remark:""},
    b: {id:"b", Centername: "Center B", CenterCode: "AP0101", Email: "XYZ@mail.com", Mob: "8888888888", Add: "ABC", Status: "Active", ManName: "AIRSON ELECTRONICS", ManCode: "air", OrderDate: "", OrderCopy: null , remark:""},
    c: {id:"c", Centername: "Center C", CenterCode: "MP0101", Email: "ASD@mail.com", Mob: "7777777777", Add: "QWE", Status: "Active", ManName: "AIRVISOR TECHNOLOGIES PVT. LTD.", ManCode: "airv", OrderDate: "", OrderCopy: null , remark:""},
    d: {id:"d", Centername: "Center D", CenterCode: "UP0101", Email: "QWE@mail.com", Mob: "6666666666", Add: "RST", Status: "Active", ManName: "Netel (India) Ltd.", ManCode: "nete", OrderDate: "", OrderCopy: null , remark:""},
    e: {id:"e", Centername: "Center E", CenterCode: "MH0101", Email: "GHI@mail.com", Mob: "5555555555", Add: "TUV", Status: "Active", ManName: "AIRVISOR TECHNOLOGIES PVT. LTD.", ManCode: "airv", OrderDate: "", OrderCopy: null , remark:""},
  };
};

export const cancelPuccCenter = async (pucCode: string, remarks: string) => {
  // TODO: Implement actual cancel logic
  console.log("Canceling PUC Center", pucCode, remarks);
};
