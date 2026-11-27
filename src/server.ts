require("dotenv").config();

const express = require("express");
const pool = require("./config/db");
const firestore = require("./config/firebase");
const chatRoutes = require("./routes/chat.routes");
const userController = require("./controllers/user.controller");

const app = express();

app.use(express.json());

app.use("/chat", chatRoutes);

// Get all chats for a user
app.get("/user/:userId/chats", userController.getUserChats);

app.get("/", (req: any, res: any) => {
  res.json({
    success: true,
    message: "Chat backend is running",
  });
});

app.get("/db-test", async (req: any, res: any) => {
  try {
    const result = await pool.query("SELECT NOW()");

    res.json({
      success: true,
      message: "PostgreSQL connected successfully",
      time: result.rows[0].now,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Database connection failed",
    });
  }
});

app.get("/firebase-test", async (req: any, res: any) => {
  try {
    await firestore.listCollections();

    res.json({
      success: true,
      message: "Firebase Firestore connected successfully",
    });
  } catch (error) {
    console.error("Firebase connection error:", error);

    res.status(500).json({
      success: false,
      message: "Firebase connection failed",
    });
  }
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
