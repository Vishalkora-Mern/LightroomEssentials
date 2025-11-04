import React, { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { DECREMENT_TIMER, TIME_UP } from "../../../app/service/quizSlice";


export default function Timer() {
    const dispatch = useDispatch();
    const { timer, running } = useSelector(s => s.quiz);

    useEffect(() => {
        if (!running) return;
        const interval = setInterval(() => dispatch(DECREMENT_TIMER()), 1000);
        return () => clearInterval(interval);
    }, [running]);

    useEffect(() => {
        if (timer === 0) dispatch(TIME_UP());
    }, [timer]);

    return <h5 className="text-danger">Time Left: {timer}s</h5>;
}
