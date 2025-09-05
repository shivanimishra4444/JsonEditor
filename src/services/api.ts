type JsonValue = string | number | boolean | null | JsonValue[] | { [key: string]: any };

// Simulate API delay
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

// In-memory storage to simulate database
let storedData: JsonValue = {
  name: "John Doe",
  email: "john.doe@example.com",
  age: 28,
  hobbies: ["reading", "hiking", "photography", "cooking"]
};

export const mockApi = {
  // Update JSON data
  updateJsonData: async (data: JsonValue): Promise<{ success: boolean; message: string; data: JsonValue }> => {
    // Simulate network delay
    await delay(1000);
    
    // Store the updated data
    storedData = JSON.parse(JSON.stringify(data));
    
    // Download the updated JSON file
    const jsonString = JSON.stringify(data, null, 2);
    const blob = new Blob([jsonString], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'updated-data.json';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    
    // Simulate API response
    return {
      success: true,
      message: 'JSON data updated successfully! File downloaded.',
      data: storedData
    };
  },

  // Get current JSON data
  getJsonData: async (): Promise<{ success: boolean; data: JsonValue }> => {
    await delay(500);
    
    return {
      success: true,
      data: storedData
    };
  },

  // Reset to original data (for testing)
  resetData: async (): Promise<{ success: boolean; message: string }> => {
    await delay(300);
    
    storedData = {
      name: "John Doe",
      email: "john.doe@example.com",
      age: 28,
      hobbies: ["reading", "hiking", "photography", "cooking"]
    };
    
    return {
      success: true,
      message: 'Data reset to original values'
    };
  }
};
