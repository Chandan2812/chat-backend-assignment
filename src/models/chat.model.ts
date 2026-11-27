const pool = require("../config/db");

async function createChat(userAId: string, userBId: string) {
  const client = await pool.connect();

  try {
    await client.query("BEGIN");

    // Create chat
    const chatResult = await client.query(
      "INSERT INTO chats DEFAULT VALUES RETURNING id",
    );

    const chatId = chatResult.rows[0].id;

    // Add both users to chat
    await client.query(
      `INSERT INTO chat_members (chat_id, user_id)
       VALUES ($1, $2), ($1, $3)`,
      [chatId, userAId, userBId],
    );

    await client.query("COMMIT");

    return chatId;
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
  }
}

async function getUserChats(userId: string) {
  const result = await pool.query(
    `
    SELECT
      c.id AS chat_id,
      c.created_at,
      (
        SELECT json_agg(cm.user_id)
        FROM chat_members cm
        WHERE cm.chat_id = c.id
      ) AS members
    FROM chats c
    INNER JOIN chat_members current_member
      ON current_member.chat_id = c.id
    WHERE current_member.user_id = $1
    ORDER BY c.created_at DESC
    `,
    [userId],
  );

  return result.rows;
}

module.exports = {
  createChat,
  getUserChats,
};
