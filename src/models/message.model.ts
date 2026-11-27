const firestore = require("../config/firebase");
const { FieldValue } = require("firebase-admin/firestore");

async function sendMessage(chatId: string, senderId: string, text: string) {
  const messageRef = firestore
    .collection("chats")
    .doc(chatId)
    .collection("messages");

  const result = await messageRef.add({
    senderId,
    text,
    createdAt: FieldValue.serverTimestamp(),
  });

  return result.id;
}

async function getMessages(chatId: string, limit: number = 50) {
  const messagesRef = firestore
    .collection("chats")
    .doc(chatId)
    .collection("messages");

  const result = await messagesRef
    .orderBy("createdAt", "desc")
    .limit(limit)
    .get();

  const messages = result.docs.map((doc: any) => ({
    messageId: doc.id,
    ...doc.data(),
  }));

  return messages.reverse();
}

async function markMessageAsRead(
  chatId: string,
  messageId: string,
  userId: string,
) {
  const readReceiptRef = firestore
    .collection("chats")
    .doc(chatId)
    .collection("messages")
    .doc(messageId)
    .collection("readReceipts")
    .doc(userId);

  await readReceiptRef.set({
    userId,
    readAt: FieldValue.serverTimestamp(),
  });

  return true;
}

async function updateLastSeen(
  chatId: string,
  userId: string,
  messageId: string,
) {
  const lastSeenRef = firestore
    .collection("chats")
    .doc(chatId)
    .collection("lastSeen")
    .doc(userId);

  await lastSeenRef.set({
    userId,
    lastSeenMessageId: messageId,
    lastSeenAt: FieldValue.serverTimestamp(),
  });

  return true;
}

module.exports = {
  sendMessage,
  getMessages,
  markMessageAsRead,
  updateLastSeen,
};
