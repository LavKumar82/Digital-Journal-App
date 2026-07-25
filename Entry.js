const mongoose = require('mongoose');

const entrySchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    content: { type: String, required: true },
    mood: {
      type: String,
      enum: ['Happy', 'Sad', 'Neutral', 'Excited', 'Anxious', 'Angry', 'Grateful'],
      default: 'Neutral',
    },
    tags: { type: [String], default: [] },
    date: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Entry', entrySchema);
