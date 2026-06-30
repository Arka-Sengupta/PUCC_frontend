export const workPlaceChangeService = {
    saveData: async (data: any): Promise<void> => {
        try {
            console.log("Initiating Save for Work Place Change...");
            
            console.log("Form Data Payload:", data);
            console.table(data);
            
        } catch (error) {
            console.error("Error saving data:", error);
            throw error;
        }
    }
};