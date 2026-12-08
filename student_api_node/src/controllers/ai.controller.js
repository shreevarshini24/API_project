const get_gemini_client = require("../config/gemini");

const ask_ai = async (req, res) => {
    try {
        const { question } = req.body;

        // Check whether question is empty
        if (
            typeof question !== "string" ||
            !question.trim()
        ) {
            return res.status(400).json({
                success: false,
                message: "Please enter a valid question"
            });
        }

        // Get Gemini client
        const ai = get_gemini_client();

        // Generate AI response
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: question.trim()
        });

        const answer = response.text;

        return res.status(200).json({
            success: true,
            message: "AI response generated successfully",
            answer: answer
        });

    } catch (error) {
        console.error("AI controller error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Unable to generate AI response"
        });
    }
};

module.exports = { ask_ai };