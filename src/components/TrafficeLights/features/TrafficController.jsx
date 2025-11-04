import React, { useEffect, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
    setColor,
    setRemainingMs,
    setRunning,
} from "../../../app/service/trafficSlice";
import TrafficLight from "./TrafficLight";

const TICK_INTERVAL = 100;

const TrafficController = () => {
    const dispatch = useDispatch();
    const { color, remainingMs, running } = useSelector((s) => s.traffic);

    const timers = useRef({ switchTimer: null, tickTimer: null });

    const timings = {
        green: parseInt(import.meta.env.VITE_GREEN_MS) || 5000,
        yellow: parseInt(import.meta.env.VITE_YELLOW_MS) || 2000,
        red: parseInt(import.meta.env.VITE_RED_MS) || 5000,
    };

    const next = { green: "yellow", yellow: "red", red: "green" };

    const clearTimers = () => {
        clearTimeout(timers.current.switchTimer);
        clearInterval(timers.current.tickTimer);
    };

    const startPhase = (phaseColor) => {
        const duration = timings[phaseColor];
        const endAt = Date.now() + duration;

        dispatch(setColor(phaseColor));
        dispatch(setRemainingMs(duration));
        clearTimers();

        timers.current.switchTimer = setTimeout(() => {
            startPhase(next[phaseColor]);
        }, duration);

        timers.current.tickTimer = setInterval(() => {
            dispatch(setRemainingMs(Math.max(endAt - Date.now(), 0)));
        }, TICK_INTERVAL);
    };

    useEffect(() => {
        startPhase(color);
        return () => clearTimers();
        // eslint-disable-next-line
    }, []);

    const remainingSec = (remainingMs / 1000).toFixed(2);

    return (
        <div className="text-center mt-4">
            <h3>Traffic Light System</h3>

            <div className="bg-dark p-3 rounded" style={{ width: 150 }}>

                <TrafficLight color="red" active={color === "red"} />
                <TrafficLight color="yellow" active={color === "yellow"} />
                <TrafficLight color="green" active={color === "green"} />

            </div>

            <div className="mt-3 fs-5">
                <strong>State:</strong> {color.toUpperCase()}
            </div>

            <div className="fs-5 mt-1">
                <strong>Remaining:</strong> {remainingSec}s
            </div>
        </div>
    );
};

export default TrafficController;
