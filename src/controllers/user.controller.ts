const chatModel = require("../models/chat.model");

async function getUserChats(req: any, res: any) {
  try {
    const { userId } = req.params;

    if (!userId) {
      return res.status(400).json({
        success: false,
        message: "userId is required",
      });
    }

    const chats = await chatModel.getUserChats(userId);

    res.status(200).json({
      success: true,
      message: "User chats fetched successfully",
      count: chats.length,
      chats,
    });
  } catch (error) {
    console.error("Get user chats error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch user chats",
    });
  }
}

module.exports = { getUserChats };
