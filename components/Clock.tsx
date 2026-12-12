"use client";
import { useEffect, useState } from "react";
import { FiGlobe } from "react-icons/fi";

const germanTime = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/Berlin",
    hour: "2-digit",
    minute: "2-digit",
});

export default function Clock() {
    const [time, setTime] = useState("");
    useEffect(() => {
        const tick = () => setTime(germanTime.format(new Date()));
        tick();
        const timer = setInterval(tick, 1000);
        return () => clearInterval(timer);
    }, []);
    return (
        <span className="flex items-center gap-2 tabular-nums">
            <FiGlobe size={17} /> Germany <span className="opacity-50">/</span>{" "}
            {time}
        </span>
    );
}
