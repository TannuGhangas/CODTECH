COMPANY: CODTECH IT SOLUTIONS

NAME: TANNU

INTERN ID: CT04DY2558

DOMAIN: FULL STACK WEB DEVELOPMENT

DURATION: 4 WEEKS

MENTOR: NEELA SANTOSH

<img width="1280" height="800" alt="Image" src="https://github.com/user-attachments/assets/058305dd-21ed-4dc0-8569-e357a415a87e" />

<img width="540" height="1160" alt="Image" src="https://github.com/user-attachments/assets/c7c89798-e4bd-40ce-a686-a092ccf75a7a" />

<img width="540" height="1164" alt="Image" src="https://github.com/user-attachments/assets/73c3fc45-90c8-475c-b52d-79d5c51f90d1" />

# Real-Time Chat Application (CODTECH Project)

A full-stack, real-time chat application built using **React** for the frontend and **Node.js/Express** with **Socket.IO** for the backend, demonstrating proficiency in modern web development and real-time communication protocols.

## ✨ Features

* **Real-Time Messaging:** Instant message transmission using Socket.IO.
* **Typing Indicators:** Users see when another person is typing.
* **User Management (In-Memory/Mock):** Simple in-memory user storage for login/registration (expandable to a real database).
* **User List:** Displays a list of online users (mocked in the current Sidebar component).
* **Responsive Design:** Optimized layout for both desktop and mobile screens.
* **Modular Component Structure:** Clean, reusable React components (`Chat`, `Sidebar`, `Message`, `MessageInput`).
* **Authentication Routes:** Basic API endpoints for user login and registration.

---

## 📁 Project Structure

The project follows a standard MERN-stack-like structure, dividing the application into a `backend` (Node/Express/Socket.IO) and a `frontend` (React).



That's a fantastic set of code for a real-time chat application! The structure is clear, and you've implemented key features like real-time messaging, typing indicators, user management, and responsive design with a dark mode option (even if it's commented out in the Chat.js you provided).

Here is a README file based on your provided file structure and code snippets.

Markdown

# Real-Time Chat Application (CODTECH Project)

A full-stack, real-time chat application built using **React** for the frontend and **Node.js/Express** with **Socket.IO** for the backend, demonstrating proficiency in modern web development and real-time communication protocols.

## ✨ Features

* **Real-Time Messaging:** Instant message transmission using Socket.IO.
* **Typing Indicators:** Users see when another person is typing.
* **User Management (In-Memory/Mock):** Simple in-memory user storage for login/registration (expandable to a real database).
* **User List:** Displays a list of online users (mocked in the current Sidebar component).
* **Responsive Design:** Optimized layout for both desktop and mobile screens.
* **Modular Component Structure:** Clean, reusable React components (`Chat`, `Sidebar`, `Message`, `MessageInput`).
* **Authentication Routes:** Basic API endpoints for user login and registration.

---

## 📁 Project Structure

The project follows a standard MERN-stack-like structure, dividing the application into a `backend` (Node/Express/Socket.IO) and a `frontend` (React).

real-time-chat/
├── backend/
│   ├── models/
│   │   └── User.js           # In-memory user model logic
│   ├── routes/
│   │   └── auth.js           # Express routes for /api/auth/register and /api/auth/login
│   └── server.js             # Main Node/Express/Socket.IO server setup
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Chat.js           # Main chat component (container)
│   │   │   ├── Message.js        # Individual message bubble component
│   │   │   ├── MessageInput.js   # Input field and send button component
│   │   │   └── Sidebar.js        # Component to display online users
│   │   ├── App.js
│   │   ├── index.js
│   │   ├── reportWebVitals.js
│   │   └── styles/
│   │       └── app.css         # All CSS styles, including responsive and dark-mode logic
│   ├── node_modules/
│   ├── package.json
│   └── package-lock.json
└── .gitignore

---

## ⚙️ Technologies Used

| Category | Technology | Purpose |
| :--- | :--- | :--- |
| **Frontend** | **React** | Building the user interface. |
| **Styling** | **CSS** | For layout, responsiveness, and theming (dark/light mode). |
| **Real-Time** | **Socket.IO (Client)** | Establishing the WebSocket connection. |
| **Backend** | **Node.js** & **Express** | Server runtime and API framework. |
| **Real-Time** | **Socket.IO (Server)** | Handling WebSocket connections and broadcasting messages. |
| **Database** | **In-Memory** | Simple user storage for the authentication demo (`models/User.js`). |

---

## 🚀 Setup and Installation

Follow these steps to get a local copy of the project up and running.

### 1. Backend Setup

1.  Navigate to the `backend` directory.
    ```bash
    cd real-time-chat/backend
    ```
2.  Install dependencies:
    ```bash
    npm install express socket.io cors
    # OR
    yarn add express socket.io cors
    ```
3.  Start the backend server:
    ```bash
    node server.js
    # Server will run on port 4000
    ```

### 2. Frontend Setup

1.  Navigate to the `frontend` directory.
    ```bash
    cd ../frontend
    ```
2.  Install dependencies (React project setup):
    ```bash
    npm install
    # OR
    yarn install
    ```
3.  Start the React development server:
    ```bash
    npm start
    # OR
    yarn start
    # The application will typically open at http://localhost:3000
    ```

> ⚠️ **Note on Socket.IO Connection:**
> The frontend component `Chat.js` connects to the IP `http://10.198.107.95:4000`. For local development, you should ensure this matches your server's address (e.g., `http://localhost:4000`).

---

## 🧩 Key Components Overview

### `frontend/src/components/Chat.js`

* **Role:** The main component handling the Socket.IO connection and state management for messages and typing status.
* **Key Logic:**
    * `useState` for `messages` and `isTyping`.
    * `useEffect` hooks for:
        1.  Setting up and cleaning up Socket.IO listeners (`message`, `typing`).
        2.  Automatically scrolling to the newest message using `messagesEndRef`.
    * `sendMessage` function to emit the message to the server via `socket.emit('sendMessage', message)`.

### `frontend/src/components/Sidebar.js`

* **Role:** Lists available chat users.
* **Key Logic:** Contains an example `onlineUsers` array and uses the `onUserSelect` prop to manage which user is currently being chatted with (essential for a private chat model).

### `backend/server.js`

* **Role:** Initializes the Express server and the Socket.IO WebSocket listener.
* **Key Logic:**
    * `io.on('connection', ...)`: Handles new client connections.
    * `socket.on('setUserName', ...)`: Used to register a user's name upon connection and broadcast the updated user list.
    * `socket.on('sendMessage', ...)`: Receives a message and uses `io.emit('message', message)` to broadcast it to **all** connected clients (for a public/room chat model).
    * `socket.on('typing', ...)`: Uses `socket.broadcast.emit('typing', isTyping)` to alert *other* clients of the typing status.

---

## 🎨 Styling

All styling is managed in `frontend/src/styles/app.css`.

* **CSS Variables:** Used extensively for easy theme switching (light and dark mode are defined using the `:root` and `.dark-mode` selectors).
* **Responsiveness:** Utilizes media queries (`@media (max-width: 768px)`) to hide the sidebar and show a back button in the chat on smaller screens, creating a mobile-friendly chat experience.
