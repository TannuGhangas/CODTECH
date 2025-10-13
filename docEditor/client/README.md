COMPANY: CODTECH IT SOLUTIONS

NAME: TANNU

INTERN ID: CT04DY2558

DOMAIN: FULL STACK WEB DEVELOPMENT

DURATION: 4 WEEKS

MENTOR: NEELA SANTOSH

<img width="2774" height="1622" alt="Image" src="https://github.com/user-attachments/assets/b91fa902-3dcc-4ed8-b588-3ee1d5de66e6" />

📝 Real-Time Doc Editor

A real-time collaborative document editor built with React for the frontend and Node.js + Express + Socket.IO for the backend.
Allows multiple users to edit the same document simultaneously with live updates, like a mini Google Docs.

📂 Folder Structure
docEditor/
├── server/             # Backend (Node.js + Express + Socket.IO)
│   ├── index.js        # Main server file
│   ├── package.json
├── client/             # Frontend (React)
│   ├── src/
│   │   ├── App.js      # Main React app
│   │   ├── App.css     # Styling
│   ├── package.json

⚡ Features

Real-time collaborative editing using Socket.IO

Auto-sync changes to all connected users instantly

Simple and clean React + CSS frontend

REST API fallback to get the current document

Easy to run locally

🛠 Tech Stack
Layer	Technology
Frontend	React, CSS
Backend	Node.js, Express
Real-time	Socket.IO
API	REST endpoints
CORS	cors middleware
🚀 Installation & Setup
1. Clone the repo
git clone <your-repo-url>
cd docEditor

2. Setup Backend
cd server
npm install
node index.js


Server runs at http://localhost:4000

3. Setup Frontend
cd ../client
npm install
npm start


Frontend runs at http://localhost:3000

📝 Usage

Open the frontend in your browser: http://localhost:3000

Start typing in the editor.

Open the same URL in another tab or device — your changes appear in real time.

📈 Future Enhancements

Add MongoDB for persistent storage

Multiple document support with unique URLs

Rich text editor (bold, italic, lists) using Quill.js

User presence and typing indicators

Light/Dark mode toggle

⚠ Notes

Any console errors mentioning chrome-extension:// are caused by browser extensions (e.g., QuillBot) and can be ignored.

🧑‍💻 Author

Tannu Ghangas – BCA Student, Full Stack Developer
