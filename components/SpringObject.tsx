"use client";
import { motion, useReducedMotion, useSpring } from "framer-motion";
import { useRef, type PointerEvent, type ReactNode } from "react";
import type { PortfolioItem } from "../interfaces/content";

// Mass, damping, and maximum displacement in pixels.
const weights = {
    frame: [2.4, 39, 43],
    book: [2, 35, 48],
    poster: [1.4, 28, 62],
    pass: [0.95, 20, 84],
    instant: [1.1, 24, 76],
    journal: [1.6, 31, 56],
    sketch: [0.9, 21, 60],
    film: [0.8, 19, 80],
    record: [1.5, 28, 68],
} satisfies Record<PortfolioItem["format"], [number, number, number]>;

type Props = {
    format: PortfolioItem["format"];
    children: ReactNode;
    onTurn?: (step: number) => void;
    disabled?: boolean;
};

export default function SpringObject({
    format,
    children,
    onTurn,
    disabled,
}: Props) {
    const [mass, damping, reach] = weights[format];
    const spring = { mass, damping, stiffness: 235 };
    const x = useSpring(0, spring);
    const y = useSpring(0, spring);
    const rotate = useSpring(0, { ...spring, stiffness: 165 });
    const reduce = useReducedMotion();
    const start = useRef<{
        id: number;
        x: number;
        y: number;
        width: number;
        time: number;
    } | null>(null);
    const pulled = useRef(false);
    function reset() {
        x.set(0);
        y.set(0);
        rotate.set(0);
    }
    function down(e: PointerEvent<HTMLDivElement>) {
        if (!e.isPrimary || e.button !== 0 || disabled) return;
        start.current = {
            id: e.pointerId,
            x: e.clientX,
            y: e.clientY,
            width: e.currentTarget.clientWidth,
            time: e.timeStamp,
        };
        pulled.current = false;
        e.currentTarget.setPointerCapture(e.pointerId);
    }
    // A long swipe commits while held. Short swipes and flicks commit on release.
    function swipe(e: PointerEvent<HTMLDivElement>, releasing: boolean) {
        const origin = start.current;
        if (!onTurn || !origin) return false;
        const dx = e.clientX - origin.x;
        const travel = Math.abs(dx);
        if (travel < Math.abs(e.clientY - origin.y) * 0.85) return false;
        const threshold = releasing
            ? Math.min(42, origin.width * 0.12)
            : Math.min(112, origin.width * 0.32);
        const flick =
            releasing &&
            travel >= 18 &&
            travel / Math.max(1, e.timeStamp - origin.time) > 0.5;
        if (travel < threshold && !flick) return false;
        // Consume this pointer once, even if it stays down over the next print.
        start.current = null;
        if (dx > 0) reset();
        onTurn(dx < 0 ? 1 : -1);
        return true;
    }
    function move(e: PointerEvent<HTMLDivElement>) {
        if (!e.isPrimary || disabled) return;
        const origin = start.current;
        if (!origin || origin.id !== e.pointerId) return;
        const dx = e.clientX - origin.x,
            dy = e.clientY - origin.y;
        const distance = Math.hypot(dx, dy);
        if (!pulled.current && distance < 6) return;
        pulled.current = true;
        if (swipe(e, false) || reduce) return;
        // Keep the first few pixels direct, then resist a long pull.
        const scale = distance
            ? (reach * Math.tanh(distance / reach)) / distance
            : 1;
        // The hero must follow a horizontal swipe even on the heavy frames.
        x.jump(dx * (onTurn ? 0.94 : scale));
        y.jump(dy * scale);
        rotate.jump(dx * scale * (format === "pass" ? -0.085 : 0.055));
    }
    function finish(e: PointerEvent<HTMLDivElement>) {
        const origin = start.current;
        if (!origin || origin.id !== e.pointerId) return;
        if (e.type === "pointerup" && swipe(e, true)) return;
        start.current = null;
        reset();
        if (e.type === "pointerup" && !pulled.current) onTurn?.(1);
    }
    return (
        <div
            className="spring-area"
            onPointerDown={down}
            onPointerMove={move}
            onPointerUp={finish}
            onLostPointerCapture={finish}
            onPointerCancel={finish}
            onClickCapture={(e) => {
                if (pulled.current && e.detail > 0) e.preventDefault();
            }}
            onDragStart={(e) => e.preventDefault()}
        >
            <motion.div className="spring-body" style={{ x, y, rotate }}>
                {children}
            </motion.div>
        </div>
    );
}
