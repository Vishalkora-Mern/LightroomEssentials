// ✅ Quiz App — single-file reference + store
// Files included below as separated sections. Copy into your project.

/*
README / Setup

Dependencies:
  npm install react react-dom @reduxjs/toolkit react-redux redux-persist bootstrap

How to use:
  - Place `index.js` and `App.jsx` in src/
  - Ensure Bootstrap CSS is loaded in public/index.html or import in index.js
  - Run with create-react-app, Vite, or similar

This single-file package includes:
 - src/index.js
 - src/App.jsx (contains React components + Redux Toolkit slice + store setup)

Actions exposed in Redux Toolkit slice (names requested):
  SET_RANDOM_QUESTION, START_TIMER, DECREMENT_TIMER, ANSWER_QUESTION, TIME_UP

Behavior highlights (matches your spec):
 - 60s countdown per question, visible
 - Random question on start
 - Auto move to next after answer or timeout (2s delay)
 - Score tracked, final screen after 10 questions
 - redux-persist to survive refresh
 - Bootstrap used for clean UI
*/

// -------------------------
// src/index.js
// -------------------------

import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import 'bootstrap/dist/css/bootstrap.min.css';

const container = document.getElementById('root');
const root = createRoot(container);
root.render(<App />);

// -------------------------
// src/App.jsx
// -------------------------

import React, { useEffect } from 'react';
import { Provider, useSelector, useDispatch } from 'react-redux';
import { configureStore, createSlice } from '@reduxjs/toolkit';
import storage from 'redux-persist/lib/storage';
import { persistStore, persistReducer } from 'redux-persist';
import { PersistGate } from 'redux-persist/integration/react';

// -------------------------
// Sample questions bank (you can replace / fetch from API)
// Each question: { id, text, options: [..4..], correctIndex }
// -------------------------
const QUESTION_BANK = [
    { id: 'q1', text: 'What is the capital of France?', options: ['Berlin', 'Madrid', 'Paris', 'Rome'], correctIndex: 2 },
    { id: 'q2', text: 'Which language runs in a browser?', options: ['Python', 'C++', 'JavaScript', 'Java'], correctIndex: 2 },
    { id: 'q3', text: 'What does CSS stand for?', options: ['Central Style Sheets', 'Cascading Style Sheets', 'Computer Style Sheets', 'Creative Style Sheets'], correctIndex: 1 },
    { id: 'q4', text: 'Which company created the React library?', options: ['Google', 'Facebook', 'Mozilla', 'Microsoft'], correctIndex: 1 },
    { id: 'q5', text: 'Which symbol is used for comments in JavaScript?', options: ['//', '<!-- -->', '#', '/* */ but not //'], correctIndex: 0 },
    { id: 'q6', text: 'Which HTML element do we put the JavaScript in?', options: ['<script>', '<js>', '<javascript>', '<code>'], correctIndex: 0 },
    { id: 'q7', text: 'What does JSON stand for?', options: ['JavaScript Object Notation', 'Java Simple Object Notation', 'JavaScript Only Notation', 'Joinable Standard Object Notation'], correctIndex: 0 },
    { id: 'q8', text: 'Which one is a JavaScript framework?', options: ['Laravel', 'Django', 'Angular', 'Rails'], correctIndex: 2 },
    { id: 'q9', text: 'Which operator is used to assign a value?', options: ['==', '=', '===', '=>'], correctIndex: 1 },
    { id: 'q10', text: 'Which method converts JSON to JS object?', options: ['JSON.from()', 'JSON.parse()', 'JSON.stringify()', 'JSON.toObject()'], correctIndex: 1 },
    { id: 'q11', text: 'Which keyword creates a block-scoped variable?', options: ['var', 'let', 'function', 'const only'], correctIndex: 1 },
    { id: 'q12', text: 'What does HTTP stand for?', options: ['HyperText Transfer Protocol', 'HighText Transfer Protocol', 'HyperText Transmission Protocol', 'Hyper Transfer Text Protocol'], correctIndex: 0 },
];

// -------------------------
// Redux slice
// -------------------------

const initialState = {
    questionBank: QUESTION_BANK,
    currentQuestion: null, // full question object
    timer: 60,
    running: false,
    score: 0,
    asked: [], // question ids asked
    questionCount: 0,
    feedback: null, // 'correct' | 'wrong' | 'unanswered' | null
    lastAnswerIndex: null,
    finished: false,
};

const pickRandomQuestion = (bank, asked) => {
    const pool = bank.filter((q) => !asked.includes(q.id));
    if (pool.length === 0) return null;
    const idx = Math.floor(Math.random() * pool.length);
    return pool[idx];
};

const quizSlice = createSlice({
    name: 'quiz',
    initialState,
    reducers: {
        SET_RANDOM_QUESTION(state, action) {
            // pick a random question not asked yet
            const next = pickRandomQuestion(state.questionBank, state.asked);
            if (!next) {
                state.currentQuestion = null;
                state.running = false;
                state.finished = true;
                return;
            }
            state.currentQuestion = next;
            state.timer = 60;
            state.running = true;
            state.feedback = null;
            state.lastAnswerIndex = null;
            // only increment questionCount when we actually set a new question
            state.questionCount = state.questionCount + 1;
            state.asked.push(next.id);
            // cap at 10 questions
            if (state.questionCount >= 10) {
                // We'll still show this question, but after it is answered or time up we'll finish
            }
        },
        START_TIMER(state) {
            state.running = true;
        },
        DECREMENT_TIMER(state) {
            if (!state.running) return;
            if (state.timer > 0) {
                state.timer = state.timer - 1;
            }
        },
        ANSWER_QUESTION(state, action) {
            // payload: selectedIndex
            const selected = action.payload;
            if (!state.currentQuestion || state.feedback) return; // ignore double answers
            state.lastAnswerIndex = selected;
            const correct = selected === state.currentQuestion.correctIndex;
            state.feedback = correct ? 'correct' : 'wrong';
            if (correct) state.score = state.score + 1;
            state.running = false; // pause timer while showing feedback
            // If we have reached questionCount == 10, mark finished after delay handled by component
            if (state.questionCount >= 10) {
                state.finished = true;
            }
        },
        TIME_UP(state) {
            if (!state.currentQuestion || state.feedback) return;
            state.feedback = 'unanswered';
            state.running = false;
            state.lastAnswerIndex = null;
            if (state.questionCount >= 10) {
                state.finished = true;
            }
        },
        RESET_QUIZ(state) {
            return { ...initialState };
        },
        // Utility to force-move to next question (used after 2s feedback)
        FORCE_NEXT(state) {
            // if already finished, do nothing
            if (state.questionCount >= 10) {
                state.finished = true;
                state.currentQuestion = null;
                state.running = false;
                return;
            }
            const next = pickRandomQuestion(state.questionBank, state.asked);
            if (!next) {
                state.currentQuestion = null;
                state.running = false;
                state.finished = true;
                return;
            }
            state.currentQuestion = next;
            state.timer = 60;
            state.running = true;
            state.feedback = null;
            state.lastAnswerIndex = null;
            state.questionCount = state.questionCount + 1;
            state.asked.push(next.id);
        },
    },
});

export const {
    SET_RANDOM_QUESTION,
    START_TIMER,
    DECREMENT_TIMER,
    ANSWER_QUESTION,
    TIME_UP,
    RESET_QUIZ,
    FORCE_NEXT,
} = quizSlice.actions;

// -------------------------
// Redux persist + store
// -------------------------

const persistConfig = {
    key: 'root',
    storage,
    whitelist: ['quiz'],
};

const rootReducer = {
    quiz: quizSlice.reducer,
};

// configure store
const store = configureStore({
    reducer: rootReducer,
});

// wrap with persist
const persistedReducer = persistReducer({ key: 'quiz-root', storage }, quizSlice.reducer);
// create another store for persisting only quiz slice
const persistedStore = configureStore({
    reducer: { quiz: persistedReducer },
});
const persistor = persistStore(persistedStore);

// -------------------------
// UI Components
// -------------------------

function TimerDisplay() {
    const timer = useSelector((s) => s.quiz.timer);
    const running = useSelector((s) => s.quiz.running);
    return (
        <div className="mb-2">
            <h6>Time Left: {timer}s {running ? '' : '(paused)'}</h6>
            <div className="progress" style={{ height: 8 }}>
                <div
                    className="progress-bar"
                    role="progressbar"
                    style={{ width: `${(timer / 60) * 100}%` }}
                    aria-valuemin={0}
                    aria-valuemax={60}
                />
            </div>
        </div>
    );
}

function QuestionCard() {
    const dispatch = useDispatch();
    const current = useSelector((s) => s.quiz.currentQuestion);
    const feedback = useSelector((s) => s.quiz.feedback);
    const lastAnswerIndex = useSelector((s) => s.quiz.lastAnswerIndex);
    const questionCount = useSelector((s) => s.quiz.questionCount);

    if (!current) return <div className="alert alert-info">No question loaded.</div>;

    const onClickOption = (idx) => {
        if (feedback) return; // ignore clicks while feedback
        dispatch(ANSWER_QUESTION(idx));
    };

    return (
        <div className="card">
            <div className="card-body">
                <h5 className="card-title">Question {questionCount} of 10</h5>
                <p className="card-text">{current.text}</p>
                <div className="list-group">
                    {current.options.map((opt, i) => {
                        const isSelected = lastAnswerIndex === i;
                        let cls = 'list-group-item list-group-item-action';
                        if (feedback) {
                            if (i === current.correctIndex) cls += ' list-group-item-success';
                            else if (isSelected && i !== current.correctIndex) cls += ' list-group-item-danger';
                            else cls += '';
                        }
                        return (
                            <button
                                key={i}
                                className={cls}
                                onClick={() => onClickOption(i)}
                                disabled={!!feedback}
                            >
                                {opt}
                            </button>
                        );
                    })}
                </div>
                {feedback && (
                    <div className="mt-3">
                        <h6>
                            {feedback === 'correct' && 'Correct!'}
                            {feedback === 'wrong' && 'Wrong!'}
                            {feedback === 'unanswered' && 'Time up — unanswered!'}
                        </h6>
                    </div>
                )}
            </div>
        </div>
    );
}

function ScoreBox() {
    const score = useSelector((s) => s.quiz.score);
    const questionCount = useSelector((s) => s.quiz.questionCount);
    return (
        <div className="mb-3">
            <h5>Score: {score}</h5>
            <small className="text-muted">Answered: {questionCount} / 10</small>
        </div>
    );
}

function FinalScreen() {
    const dispatch = useDispatch();
    const score = useSelector((s) => s.quiz.score);
    const totalAsked = useSelector((s) => s.quiz.asked.length);

    const onRestart = () => {
        dispatch(RESET_QUIZ());
        // After reset, set a random question to begin
        setTimeout(() => dispatch(SET_RANDOM_QUESTION()), 50);
    };

    return (
        <div className="card text-center">
            <div className="card-body">
                <h3 className="card-title">Quiz Finished</h3>
                <p className="card-text">You scored {score} out of {Math.min(10, totalAsked)}</p>
                <button className="btn btn-primary" onClick={onRestart}>Restart Quiz</button>
            </div>
        </div>
    );
}

function QuizArea() {
    const dispatch = useDispatch();
    const running = useSelector((s) => s.quiz.running);
    const timer = useSelector((s) => s.quiz.timer);
    const feedback = useSelector((s) => s.quiz.feedback);
    const finished = useSelector((s) => s.quiz.finished);
    const questionCount = useSelector((s) => s.quiz.questionCount);

    // on mount, load a random question if none
    useEffect(() => {
        if (!running) {
            dispatch(SET_RANDOM_QUESTION());
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    // timer interval
    useEffect(() => {
        if (!running) return;
        const id = setInterval(() => {
            dispatch(DECREMENT_TIMER());
        }, 1000);
        return () => clearInterval(id);
    }, [running, dispatch]);

    // watch for timer hitting 0
    useEffect(() => {
        if (timer === 0 && running) {
            dispatch(TIME_UP());
        }
    }, [timer, running, dispatch]);

    // auto-move to next question 2s after feedback or time up
    useEffect(() => {
        if (!feedback) return;
        const t = setTimeout(() => {
            // If we've reached 10 questions, show final screen instead
            if (questionCount >= 10) {
                // mark finished (already done in reducers) — we'll let FinalScreen handle
                return;
            }
            // Move to next
            dispatch(FORCE_NEXT());
        }, 2000);
        return () => clearTimeout(t);
    }, [feedback, dispatch, questionCount]);

    if (finished) return <FinalScreen />;

    return (
        <div>
            <TimerDisplay />
            <QuestionCard />
        </div>
    );
}

export default function AppWrapper() {
    return (
        <Provider store={persistedStore}>
            <PersistGate loading={null} persistor={persistor}>
                <MainApp />
            </PersistGate>
        </Provider>
    );
}

function MainApp() {
    return (
        <div className="container py-5">
            <div className="row justify-content-center">
                <div className="col-md-8">
                    <div className="d-flex justify-content-between align-items-center mb-3">
                        <h2>React Quiz (Redux Toolkit)</h2>
                        <ScoreBox />
                    </div>
                    <QuizArea />
                </div>
            </div>
        </div>
    );
}
