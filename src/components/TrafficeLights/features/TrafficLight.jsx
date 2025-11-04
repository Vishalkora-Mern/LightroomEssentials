import React from "react";

const TrafficLight = ({ color, active }) => {
    const style = {
        width: 90,
        height: 90,
        borderRadius: "50%",
        margin: "10px auto",
        backgroundColor: active ? color : "#333",
        opacity: active ? 1 : 0.3,
        transition: "all 0.3s ease-in-out",
    };

    return <div style={style}></div>;
};

export default TrafficLight;
