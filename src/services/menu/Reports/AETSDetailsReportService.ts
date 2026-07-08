export const getReportData = async (): Promise<any[]> => {
  return [
    {
      districtName: "Mumbai",
      aetsCount: 15,
      celebrationCount: 20,
      aetsdepositAmount: 50000
    },
    {
      districtName: "Pune",
      aetsCount: 10,
      celebrationCount: 12,
      aetsdepositAmount: 35000
    }
  ];
};
