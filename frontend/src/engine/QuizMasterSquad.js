import { Player, Question } from './Squads';

export class QuizMasterSquad {
    constructor() {
        this.questions = [];
        this.player = new Player();
        this.currentQuestionIndex = 0;
        this.state = "START";
        this.filters = { category: null, difficulty: null };
    }

    async fetchQuestions() {
        try {
            let url = 'http://localhost:3001/api/questions';
            const params = new URLSearchParams();
            if (this.filters.category) params.append('category', this.filters.category);
            if (this.filters.difficulty) params.append('difficulty', this.filters.difficulty);

            const res = await fetch(`${url}?${params.toString()}`);
            const data = await res.json();
            this.questions = data.map(q => new Question(q));
            return `Loaded ${this.questions.length} questions.`;
        } catch (e) {
            console.error("Failed to fetch questions:", e);
            return "Failed to contact the mothership (Database error).";
        }
    }

    start() {
        return [
            "Initializing Quiz Master protocol...",
            "Human detected.",
            "Please enter your name to begin humiliation."
        ];
    }

    handleInput(input) {
        input = input.trim();

        switch (this.state) {
            case "START":
                this.player.name = input || "Anonymous Coward";
                this.state = "SELECT_CATEGORY";
                return [
                    `Welcome, ${this.player.name}.`,
                    "Select a category: Science, History, Fun Facts (or type 'Any')"
                ];

            case "SELECT_CATEGORY":
                this.filters.category = input.toLowerCase() === 'any' ? null : input; 
                this.state = "SELECT_DIFFICULTY";
                return ["Select difficulty: Easy, Medium, Hard (or type 'Any')"];

            case "SELECT_DIFFICULTY":
               
                const diffMap = { easy: "Easy", medium: "Medium", hard: "Hard", any: null };
                this.filters.difficulty = diffMap[input.toLowerCase()] || null;

                
                return this.beginQuiz();

            case "ASKING":
                return this.evaluateAnswer(input);

            case "GAME_OVER":
                return ["The game is over. Go home. or type 'restart' to punish yourself again."];

            default:
                return ["I'm confused. And that's hard to do."];
        }
    }

    async beginQuiz() {
        const loadingMsg = await this.fetchQuestions();

        if (this.questions.length === 0) {
            this.state = "GAME_OVER";
            return [loadingMsg, "No questions found for those criteria. You got off easy."];
        }

        this.state = "ASKING";
        this.currentQuestionIndex = 0;
        this.player.score = 0;

       

        return [
            loadingMsg,
            "Let the games begin!",
            "--------------------------",
            this.askQuestion()
        ];
    }

    askQuestion() {
        const q = this.questions[this.currentQuestionIndex];
        return `[${q.category} - ${q.difficulty}] ${q.text}`;
    }

    evaluateAnswer(answer) {
        const q = this.questions[this.currentQuestionIndex];
        const isCorrect = q.isCorrect(answer);

        let response = [];
        if (isCorrect) {
            const points = this.getPoints(q.difficulty);
            this.player.score += points;
            response.push(`Correct! ${this.getSarcasticPraise()} (+${points})`);
        } else {
            const penalty = this.getPenalty(q.difficulty);
            this.player.score -= penalty;
            response.push(`Wrong. The answer was ${q.correctAnswer}. ${this.getSarcasticInsult()} (-${penalty})`);
        }

        this.currentQuestionIndex++;

        if (this.currentQuestionIndex >= this.questions.length || this.currentQuestionIndex >= 10) {
            this.state = "GAME_OVER";
            response.push(...this.endGame());
        } else {
            response.push("--------------------------");
            response.push(this.askQuestion());
        }

        return response;
    }

    getPoints(difficulty) {
        switch (difficulty) {
            case 'Easy': return 5;
            case 'Medium': return 10;
            case 'Hard': return 15;
            default: return 5;
        }
    }

    getPenalty(difficulty) {
        switch (difficulty) {
            case 'Easy': return 2;
            case 'Medium': return 5;
            case 'Hard': return 7;
            default: return 2;
        }
    }

    getSarcasticPraise() {
        const phrases = [
            "Well, someone paid attention in school!",
            "I'm mildly impressed.",
            "Don't let it go to your head.",
            "A broken clock is right twice a day."
        ];
        return phrases[Math.floor(Math.random() * phrases.length)];
    }

    getSarcasticInsult() {
        const phrases = [
            "Close... if we were grading on imagination.",
            "My circuits weep for your education.",
            "Are you guessing?",
            "I've seen smarter toasters."
        ];
        return phrases[Math.floor(Math.random() * phrases.length)];
    }

    endGame() {
        let rank = "";
        if (this.player.score >= 80) rank = "Quiz Royalty has arrived!";
        else if (this.player.score >= 50) rank = "Quiz Master in training.";
        else rank = "Better luck next time, genius.";

        return [
            "--------------------------",
            "GAME OVER",
            `Final Score: ${this.player.score}`,
            `Rank: ${rank}`
        ];
    }
}
