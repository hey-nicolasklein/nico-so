"use client";
import { useEffect, useRef, useState, lazy, Suspense } from "react";
import { createPortal } from "react-dom";
import type ITrack from "../interfaces/ITrack";
import { FiX } from "react-icons/fi";
import "./desk/desk.css";

const Desk = lazy(() => import("./desk/Desk"));

function DeskDialog({
    tracks,
    close,
}: {
    tracks: ITrack[];
    close: () => void;
}) {
    const ref = useRef<HTMLDialogElement>(null);
    useEffect(() => {
        const dialog = ref.current!;
        dialog.showModal();
        return () => dialog.close();
    }, []);
    function dismiss() {
        ref.current?.close();
        close();
    }
    return (
        <dialog
            ref={ref}
            className="desk"
            aria-label="Nicolas’s interactive desk"
            onCancel={(e) => {
                e.preventDefault();
                dismiss();
            }}
        >
            <button
                className="desk-round desk-close"
                aria-label="Close desk"
                onClick={dismiss}
            >
                <FiX />
            </button>
            <Suspense
                fallback={
                    <div className="desk-loading">Setting up my desk…</div>
                }
            >
                <Desk tracks={tracks} />
            </Suspense>
        </dialog>
    );
}

export default function DeskButton({ tracks }: { tracks: ITrack[] }) {
    const [open, setOpen] = useState(false);
    const button = useRef<HTMLButtonElement>(null);
    return (
        <>
            <button
                ref={button}
                className="star"
                type="button"
                aria-label="Explore my desk in 3D"
                aria-haspopup="dialog"
                onClick={() => setOpen(true)}
            >
                <svg viewBox="0 0 100 100" aria-hidden="true">
                    {[0, 45, 90, 135].map((angle) => (
                        <path
                            key={angle}
                            d="M50 0V100"
                            transform={`rotate(${angle} 50 50)`}
                            stroke="currentColor"
                            strokeWidth="17"
                        />
                    ))}
                </svg>
                <span>Explore my desk</span>
            </button>
            {open &&
                createPortal(
                    <DeskDialog
                        tracks={tracks}
                        close={() => {
                            setOpen(false);
                            button.current?.focus({ preventScroll: true });
                        }}
                    />,
                    document.body,
                )}
        </>
    );
}
