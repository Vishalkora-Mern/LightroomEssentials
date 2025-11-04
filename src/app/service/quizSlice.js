import { createSlice } from "@reduxjs/toolkit";

const QUESTION_BANK = [
    { id: 'q1', text: 'What is the capital of France?', options: ['Berlin', 'Madrid', 'Paris', 'Rome'], correctIndex: 2 },
    { id: 'q2', text: 'Which language runs in a browser?', options: ['Python', 'C++', 'JavaScript', 'Java'], correctIndex: 2 },
    { id: 'q3', text: 'Who created React?', options: ['Google', 'Facebook/Meta', 'Microsoft', 'Amazon'], correctIndex: 1 },
    { id: 'q4', text: 'CSS stands for?', options: ['Common Style Sheet', 'Cascading Style Sheet', 'Computer Style Sheet', 'Control Style Sheet'], correctIndex: 1 },
    { id: 'q5', text: 'JSX is ?', options: ['JSON format', 'JavaScript XML', 'JS UI format', 'None'], correctIndex: 1 },
];

const initialState = {
    questionBank: QUESTION_BANK,
    currentQuestion: null,
    timer: 60,
    score: 0,
    running: false,
    asked: [],
    questionCount: 0,
    feedback: null,
    lastAnswerIndex: null,
    finished: false,
};

const pickRandom = (bank, asked) =>
    bank.filter(q => !asked.includes(q.id))[Math.floor(Math.random() *
        (bank.length - asked.length))] || null;

const quizSlice = createSlice({
    name: "quiz",
    initialState,
    reducers: {
        SET_RANDOM_QUESTION(state) {
            if (state.questionCount === 10) {
                state.running = false;
                state.finished = true;
                return;
            }
            const next = pickRandom(state.questionBank, state.asked);
            state.currentQuestion = next;
            state.asked.push(next.id);
            state.running = true;
            state.timer = 60;
            state.feedback = null;
            state.lastAnswerIndex = null;
            state.questionCount++;
        },
        DECREMENT_TIMER(state) {
            if (state.running && state.timer > 0) state.timer--;
        },
        ANSWER_QUESTION(state, action) {
            if (!state.running) return;
            state.running = false;
            state.lastAnswerIndex = action.payload;

            state.feedback =
                action.payload === state.currentQuestion.correctIndex
                    ? "correct"
                    : "wrong";

            if (state.feedback === "correct") state.score++;
        },
        TIME_UP(state) {
            state.running = false;
            state.feedback = "unanswered";
        },
        RESET_QUIZ() {
            return initialState;
        }
    },
});

export const {
    SET_RANDOM_QUESTION,
    DECREMENT_TIMER,
    ANSWER_QUESTION,
    TIME_UP,
    RESET_QUIZ
} = quizSlice.actions;

export default quizSlice.reducer;
