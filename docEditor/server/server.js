// realtime-doc-server/server.js
require('dotenv').config();
const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const mongoose = require('mongoose');
const cors = require('cors');
const Document = require('./models/Document');

const app = express();
app.use(cors());
app.use(express.json());

const server = http.createServer(app);
const io = new Server(server, {
  cors: { origin: '*' } // restrict in production
});

// Simple REST route to create/get document id
app.post('/documents', async (req, res) => {
  // create empty doc with provided id or let client use generated id
  const { id } = req.body;
  const doc = await Document.findById(id);
  if (doc) return res.json(doc);
  const newDoc = new Document({ _id: id, data: [{ insert: '\n' }] });
  await newDoc.save();
  res.json(newDoc);
});

app.get('/documents/:id', async (req, res) => {
  const { id } = req.params;
  const doc = await Document.findById(id);
  if (!doc) return res.status(404).json({ error: 'Not found' });
  res.json(doc);
});

const findOrCreateDocument = async (id) => {
  if (!id) return null;
  let doc = await Document.findById(id);
  if (doc) return doc;
  doc = new Document({ _id: id, data: [{ insert: '\n' }] });
  await doc.save();
  return doc;
};

io.on('connection', (socket) => {
  console.log('socket connected', socket.id);

  socket.on('get-document', async (docId) => {
    if (!docId) return;
    const document = await findOrCreateDocument(docId);
    socket.join(docId);
    // send the current document content (Quill Delta) to client
    socket.emit('load-document', document.data);

    // Broadcast incoming changes to others in room
    socket.on('send-changes', (delta) => {
      socket.to(docId).emit('receive-changes', delta);
    });

    // Save document content to DB (client autosaves periodically)
    socket.on('save-document', async (data) => {
      await Document.findByIdAndUpdate(docId, { data, lastUpdated: new Date() }, { upsert: true });
    });

    // Clean up if client leaves room
    socket.on('disconnect', () => {
      socket.leave(docId);
    });
  });
});

const PORT = process.env.PORT || 4000;
const MONGO = process.env.MONGO_URI || 'mongodb://localhost:27017/realtime-docs';

mongoose.connect(MONGO, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => {
    server.listen(PORT, () => console.log(`Server running on ${PORT}`));
  })
  .catch((err) => console.error(err));
