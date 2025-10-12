COMPANY: CODTECH IT SOLUTIONS

NAME: TANNU

INTERN ID: CT04DY2558

DOMAIN: FULL STACK WEB DEVELOPMENT

DURATION: 4 WEEKS

MENTOR: NEELA SANTOSH


# Real-time Collaborative Document Editor

A simple **real-time collaborative document editor** built with **React**, **React-Quill**, **Node.js**, **Express**, **Socket.IO**, and **MongoDB**. Multiple users can edit the same document simultaneously, see live updates, and autosave periodically.

---

## 🚀 Features

* Real-time collaborative editing using **WebSockets (Socket.IO)**.
* Document autosave every 2 seconds.
* Multiple documents support — users can switch by Document ID.
* Shows **number of connected users** in real time.
* Rich text editor using **React-Quill**:

  * Bold, italic, underline, strike
  * Lists, headers, blockquotes, code-block
  * Text alignment, fonts, colors
  * Links and images
* Responsive and clean UI with light styling.
* Built-in user connection status indicator (online/offline).

---

## 🛠 Tech Stack

**Frontend**

* React 18
* React-Quill (Quill.js)
* Socket.IO Client
* Tailwind / CSS for styling
* FontAwesome for icons

**Backend**

* Node.js + Express
* Socket.IO
* MongoDB + Mongoose
* dotenv for environment variables
* CORS enabled

---

## 📂 Project Structure

```
docEditor/
├─ client/               # React frontend
│  ├─ src/
│  │  ├─ App.jsx         # Main editor component
│  │  ├─ App.css         # Custom styles
│  │  └─ main.jsx        # React entry point
│  └─ package.json
│
├─ server/               # Node.js + Socket.IO backend
│  ├─ models/
│  │  └─ Document.js     # MongoDB schema for documents
│  ├─ server.js          # Express + Socket.IO server
│  └─ package.json
│
└─ README.md
```

---

## ⚡ Installation

### 1. Clone the repository

```bash
git clone <your-repo-url>
cd docEditor
```

### 2. Setup Backend

```bash
cd server
npm install
```

Create a `.env` file in `server/`:

```
PORT=4000
MONGO_URI=mongodb://localhost:27017/realtime-docs
```

Start the backend server:

```bash
npm start
```

Server will run on `http://localhost:4000`.

---

### 3. Setup Frontend

```bash
cd ../client
npm install
```

Create a `.env` file in `client/`:

```
VITE_SERVER_URL=http://localhost:4000
```

Start the frontend:

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) to see the app.

---

## 📖 Usage

1. Enter a **Document ID** (e.g., `my-doc-1`) and click **Load/Switch Document**.
2. Start typing in the editor — all connected users will see updates in real time.
3. The editor autosaves every 2 seconds.
4. The **online users** indicator shows how many people are currently editing the same document.

---

## 📝 Backend API (Optional)

* **Create/Get Document**

POST `/documents`

```json
{
  "id": "my-doc-1"
}
```

GET `/documents/:id` → returns document data.

> The backend primarily uses **Socket.IO** for real-time editing, REST APIs are for document management if needed.

---

## ⚙ Socket.IO Events

| Event               | Description                                 |
| ------------------- | ------------------------------------------- |
| `get-document`      | Client requests a document by ID            |
| `load-document`     | Server sends document contents to client    |
| `send-changes`      | Client sends text changes (delta) to server |
| `receive-changes`   | Server broadcasts changes to other clients  |
| `save-document`     | Client autosaves document to DB             |
| `user-count-update` | Server broadcasts current connected users   |

---

## 🎨 Styling

* The editor uses **React-Quill snow theme**.
* Custom CSS (`App.css`) centers content, adds card-like layout, toolbar styling, and responsive design.
* Optional icons (FontAwesome) for user count, autosave, and editor header.

---

## 💡 Notes / Known Issues

* `findDOMNode` warning from React-Quill is harmless — can ignore.
* Browser console may show **chrome-extension://invalid** errors due to extensions — also harmless.
* React 18 is required; make sure React and React-DOM versions match.

---

## 📦 Dependencies

### Backend

```json
"dependencies": {
  "cors": "^2.8.5",
  "dotenv": "^16.0.3",
  "express": "^4.18.2",
  "mongoose": "^7.0.5",
  "socket.io": "^4.7.0"
}
```

### Frontend

```json
"dependencies": {
  "react": "^18.3.1",
  "react-dom": "^18.3.1",
  "react-quill": "^2.0.0",
  "socket.io-client": "^4.7.0",
  "@fortawesome/react-fontawesome": "^0.2.0",
  "@fortawesome/free-solid-svg-icons": "^6.5.0"
}
```

---

## 🎯 Future Improvements

* Add **dark mode toggle**.
* Add **user cursor presence** to see where others are typing.
* Versioning / document history.
* Deploy on **Vercel / Render / Heroku** with MongoDB Atlas.

---

## 📌 License

MIT License © 2025

