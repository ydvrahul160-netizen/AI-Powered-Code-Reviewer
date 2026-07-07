const aiService = require("../services/ai.service");

module.exports.getReview = async (req, res) => {
  try {
    const code = req.body.code;

    if (!code) {
      return res.status(400).json({
        success: false,
        message: "Code is required."
      });
    }

    const response = await aiService(code);

    res.status(200).json({
      success: true,
      review: response
    });

  } catch (error) {
    console.error("AI review error:", error);

    if (error.status === 429) {
      return res.status(429).json({
        success: false,
        message:
          "🚫 AI quota exceeded. Please try again later or use another API key."
      });
    }

    res.status(500).json({
      success: false,
      message: "Something went wrong while generating the review."
    });
  }
};