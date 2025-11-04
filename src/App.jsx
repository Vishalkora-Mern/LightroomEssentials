import React from "react";
import { Provider } from "react-redux";
import { PersistGate } from "redux-persist/integration/react";
import { persistor, store } from "./app/store";
import ScoreBox from "./components/QuizApp/features/ScoreBox";
import QuizArea from "./components/QuizApp/features/QuizArea";
import TrafficController from "./components/TrafficeLights/features/TrafficController";
import QuizApp from "./components/QuizApp/QuizApp";
import TodoWrapper from "./components/Todos/TodoWrapper";

export default function App() {
  return (
    <Provider store={store}>
      <PersistGate persistor={persistor}>
        <TrafficController />
        <QuizApp />
        <TodoWrapper />
      </PersistGate>
    </Provider>
  );
}
