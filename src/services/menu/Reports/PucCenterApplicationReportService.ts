export const getReportData = async (): Promise<any[]> => {
  return [
    {
      districtName: "Pune",
      pendingAppStarting: 15,
      receiveAppDuring: 30,
      totalPendingApp: 45,
      disposedApp: 25,
      pendingAppEnd: 20,
      pendingAppMoreThan7Days: 5
    },
    {
      districtName: "Nagpur",
      pendingAppStarting: 10,
      receiveAppDuring: 20,
      totalPendingApp: 30,
      disposedApp: 25,
      pendingAppEnd: 5,
      pendingAppMoreThan7Days: 1
    }
  ];
};
