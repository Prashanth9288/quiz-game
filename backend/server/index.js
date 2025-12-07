require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const Question = require('./models/Question');

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/quizmaster';

mongoose.connect(MONGODB_URI)
    .then(() => console.log(' Connected to MongoDB'))
    .catch(err => console.error(' MongoDB Connection Error:', err));

app.post('/api/seed', async (req, res) => {
    try {
        const count = await Question.countDocuments();
        if (count === 0) {
            await Question.insertMany([
                { category: "Science", difficulty: "Easy", text: "What is the chemical symbol for water?", correctAnswer: "H2O" },
                { category: "History", difficulty: "Medium", text: "Who was the first President of the USA?", correctAnswer: "George Washington" },
                { category: "Fun Facts", difficulty: "Hard", text: "Which animal has the largest brain?", correctAnswer: "Sperm Whale" },
                { category: "Science", difficulty: "Medium", text: "What planet is known as the Red Planet?", correctAnswer: "Mars" },
                { category: "History", difficulty: "Easy", text: "In which year did WWII end?", correctAnswer: "1945" }
            ]);
            res.json({ message: "Database seeded!" });
        } else {
            res.json({ message: "Database already has questions." });
        }
    } catch (e) {
        res.status(500).json({ error: e.message });
    }
});

app.get('/api/questions', async (req, res) => {
    const { category, difficulty } = req.query;
    const filter = {};
    if (category) filter.category = category;
    if (difficulty) filter.difficulty = difficulty;

    try {
        const questions = await Question.find(filter);
        res.json(questions);
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch questions' });
    }
});


app.post('/api/score', (req, res) => {
    
    res.json({ message: "Score received (but not saved yet)" });
});

app.listen(PORT, () => {
    console.log(` QuizMaster Server running on http://localhost:${PORT}`);
});
