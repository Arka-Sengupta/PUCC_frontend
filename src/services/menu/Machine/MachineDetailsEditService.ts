// 1. Export the interface so it can be shared between this service and your UI component
export interface MachineFormData {
    machine_type: string;
    man_name: string;
    mod_name: string;
    app_type: string;
    serial_no: string;
    appr: string;
    app_date: string;
    app_date_upto: string;
    man_year: string;
    lambda_test: boolean;
    rect_det: string;
    rect_type_appr: string;
    bs_norms: string;
    amc_date: string;
    amc_exp_date: string;
    calb_from_date: string;
    calb_to_date: string;
    document: File | null;
}

export const machineDetailsService = {
    saveData: async (data: MachineFormData): Promise<void> => {
        try {

            await new Promise(resolve => setTimeout(resolve, 1000));
            console.table(data);
            console.log("Document File Object:", data.document);
        } catch (error) {
            console.error("❌ Failed to save Machine Details:", error);
            throw error;
        }
    }
};