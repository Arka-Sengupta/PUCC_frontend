export const getReportData = async (): Promise<any[]> => {
  return [
    {
      stateName: "Maharashtra",
      totalFees: 5000,
      certificates: 100,
      passed: 95,
      failed: 5
    },
    {
      stateName: "Delhi",
      totalFees: 3000,
      certificates: 60,
      passed: 55,
      failed: 5
    },
    {
      stateName: "Karnataka",
      totalFees: 4500,
      certificates: 90,
      passed: 85,
      failed: 5
    }
  ];
};
