import { configureStore } from '@reduxjs/toolkit';
import todoReducer from './service/todoSlice';
import quizReducer from './service/quizSlice';
import { persistStore, persistReducer } from 'redux-persist';
import storage from 'redux-persist/lib/storage'; // localStorage
import trafficReducer from './service/trafficSlice';
// Persist Todo
const todoPersistConfig = {
  key: 'todo',
  storage,
};

// Persist Quiz
const quizPersistConfig = {
  key: 'quiz',
  storage,
};

const persistedTodoReducer = persistReducer(todoPersistConfig, todoReducer);
const persistedQuizReducer = persistReducer(quizPersistConfig, quizReducer);

export const store = configureStore({
  reducer: {
    todo: persistedTodoReducer,
    quiz: persistedQuizReducer,
    traffic: trafficReducer,
  },
});

export const persistor = persistStore(store);
