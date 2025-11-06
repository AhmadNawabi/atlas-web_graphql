// server/models/task.js
const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const taskSchema = new Schema({
  title: { type: String, required: true },
  weight: { type: Number, required: true },
  description: { type: String, required: true },
  projectId: { type: String } // store the project id (string form of Mongo _id)
});

module.exports = mongoose.model('Task', taskSchema);
