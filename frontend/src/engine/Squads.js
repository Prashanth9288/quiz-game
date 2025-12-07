export class Player {
    constructor(name = "Contestant") {
        this.name = name;
        this.score = 0;
    }
}

export class Question {
    constructor(data) {
        this.text = data.text;
        this.category = data.category;
        this.difficulty = data.difficulty;
        this.correctAnswer = data.correctAnswer;
        this.options = data.options || [];
    }

    isCorrect(answer) {
        return this.correctAnswer.toLowerCase() === answer.toLowerCase();
    }
}
