// Report services: MachineAMCReport (shared across roles)
// When real API is ready, replace the return values with API calls

export interface MachineAMCRecord {
  SNo: string;
  ApplicationDate: string;
  ApplicationID: string;
  PucCenterCode: string;
  From: string;
  To: string;
}

export const getMachineAMCReportData = async (): Promise<MachineAMCRecord[]> => {
  // TODO: Replace with API call: return await apiClient.get('/reports/machine-amc')
  return [
    { SNo: "1", ApplicationDate: "10-Mar-2020", ApplicationID: "1001", PucCenterCode: "ABC", From: "01-Jan-2026", To: "01-Jan-2027" },
    { SNo: "2", ApplicationDate: "10-Apr-2020", ApplicationID: "1002", PucCenterCode: "ABC", From: "02-Jan-2026", To: "02-Jan-2027" },
    { SNo: "3", ApplicationDate: "11-Apr-2024", ApplicationID: "1003", PucCenterCode: "ABC", From: "03-Jan-2026", To: "03-Jan-2027" },
    { SNo: "4", ApplicationDate: "10-Jan-2020", ApplicationID: "1004", PucCenterCode: "ABC", From: "04-Jan-2026", To: "04-Jan-2027" },
    { SNo: "5", ApplicationDate: "10-Jul-2020", ApplicationID: "1005", PucCenterCode: "ABC", From: "05-Jan-2026", To: "05-Jan-2027" },
    { SNo: "6", ApplicationDate: "10-Mar-2026", ApplicationID: "1006", PucCenterCode: "ABC", From: "06-Jan-2026", To: "06-Jan-2027" },
    { SNo: "7", ApplicationDate: "09-Feb-2020", ApplicationID: "1007", PucCenterCode: "ABC", From: "07-Jan-2026", To: "07-Jan-2027" },
    { SNo: "8", ApplicationDate: "15-May-2021", ApplicationID: "1008", PucCenterCode: "ABC", From: "08-Jan-2026", To: "08-Jan-2027" },
    { SNo: "9", ApplicationDate: "22-Jun-2022", ApplicationID: "1009", PucCenterCode: "ABC", From: "09-Jan-2026", To: "09-Jan-2027" },
    { SNo: "10", ApplicationDate: "30-Nov-2023", ApplicationID: "1010", PucCenterCode: "ABC", From: "10-Jan-2026", To: "10-Jan-2027" },
  ];
};
