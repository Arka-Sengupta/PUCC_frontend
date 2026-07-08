export const getReportData = async (): Promise<any[]> => {
  return [
    {
      ofcName: "Mumbai RTO",
      totCentre: 120,
      totalCertificate: 15000
    },
    {
      ofcName: "Pune RTO",
      totCentre: 95,
      totalCertificate: 11000
    },
    {
      ofcName: "Nagpur RTO",
      totCentre: 50,
      totalCertificate: 6000
    }
  ];
};
