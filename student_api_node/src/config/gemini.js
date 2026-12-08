const { GoogleGenAI } = require("@google/genai");

const get_gemini_client = () => {
    const ai = new GoogleGenAI({
        apiKey: process.env.GEMINI_API_KEY
    });

    return ai;
};

module.exports = get_gemini_client;