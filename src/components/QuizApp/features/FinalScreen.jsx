import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { RESET_QUIZ, SET_RANDOM_QUESTION } from "../../../app/service/quizSlice";

export default function FinalScreen() {
    const dispatch = useDispatch();
    const score = useSelector(s => s.quiz.score);

    const restart = () => {
        dispatch(RESET_QUIZ());
        setTimeout(() => dispatch(SET_RANDOM_QUESTION()), 50);
    };

    return (
        <div className="text-center">
            <h2>🎉 Quiz Finished</h2>
            <h4>Your Score: {score} / 10</h4>
            <button className="btn btn-primary mt-3" onClick={restart}>
                Restart Quiz
            </button>
        </div>
    );
}
