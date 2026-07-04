# Mongoos Chat App

A simple CRUD web app built with Express, MongoDB (Mongoose), and EJS. It lets you create, view, edit, and delete chat messages between two users.

## Tech Stack

- Node.js + Express
- MongoDB with Mongoose
- EJS templating
- method-override (for PUT/DELETE from HTML forms)

## Getting Started

### Prerequisites

- Node.js installed
- MongoDB running locally on `mongodb://127.0.0.1:27017`

### Installation

```bash
npm install
```

### Seed sample data (optional)

```bash
node init.js
```

### Run the app

```bash
node index.js
```

The app will be available at `http://localhost:8080`.

## Routes

| Method | Route             | Description              |
|--------|--------------------|--------------------------|
| GET    | `/chats`           | List all chats           |
| GET    | `/chats/new`        | Form to create a chat    |
| POST   | `/chats`           | Create a new chat        |
| GET    | `/chats/:id/edit`   | Form to edit a chat      |
| PUT    | `/chats/:id`        | Update a chat            |
| DELETE | `/chats/:id`        | Delete a chat            |
