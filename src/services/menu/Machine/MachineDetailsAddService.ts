export const machineDetailsAddService = {
    saveData: async (data: any): Promise<void> => {
        try {            
            // Log the payload as an object
            console.log("Form Data Payload:", data);
            console.table(data);
        } catch (error) {
            console.error("Error saving data:", error);
            throw error;
        }
    }
};