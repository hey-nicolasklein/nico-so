"use client";
import SpringObject from "./SpringObject";
import { useState } from "react";
import Keepsake from "./Keepsake";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { FiArrowLeft, FiArrowRight, FiArrowUpRight } from "react-icons/fi";
import prints from "../data/portfolio";

const number = (n: number) => String(n).padStart(2, "0");

export default function Prints() {
    const [index, setIndex] = useState(0);
    const [direction, setDirection] = useState(1);
    const current = prints[index];
    const reduce = useReducedMotion();
    function turn(step: number) {
        setDirection(step);
        setIndex((i) => (i + step + prints.length) % prints.length);
    }
    return (
        <section
            className="prints"
            aria-label="Selected photos, work and favorites"
            aria-roledescription="carousel"
            onKeyDown={(e) => {
                if (e.key === "ArrowRight") turn(1);
                if (e.key === "ArrowLeft") turn(-1);
            }}
        >
            <div className="stack">
                <AnimatePresence initial={false} custom={direction}>
                    {[2, 1, 0].map((depth) => {
                        const id = (index + depth) % prints.length;
                        const print = prints[id];
                        const top = depth === 0;
                        return (
                            <motion.div
                                key={id}
                                className="print"
                                aria-hidden={!top}
                                style={{
                                    zIndex: 3 - depth,
                                    touchAction: "pan-y",
                                }}
                                initial={false}
                                animate={{
                                    rotate: [5, -9, 14][depth],
                                    x: ["0%", "-8%", "5%"][depth],
                                    y: ["0%", "-2%", "-3%"][depth],
                                    opacity: 1,
                                }}
                                variants={{
                                    away: (step: number) => ({
                                        x:
                                            reduce || !top
                                                ? 0
                                                : step * -78 + "%",
                                        rotate: reduce || !top ? 5 : -step * 8,
                                        opacity: 0,
                                        transition: {
                                            duration: reduce || !top ? 0 : 0.28,
                                            ease: "easeOut",
                                        },
                                    }),
                                }}
                                exit="away"
                                transition={{
                                    duration: reduce ? 0 : 0.38,
                                    ease: [0.22, 1, 0.36, 1],
                                }}
                            >
                                <SpringObject
                                    format={print.format}
                                    disabled={!top}
                                    onTurn={turn}
                                >
                                    <Keepsake item={print} eager />
                                    {top && id !== 0 && (
                                        <div
                                            className="print-note"
                                            aria-hidden="true"
                                        >
                                            {print.category === "Favorites" && (
                                                <svg
                                                    viewBox="0 0 32 30"
                                                    fill="none"
                                                    stroke="currentColor"
                                                    strokeWidth="2.6"
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                >
                                                    <path d="M15 26C11 21 1 13 3 6C5 0 12 3 15 11C19 2 28 0 29 7C30 14 20 21 15 26Z" />
                                                </svg>
                                            )}
                                            {print.note}
                                        </div>
                                    )}
                                    {id === 0 && (
                                        <svg
                                            className="rays"
                                            viewBox="0 0 90 90"
                                            aria-hidden="true"
                                            fill="none"
                                            stroke="currentColor"
                                            strokeWidth="7"
                                            strokeLinecap="round"
                                        >
                                            <path d="M57 37 52 6M37 49 9 23M29 70 4 67" />
                                        </svg>
                                    )}
                                    {id === 0 && (
                                        <svg
                                            className="sticker"
                                            viewBox="0 0 100 100"
                                            aria-hidden="true"
                                        >
                                            <circle
                                                cx="50"
                                                cy="50"
                                                r="49"
                                                fill="currentColor"
                                            />
                                            <g fill="#191915">
                                                <ellipse
                                                    cx="37"
                                                    cy="39"
                                                    rx="4.4"
                                                    ry="11"
                                                />
                                                <ellipse
                                                    cx="62"
                                                    cy="39"
                                                    rx="4.4"
                                                    ry="11"
                                                />
                                            </g>
                                            <path
                                                d="M20 53C27 86 73 86 80 53M16 55l8-4m52 0 8 4"
                                                stroke="#191915"
                                                strokeWidth="4.5"
                                                strokeLinecap="round"
                                                fill="none"
                                            />
                                        </svg>
                                    )}
                                </SpringObject>
                            </motion.div>
                        );
                    })}
                </AnimatePresence>
            </div>
            <div className="controls flex justify-center items-center gap-5">
                <button aria-label="Previous print" onClick={() => turn(-1)}>
                    <FiArrowLeft />
                </button>
                <div className="tabular-nums" aria-live="polite">
                    <span className="sr-only">
                        {current.title}, {current.note},{" "}
                    </span>
                    {number(index + 1)}{" "}
                    <span className="muted">/ {number(prints.length)}</span>
                </div>
                <button aria-label="Next print" onClick={() => turn(1)}>
                    <FiArrowRight />
                </button>
            </div>
            {index !== 0 && (
                <a className="source" href={current.externalLink}>
                    {current.title} <FiArrowUpRight />
                </a>
            )}
            <div className="hint" hidden={index !== 0} aria-hidden="true">
                {current.note}
                <svg
                    viewBox="0 0 94 60"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.3"
                    strokeLinecap="round"
                >
                    <path d="M88 46Q28 62 8 7M4 26Q5 15 8 6L26 16" />
                </svg>
            </div>
        </section>
    );
}
