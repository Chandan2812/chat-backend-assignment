const messageModel = require("../models/message.model");

async function sendMessage(req: any, res: any) {
  try {
    const { chatId } = req.params;
    const { senderId, text } = req.body;

    if (!senderId || !text) {
      return res.status(400).json({
        success: false,
        message: "senderId and text are required",
      });
    }

    if (typeof text !== "string" || text.trim() === "") {
      return res.status(400).json({
        success: false,
        message: "Message text cannot be empty",
      });
    }

    const messageId = await messageModel.sendMessage(
      chatId,
      senderId,
      text.trim(),
    );

    res.status(201).json({
      success: true,
      message: "Message sent successfully",
      messageId,
    });
  } catch (error) {
    console.error("Send message error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to send message",
    });
  }
}

async function getMessages(req: any, res: any) {
  try {
    const { chatId } = req.params;
    const limit = Number(req.query.limit) || 50;

    if (limit <= 0 || limit > 100) {
      return res.status(400).json({
        success: false,
        message: "Limit must be between 1 and 100",
      });
    }

    const messages = await messageModel.getMessages(chatId, limit);

    res.status(200).json({
      success: true,
      message: "Messages fetched successfully",
      count: messages.length,
      messages,
    });
  } catch (error) {
    console.error("Get messages error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch messages",
    });
  }
}

async function markMessageAsRead(req: any, res: any) {
  try {
    const { chatId, messageId } = req.params;
    const { userId } = req.body;

    if (!userId) {
      return res.status(400).json({
        success: false,
        message: "userId is required",
      });
    }

    await messageModel.markMessageAsRead(chatId, messageId, userId);

    res.status(200).json({
      success: true,
      message: "Message marked as read successfully",
    });
  } catch (error) {
    console.error("Mark message as read error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to mark message as read",
    });
  }
}

async function updateLastSeen(req: any, res: any) {
  try {
    const { chatId } = req.params;
    const { userId, messageId } = req.body;

    if (!userId || !messageId) {
      return res.status(400).json({
        success: false,
        message: "userId and messageId are required",
      });
    }

    await messageModel.updateLastSeen(chatId, userId, messageId);

    res.status(200).json({
      success: true,
      message: "Last seen updated successfully",
    });
  } catch (error) {
    console.error("Update last seen error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to update last seen",
    });
  }
}

module.exports = {
  sendMessage,
  getMessages,
  markMessageAsRead,
  updateLastSeen,
};
