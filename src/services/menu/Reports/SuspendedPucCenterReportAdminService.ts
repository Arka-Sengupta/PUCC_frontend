// Auto-generated service for SuspendedPucCenterReportAdmin
// When real API is ready, replace mock data with API calls

export const getReportData = async (): Promise<any[]> => {
  // TODO: Replace with API call: return await apiClient.get('/reports/...')
  return [
    {
        sNo: "1",
        officeName: "Contai",
        pucCenterName: "Contai Auto Care",
        pucCenterCode: "WB-CON-001",
        dateOfSuspension: "15-01-2026",
        remarks: "Non-compliance with equipment calibration",
        status: "Suspended"
    },
    {
        sNo: "2",
        officeName: "Contai",
        pucCenterName: "Green Earth Emission",
        pucCenterCode: "WB-CON-012",
        dateOfSuspension: "22-03-2026",
        remarks: "Invalid licensing documents",
        status: "Suspended"
    },
    {
        sNo: "3",
        officeName: "Contai",
        pucCenterName: "Safe Drive PUC Center",
        pucCenterCode: "WB-CON-045",
        dateOfSuspension: "10-04-2026",
        remarks: "Operator negligence detected",
        status: "Suspended"
    }
];
};
