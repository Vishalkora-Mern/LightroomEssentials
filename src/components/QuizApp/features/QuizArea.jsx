import React, { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import {
    SET_RANDOM_QUESTION,
    TIME_UP,
} from "../../../app/service/quizSlice";
import Timer from "./Timer";
import QuestionCard from "./QuestionCard";
import FinalScreen from "./FinalScreen";

export default function QuizArea() {
    const dispatch = useDispatch();
    const { currentQuestion, finished, feedback, running } = useSelector(s => s.quiz);

    useEffect(() => {
        if (!currentQuestion) dispatch(SET_RANDOM_QUESTION());
    }, []);

    useEffect(() => {
        if (feedback) {
            const timer = setTimeout(() => dispatch(SET_RANDOM_QUESTION()), 2000);
            return () => clearTimeout(timer);
        }
    }, [feedback]);

    if (finished) return <FinalScreen />;

    return (
        <>
            <Timer />
            {currentQuestion && <QuestionCard />}
        </>
    );
}
