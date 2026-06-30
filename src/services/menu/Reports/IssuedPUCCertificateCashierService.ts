// Auto-generated service for IssuedPUCCertificateCashier
// When real API is ready, replace mock data with API calls

export const getReportData = async (): Promise<any[]> => {
  // TODO: Replace with API call: return await apiClient.get('/reports/...')
  return [
    {
        SNo: "1",
        PUCCNo: "WB1234567890",
        PUCCcntrNm: "Kolkata Emission Testing Center",
        RTO:"ABC",
        Add:"HSC HSK",
        NoOfVehChecked:"100",
        Passed:"80",
        PassPercent:"80%",
        NoticeIssued:"No",
        FailPercent:"20",
        MachType:"Petrol"
        
    },
    {
        SNo: "2",
        PUCCNo: "WB1234367890",
        PUCCcntrNm: "Mumbai Emission Testing Center",
        RTO:"ABC",
        Add:"HSC HSK",
        NoOfVehChecked:"100",
        Passed:"60",
        PassPercent:"60%",
        NoticeIssued:"Yes",
        FailPercent:"40",
        MachType:"Diesel"
    },
    {
        SNo: "3",
        PUCCNo: "WB1234567891",
        PUCCcntrNm: "Delhi Emission Testing Center",
        RTO:"ABC",
        Add:"HSC HSK",
        NoOfVehChecked:"100",
        Passed:"100",
        PassPercent:"100%",
        NoticeIssued:"No",
        FailPercent:"0",
        MachType:"Petrol"
    },
];
};
