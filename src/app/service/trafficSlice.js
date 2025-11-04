import { createSlice } from "@reduxjs/toolkit";

const trafficSlice = createSlice({
    name: "traffic",
    initialState: {
        color: "green",
        remainingMs: 0,
        running: true,
    },
    reducers: {
        setColor: (state, action) => {
            state.color = action.payload;
        },
        setRemainingMs: (state, action) => {
            state.remainingMs = action.payload;
        },
        setRunning: (state, action) => {
            state.running = action.payload;
        },
    },
});

export const { setColor, setRemainingMs, setRunning } = trafficSlice.actions;
export default trafficSlice.reducer;
