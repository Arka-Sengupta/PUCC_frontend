export const getReportData = async (): Promise<any[]> => {
  return [
    {
      officeName: "Mumbai RTO",
      puccCentreCode: "MUM-01",
      puccAuthorisedName: "ABC Center",
      mobileNumber: "9876543210",
      pucCenterCompleteAddress: "123 Main St, Mumbai",
      certIssue2W: 50,
      certIssue2WFees: 1500,
      certIssue3W: 20,
      certIssue3WFees: 800,
      certIssue4W: 30,
      certIssue4WFees: 1500,
      certIssueMedium: 10,
      certIssueMediumFees: 700,
      certIssueHeavy: 5,
      certIssueHeavyFees: 500
    },
    {
      officeName: "Pune RTO",
      puccCentreCode: "PUN-02",
      puccAuthorisedName: "XYZ Center",
      mobileNumber: "9876543211",
      pucCenterCompleteAddress: "456 High St, Pune",
      certIssue2W: 40,
      certIssue2WFees: 1200,
      certIssue3W: 15,
      certIssue3WFees: 600,
      certIssue4W: 25,
      certIssue4WFees: 1250,
      certIssueMedium: 8,
      certIssueMediumFees: 560,
      certIssueHeavy: 3,
      certIssueHeavyFees: 300
    }
  ];
};
