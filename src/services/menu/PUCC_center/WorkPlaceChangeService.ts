

export const workPlaceChangeService = {
    saveData: async (data: any): Promise<void> => {
        try {
            console.log("Initiating Save for Work Place Change...");
            
            // Log the payload as an object
            console.log("Form Data Payload:", data);
            
            // Optional: A clean table view in the console
            console.table(data);
            
        } catch (error) {
            console.error("Error saving data:", error);
            throw error;
        }
    }
};