
export const generateBotResponse = async (userText: string): Promise<string> => {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 1000));

    // Simple mock response logic
    const lowerText = userText.toLowerCase();

    if (lowerText.includes('hello') || lowerText.includes('hi')) {
        return "Hello! How can I assist you with Oncogen's solutions today?";
    }

    if (lowerText.includes('cancer') || lowerText.includes('oncology')) {
        return "Oncogen specializes in precision oncology, leveraging AI to develop targeted therapies. Would you like to know more about our pipeline?";
    }

    if (lowerText.includes('price') || lowerText.includes('cost')) {
        return "For pricing information, please contact our sales team directly through the 'Contact Us' section.";
    }

    return "Thank you for your interest. I'm a demo assistant. For specific medical or business inquiries, please refer to our official documentation or contact support.";
};
