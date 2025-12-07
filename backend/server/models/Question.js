const mongoose = require('mongoose');

const QuestionSchema = new mongoose.Schema({
    text: { type: String, required: true },
    category: { type: String, required: true },
    difficulty: { type: String, enum: ['Easy', 'Medium', 'Hard'], required: true },
    correctAnswer: { type: String, required: true },
    options: { type: [String], default: [] } 
});

module.exports = mongoose.model('Question', QuestionSchema);
