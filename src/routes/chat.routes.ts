const express = require("express");
const chatController = require("../controllers/chat.controller");
const messageController = require("../controllers/message.controller");

const router = express.Router();

// Create chat
router.post("/create", chatController.createChat);

// Send message
router.post("/:chatId/message/send", messageController.sendMessage);

// Get messages
router.get("/:chatId/messages", messageController.getMessages);

// Mark message as read
router.post(
  "/:chatId/message/:messageId/read",
  messageController.markMessageAsRead,
);

// Update last seen
router.post("/:chatId/lastseen", messageController.updateLastSeen);

module.exports = router;
