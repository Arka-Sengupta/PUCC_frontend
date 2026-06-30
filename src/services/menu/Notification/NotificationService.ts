// NotificationService — download action + data fetching
// When real API is ready, replace mock data with API calls

export interface NotificationRecord {
  id: number;
  NotificationNo: string;
  StateName: string;
  NotificationDate: string;
  NotificationDesc: string;
  fileDownload: string;
}

export const getNotifications = async (): Promise<NotificationRecord[]> => {
  // TODO: Replace with API call: return await apiClient.get('/notifications')
  return [
    { id: 1,  NotificationNo: "NOTIF-001", StateName: "West Bengal",    NotificationDate: "05-05-2026", NotificationDesc: "PUCC Validity Extension Guidelines",         fileDownload: "Download" },
    { id: 2,  NotificationNo: "NOTIF-002", StateName: "Maharashtra",    NotificationDate: "10-05-2026", NotificationDesc: "Revised Emission Testing Fee",               fileDownload: "Download" },
    { id: 3,  NotificationNo: "NOTIF-003", StateName: "Karnataka",      NotificationDate: "12-05-2026", NotificationDesc: "New Center Setup Requirements",              fileDownload: "Download" },
    { id: 4,  NotificationNo: "NOTIF-004", StateName: "Delhi",          NotificationDate: "15-05-2026", NotificationDesc: "Mandatory BS-VI Calibration Updates",        fileDownload: "Download" },
    { id: 5,  NotificationNo: "NOTIF-005", StateName: "West Bengal",    NotificationDate: "20-05-2026", NotificationDesc: "Digital Certificate Mandate",                fileDownload: "Download" },
    { id: 6,  NotificationNo: "NOTIF-006", StateName: "Gujarat",        NotificationDate: "22-05-2026", NotificationDesc: "Suspension of non-compliant centers",        fileDownload: "Download" },
    { id: 7,  NotificationNo: "NOTIF-007", StateName: "Tamil Nadu",     NotificationDate: "01-06-2026", NotificationDesc: "Monsoon Safety Check Drives",                fileDownload: "Download" },
    { id: 8,  NotificationNo: "NOTIF-008", StateName: "Kerala",         NotificationDate: "05-06-2026", NotificationDesc: "Integration with VAHAN Database",            fileDownload: "Download" },
    { id: 9,  NotificationNo: "NOTIF-009", StateName: "Uttar Pradesh",  NotificationDate: "10-06-2026", NotificationDesc: "Penalty for Expired PUCC Increased",         fileDownload: "Download" },
    { id: 10, NotificationNo: "NOTIF-010", StateName: "Rajasthan",      NotificationDate: "12-06-2026", NotificationDesc: "Audit Schedule for Q3 2026",                 fileDownload: "Download" },
    { id: 11, NotificationNo: "NOTIF-011", StateName: "Maharashtra",    NotificationDate: "15-06-2026", NotificationDesc: "Equipment Calibration Deadlines",            fileDownload: "Download" },
    { id: 12, NotificationNo: "NOTIF-012", StateName: "West Bengal",    NotificationDate: "18-06-2026", NotificationDesc: "Update on Mobile Testing Units",             fileDownload: "Download" },
  ];
};

export const NotificationService = () => {
  console.log("Notification download triggered");
};