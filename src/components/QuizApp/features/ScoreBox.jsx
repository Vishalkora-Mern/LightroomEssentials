import React from "react";
import { useSelector } from "react-redux";

export default function ScoreBox() {
    const { score, questionCount } = useSelector(s => s.quiz);
    return (
        <div>
            <h6>Score: {score}/{questionCount}</h6>
        </div>
    );
}
