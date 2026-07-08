export const getReportData = async (): Promise<any[]> => {
  return [
    {
      vchtype: "Two Wheeler",
      vchCategory: "L1",
      certificarteCount: 1500,
      govtShare: 30000,
      centreShare: 45000
    },
    {
      vchtype: "Four Wheeler",
      vchCategory: "M1",
      certificarteCount: 800,
      govtShare: 40000,
      centreShare: 80000
    }
  ];
};
