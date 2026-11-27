# Chat Backend Assignment

A chat backend built with **Node.js, TypeScript, Express, PostgreSQL,
and Firebase Firestore**.

PostgreSQL stores chat and membership data, while Firestore stores
messages, read receipts, and last-seen information.

## Tech Stack

-   Node.js
-   TypeScript
-   Express.js
-   PostgreSQL
-   Firebase Firestore
-   Firebase Admin SDK
-   Docker / Docker Compose
-   Postman

## Features

-   Create a chat between two users
-   Send messages
-   Retrieve chat messages with a configurable limit
-   Mark messages as read
-   Update last-seen status
-   Retrieve chats for a user
-   PostgreSQL for relational chat and member records
-   Firestore for chat messages and message-related metadata

## Project Structure

``` text
chat-backend-assignment/
├── credentials/                 # Firebase service account (not committed)
├── src/
│   ├── config/
│   │   ├── db.ts
│   │   └── firebase.ts
│   ├── controllers/
│   │   ├── chat.controller.ts
│   │   ├── message.controller.ts
│   │   └── user.controller.ts
│   ├── models/
│   │   ├── chat.model.ts
│   │   ├── chatMember.model.ts
│   │   └── message.model.ts
│   ├── routes/
│   │   └── chat.routes.ts
│   └── server.ts
├── schema.sql
├── docker-compose.yml
├── .env                         # local configuration (not committed)
├── .gitignore
├── package.json
└── tsconfig.json
```

## Prerequisites

Install the following before running the project:

-   Node.js and npm
-   Docker Desktop
-   Git
-   A Firebase project with Cloud Firestore enabled

## Getting Started

### 1. Clone the repository

``` bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd chat-backend-assignment
```

### 2. Install dependencies

``` bash
npm install
```

### 3. Start PostgreSQL

Start the database container:

``` bash
docker compose up -d
```

### 4. Create the database schema

Execute the SQL in `schema.sql` against the PostgreSQL database created
by Docker Compose.

For example, if `psql` is installed locally, use the database
credentials configured in `docker-compose.yml`:

``` bash
psql -h localhost -U chatuser -d chatdb -f schema.sql
```

### 5. Configure environment variables

Create a `.env` file in the project root:

``` env
PORT=5000

DB_HOST=localhost
DB_PORT=5432
DB_USER=chatuser
DB_PASSWORD=chatpassword
DB_NAME=chatdb
```

Use values that match your local PostgreSQL configuration.

### 6. Configure Firebase

1.  Create a Firebase project.
2.  Enable Cloud Firestore.
3.  Generate a Firebase Admin SDK service-account key.
4.  Create a `credentials` folder in the project root.
5.  Save the service-account JSON file as:

``` text
credentials/firebase-service-account.json
```

**Never commit the service-account file or `.env` file.** They are
excluded by `.gitignore`.

### 7. Run the development server

``` bash
npm run dev
```

The server runs at:

``` text
http://localhost:5000
```

## API Documentation

All mandatory APIs have been implemented and tested with Postman.

### 1. Create Chat

**Method:** `POST`

**Endpoint:**

``` http
/chat/create
```

**Request body:**

``` json
{
  "userAId": "user-101",
  "userBId": "user-202"
}
```

**Example success response:**

``` json
{
  "success": true,
  "message": "Chat created successfully",
  "chatId": "CHAT_ID"
}
```

### 2. Send Message

**Method:** `POST`

**Endpoint:**

``` http
/chat/:chatId/message/send
```

**Request body:**

``` json
{
  "senderId": "user-101",
  "text": "Hello!"
}
```

**Example success response:**

``` json
{
  "success": true,
  "message": "Message sent successfully",
  "messageId": "MESSAGE_ID"
}
```

Messages are stored in Firestore with a server-generated timestamp.

### 3. Get Messages

**Method:** `GET`

**Endpoint:**

``` http
/chat/:chatId/messages?limit=50
```

The `limit` query parameter is optional and defaults to `50`. The
current implementation validates limits from `1` to `100`.

**Example success response:**

``` json
{
  "success": true,
  "message": "Messages fetched successfully",
  "count": 1,
  "messages": [
    {
      "messageId": "MESSAGE_ID",
      "senderId": "user-101",
      "text": "Hello!",
      "createdAt": "FIRESTORE_TIMESTAMP"
    }
  ]
}
```

### 4. Mark Message as Read

**Method:** `POST`

**Endpoint:**

``` http
/chat/:chatId/message/:messageId/read
```

**Request body:**

``` json
{
  "userId": "user-202"
}
```

**Example success response:**

``` json
{
  "success": true,
  "message": "Message marked as read successfully"
}
```

Read receipts are stored in Firestore.

### 5. Update Last Seen

**Method:** `POST`

**Endpoint:**

``` http
/chat/:chatId/lastseen
```

**Request body:**

``` json
{
  "userId": "user-202",
  "messageId": "MESSAGE_ID"
}
```

**Example success response:**

``` json
{
  "success": true,
  "message": "Last seen updated successfully"
}
```

### 6. Get User Chats

**Method:** `GET`

**Endpoint:**

``` http
/user/:userId/chats
```

**Example request:**

``` http
/user/user-101/chats
```

**Example success response:**

``` json
{
  "success": true,
  "message": "User chats fetched successfully",
  "count": 1,
  "chats": [
    {
      "chat_id": "CHAT_ID",
      "created_at": "TIMESTAMP",
      "members": [
        "user-101",
        "user-202"
      ]
    }
  ]
}
```

This endpoint retrieves chat records and their members from PostgreSQL.

## Database Design

### PostgreSQL

-   **`chats`**: stores chat records.
-   **`chat_members`**: stores the users belonging to each chat.

### Firestore

-   **Messages**: stores sender ID, message text, and creation
    timestamp.
-   **Read receipts**: stores read status and read timestamp per user.
-   **Last seen**: stores a user's last-seen message ID and timestamp.

## Testing

The six mandatory APIs were tested successfully using Postman:

-   Create Chat
-   Send Message
-   Get Messages
-   Mark Message as Read
-   Update Last Seen
-   Get User Chats

## Security Notes

-   `.env` is excluded from Git.
-   Firebase service-account credentials are excluded from Git.
-   `credentials/` is excluded from Git.
-   Do not publish secrets or private keys.

## Author

**Chandan Kumar**
