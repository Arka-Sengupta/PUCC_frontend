export const getReportData = async (): Promise<any[]> => {
  return [
    {
      rechargeDate: "2023-05-12",
      action: "Wallet Recharge",
      creditAmount: 5000,
      debitAmount: 0
    },
    {
      rechargeDate: "2023-05-15",
      action: "Certificate Issuance",
      creditAmount: 0,
      debitAmount: 50
    }
  ];
};
