export const getReportData = async (): Promise<any[]> => {
  return [
    {
      applicationId: "APP-001",
      puccCentreName: "Green Earth PUC",
      puccCentreAddress: "Road 1, City Center",
      applicationDate: "2023-01-15",
      applicationPurpose: "New Registration",
      oldPucCentre: "N/A",
      oldPucCenterCode: "N/A"
    },
    {
      applicationId: "APP-002",
      puccCentreName: "Eco Drive PUC",
      puccCentreAddress: "Avenue 5, North Side",
      applicationDate: "2023-02-20",
      applicationPurpose: "Renewal",
      oldPucCentre: "Eco Drive Old",
      oldPucCenterCode: "ECO-110"
    }
  ];
};
