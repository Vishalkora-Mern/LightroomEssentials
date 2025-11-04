import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { ANSWER_QUESTION } from "../../../app/service/quizSlice";

export default function QuestionCard() {
    const dispatch = useDispatch();
    const { currentQuestion, feedback, lastAnswerIndex } = useSelector(s => s.quiz);

    return (
        <div className="card shadow p-3">
            <h5>Q. {currentQuestion.text}</h5>

            {currentQuestion.options.map((opt, i) => {
                const btnClass =
                    feedback && currentQuestion.correctIndex === i
                        ? "btn-success"
                        : feedback && lastAnswerIndex === i
                            ? "btn-danger"
                            : "btn-outline-primary";

                return (
                    <button
                        key={i}
                        className={`btn d-block w-100 mt-2 ${btnClass}`}
                        disabled={feedback}
                        onClick={() => dispatch(ANSWER_QUESTION(i))}
                    >
                        {opt}
                    </button>
                );
            })}

            {feedback && (
                <p className="mt-3 fw-bold">
                    {feedback === "correct" && "✅ Correct!"}
                    {feedback === "wrong" && "❌ Wrong!"}
                    {feedback === "unanswered" && "⏳ Time Up!"}
                </p>
            )}
        </div>
    );
}
