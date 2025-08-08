require("dotenv").config();
const { CohereClient } = require("cohere-ai");
const { conceptExplainPrompt, questionAnswerPrompt } = require("../utils/prompts");

const cohere = new CohereClient({
  token: process.env.COHERE_API_KEY,
});


// @desc    Generate interview questions and answers using Cohere
// @route   POST /api/ai/generate-questions
// @access  Private
const generateInterviewQuestions = async (req, res) => {
  try {
    const { role, experience, topicsToFocus, numberOfQuestions } = req.body;

    if (!role || !experience || !topicsToFocus || !numberOfQuestions) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    const prompt = questionAnswerPrompt(role, experience, topicsToFocus, numberOfQuestions);

    const response = await cohere.chat({
      model: "command-r-plus",
      message: prompt,
      temperature: 0.7,
    });

    const textOutput = response.text;

    const cleanedText = textOutput
      .replace(/^```json\s*/i, "")
      .replace(/```$/, "")
      .trim();

    let data;
    try {
      data = JSON.parse(cleanedText);
    } catch (err) {
      return res.status(500).json({
        message: "Failed to parse Cohere response",
        rawOutput: cleanedText,
        error: err.message,
      });
    }

    res.status(200).json({ success: true, questions: data });
  } catch (error) {
    console.error("Cohere error:", error);
    res.status(500).json({
      message: "Failed to generate questions",
      error: error.message,
    });
  }
};

// @desc    Generate explanation for a concept or interview question
// @route   POST /api/ai/generate-explanation
// @access  Private
const generateConceptExplanation = async (req, res) => {
  try {
    const { concept } = req.body;

    if (!concept) {
      return res.status(400).json({ message: "Missing concept field" });
    }

    const prompt = conceptExplainPrompt(concept);

    const response = await cohere.chat({
      model: "command-r-plus",
      message: prompt,
      temperature: 0.7,
    });

    let explanationText = response.text;

    if (!explanationText) {
      return res.status(500).json({ message: "No explanation returned by Cohere" });
    }

    let explanationObj;
    try {
      explanationObj = JSON.parse(explanationText);
    } catch (err) {
      // Fallback to plain text if not valid JSON
      explanationObj = {
        title: concept,
        explanation: explanationText.trim(),
      };
    }

    // Return as plain text (no formatting)
    res.status(200).json({
      success: true,
      title: explanationObj.title || concept,
      explanation: explanationObj.explanation.trim(),
    });
  } catch (error) {
    console.error("Cohere error:", error);
    res.status(500).json({
      message: "Failed to generate explanation",
      error: error.message,
    });
  }
};





module.exports = {
  generateInterviewQuestions,
  generateConceptExplanation,
};
