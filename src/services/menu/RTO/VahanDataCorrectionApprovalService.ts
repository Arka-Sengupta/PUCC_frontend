// VahanDataCorrectionApprovalService — submit action + data fetching
// When real API is ready, replace mock data with API calls

export interface VahanDataType {
  RegdNo: string;
  ReqType: string;
  ReqDate: string;
  stateCode: string;
  StateName: string;
  OfficeCode: string;
  OfficeName: string;
  ReqCenterCode: string;
  ReqCenterStateCode: string;
  ReqCenterOfficeCode: string;
}

export const getVahanDataCorrectionRecords = async (): Promise<VahanDataType[]> => {
  // TODO: Replace with API call: return await apiClient.get('/rto/vahan-data-corrections')
  return [
    { RegdNo: "WB1234", ReqType: "Vehicle Norms", ReqDate: "01/01/2026", stateCode: "WB", StateName: "West Bengal", OfficeCode: "4", OfficeName: "Kolkata RTO", ReqCenterCode: "CG0101", ReqCenterStateCode: "CG", ReqCenterOfficeCode: "11" },
    { RegdNo: "MH02AB5678", ReqType: "Transfer of Ownership", ReqDate: "15/02/2026", stateCode: "MH", StateName: "Maharashtra", OfficeCode: "2", OfficeName: "Andheri RTO", ReqCenterCode: "MH0201", ReqCenterStateCode: "MH", ReqCenterOfficeCode: "2" },
    { RegdNo: "DL01CD9012", ReqType: "Vehicle Norms", ReqDate: "10/03/2026", stateCode: "DL", StateName: "Delhi", OfficeCode: "1", OfficeName: "Mall Road RTO", ReqCenterCode: "DL0105", ReqCenterStateCode: "DL", ReqCenterOfficeCode: "1" },
    { RegdNo: "KA03EF3456", ReqType: "Transfer of Ownership", ReqDate: "22/04/2026", stateCode: "KA", StateName: "Karnataka", OfficeCode: "3", OfficeName: "Kasturinagar RTO", ReqCenterCode: "KA0302", ReqCenterStateCode: "KA", ReqCenterOfficeCode: "3" },
    { RegdNo: "TN09GH7890", ReqType: "Vehicle Norms", ReqDate: "05/05/2026", stateCode: "TN", StateName: "Tamil Nadu", OfficeCode: "9", OfficeName: "Chennai West RTO", ReqCenterCode: "TN0910", ReqCenterStateCode: "TN", ReqCenterOfficeCode: "9" },
    { RegdNo: "GJ01IJ1234", ReqType: "Vehicle Norms", ReqDate: "18/06/2026", stateCode: "GJ", StateName: "Gujarat", OfficeCode: "1", OfficeName: "Ahmedabad RTO", ReqCenterCode: "GJ0104", ReqCenterStateCode: "GJ", ReqCenterOfficeCode: "1" },
    { RegdNo: "UP32KL5678", ReqType: "Transfer of Ownership", ReqDate: "30/07/2026", stateCode: "UP", StateName: "Uttar Pradesh", OfficeCode: "32", OfficeName: "Lucknow RTO", ReqCenterCode: "UP3208", ReqCenterStateCode: "UP", ReqCenterOfficeCode: "32" },
  ];
};

const VahanDataCorrectionApprovalService = (data: any) => {
  console.log(data);
};
export default VahanDataCorrectionApprovalService;