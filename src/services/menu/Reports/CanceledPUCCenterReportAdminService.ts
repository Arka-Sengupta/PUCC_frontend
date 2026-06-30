// Auto-generated service for CanceledPUCCenterReportAdmin
// When real API is ready, replace mock data with API calls

export const getReportData = async (): Promise<any[]> => {
  // TODO: Replace with API call: return await apiClient.get('/reports/...')
  return [
    {
        sNo: "1",
        applicationID:"AB1234",
        officeName: "Contai",
        pucCenterName: "Contai Auto Care",
        pucCenterCode: "WB-CON-001",
        cancellationProcessedOn: "15-01-2026",
        OrderDateOfCancellation: "17-01-2026",
        remarks: "Non-compliance with equipment calibration",
        status: "Suspended"
    },
    {
        sNo: "2",
        applicationID:"AB5678",
        officeName: "Barasat",
        pucCenterName: "Barasat Auto Care",
        pucCenterCode: "WB-CON-002",
        cancellationProcessedOn: "15-02-2026",
        OrderDateOfCancellation: "17-02-2026",
        remarks: "Non-compliance with equipment calibration",
        status: "Suspended"
    },
    {
        sNo: "3",
        applicationID:"AB7890",
        officeName: "Barrackpore",
        pucCenterName: "Barrackpore Auto Care",
        pucCenterCode: "WB-CON-003",
        cancellationProcessedOn: "15-03-2026",
        OrderDateOfCancellation: "17-03-2026",
        remarks: "Non-compliance with equipment calibration",
        status: "Suspended"
    }
];
};
