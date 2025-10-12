// realtime-doc-server/models/Document.js
const mongoose = require('mongoose');

const DocumentSchema = new mongoose.Schema({
  _id: { type: String, required: true }, // use provided docId as _id
  data: { type: Array, default: [{ insert: '\n' }] }, // store Quill Delta
  lastUpdated: { type: Date, default: Date.now }
}, { _id: false });

module.exports = mongoose.model('Document', DocumentSchema);
