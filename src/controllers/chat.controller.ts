const chatModel = require("../models/chat.model");

async function createChat(req: any, res: any) {
  try {
    const { userAId, userBId } = req.body;

    // Basic validation
    if (!userAId || !userBId) {
      return res.status(400).json({
        success: false,
        message: "Both userAId and userBId are required",
      });
    }

    if (userAId === userBId) {
      return res.status(400).json({
        success: false,
        message: "Users must be different",
      });
    }

    const chatId = await chatModel.createChat(userAId, userBId);

    res.status(201).json({
      success: true,
      message: "Chat created successfully",
      chatId,
    });
  } catch (error) {
    console.error("Create chat error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to create chat",
    });
  }
}

module.exports = {
  createChat,
};
