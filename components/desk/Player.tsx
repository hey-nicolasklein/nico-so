import Image from "next/image";
import { useEffect, useRef, useState, type RefObject } from "react";
import { FiSkipBack, FiSkipForward, FiPlay, FiPause } from "react-icons/fi";
import type ITrack from "../../interfaces/ITrack";

type Update = {
    position: number;
    duration: number;
    isPaused: boolean;
    isBuffering: boolean;
};
type Controller = {
    addListener(
        event: "playback_update",
        fn: (event: { data: Update }) => void,
    ): void;
    addListener(event: "ready" | "error", fn: () => void): void;
    togglePlay(): void;
    seek(seconds: number): void;
    destroy(): void;
};
type SpotifyApi = {
    createController(
        el: HTMLElement,
        options: { uri: string; width: string; height: number; theme: string },
        callback: (controller: Controller) => void,
    ): void;
};
let api: Promise<SpotifyApi> | undefined;
function loadApi() {
    return (api ??= new Promise<SpotifyApi>((resolve, reject) => {
        Object.assign(window, { onSpotifyIframeApiReady: resolve });
        const script = document.createElement("script");
        script.src = "https://open.spotify.com/embed/iframe-api/v1";
        script.onerror = reject;
        document.head.appendChild(script);
    }));
}
export type Control = "toggle" | "previous" | "next" | "seek";
export type DeckAction = (actionRef: Control, fraction?: number) => void;
export default function Player({
    song,
    actionRef,
    change,
    report,
    broken,
}: {
    song: ITrack;
    actionRef: RefObject<DeckAction | null>;
    change: (step: number) => void;
    report: (playing: boolean, progress: number) => void;
    broken: boolean;
}) {
    const mount = useRef<HTMLDivElement>(null);
    const [status, setStatus] = useState<"loading" | "ready" | "fallback">(
        "loading",
    );
    const [fallbackLoaded, setFallbackLoaded] = useState(false);
    const loading =
        status === "loading" || (status === "fallback" && !fallbackLoaded);
    const [playing, setPlaying] = useState(false);
    const [hint, setHint] = useState("");
    const id = song.url.split("/").pop();
    useEffect(() => {
        const host = mount.current!;
        let controller: Controller | undefined,
            cancelled = false,
            ready = false,
            duration = 0;
        function fallback() {
            if (cancelled) return;
            clearTimeout(timeout);
            controller?.destroy();
            controller = undefined;
            ready = false;
            setStatus("fallback");
            report(false, 0);
        }
        const timeout = window.setTimeout(fallback, 10000);
        actionRef.current = (command, fraction = 0) => {
            if (command === "next" || command === "previous") {
                change(command === "next" ? 1 : -1);
                return;
            }
            if (!ready || !controller) {
                setHint("Use the Spotify player below to start.");
                return;
            }
            if (command === "toggle") controller.togglePlay();
            else if (duration > 0)
                controller.seek(Math.floor((fraction * duration) / 1000));
            else setHint("Start the record before moving the needle.");
        };
        loadApi()
            .then((sdk) => {
                if (cancelled || !host.isConnected) return;
                const target = document.createElement("div");
                host.replaceChildren(target);
                sdk.createController(
                    target,
                    {
                        uri: "spotify:track:" + id,
                        width: "100%",
                        height: 80,
                        theme: "0",
                    },
                    (c) => {
                        if (cancelled) {
                            c.destroy();
                            return;
                        }
                        controller = c;
                        c.addListener("ready", () => {
                            if (cancelled || !host.isConnected) return;
                            clearTimeout(timeout);
                            ready = true;
                            setStatus("ready");
                            setHint("");
                        });
                        c.addListener("error", fallback);
                        c.addListener("playback_update", ({ data }) => {
                            if (cancelled || !host.isConnected) return;
                            duration = data.duration;
                            const running = !data.isPaused && !data.isBuffering;
                            setPlaying(running);
                            if (running) setHint("");
                            report(
                                running,
                                duration ? data.position / duration : 0,
                            );
                        });
                    },
                );
            })
            .catch(fallback);
        return () => {
            cancelled = true;
            clearTimeout(timeout);
            controller?.destroy();
            actionRef.current = null;
            report(false, 0);
        };
    }, [actionRef, change, id, report]);
    return (
        <div className="desk-player">
            {!broken && (
                <p>
                    {status === "fallback"
                        ? "Use Spotify below to listen."
                        : hint ||
                          "Tap the record to play or pause. Drag the needle to seek."}
                </p>
            )}
            <div className="flex items-center gap-1">
                <button aria-label="Previous track" onClick={() => change(-1)}>
                    <FiSkipBack />
                </button>
                {status !== "fallback" && (
                    <button
                        disabled={loading}
                        aria-label={playing ? "Pause record" : "Play record"}
                        onClick={() => actionRef.current?.("toggle")}
                    >
                        {playing ? <FiPause /> : <FiPlay />}
                    </button>
                )}
                <button aria-label="Next track" onClick={() => change(1)}>
                    <FiSkipForward />
                </button>
                <span className="truncate">
                    {song.title} · {song.artists[0]?.name}
                </span>
            </div>
            <div className="spotify-slot">
                {status === "fallback" ? (
                    <iframe
                        onLoad={() => setFallbackLoaded(true)}
                        title="Spotify track"
                        src={`https://open.spotify.com/embed/track/${id}?theme=0`}
                        height="80"
                        width="100%"
                        allow="autoplay; encrypted-media; fullscreen"
                    />
                ) : (
                    <div ref={mount} />
                )}
                {loading && (
                    <div className="spotify-stub" role="status">
                        <Image
                            src={song.cover}
                            unoptimized
                            alt=""
                            width={64}
                            height={64}
                        />
                        <div className="min-w-0">
                            <div className="truncate font-bold">
                                {song.title}
                            </div>
                            <div className="truncate text-sm opacity-75">
                                {song.artists.map((a) => a.name).join(", ")}
                            </div>
                            <div className="text-xs opacity-75">
                                Loading Spotify…
                            </div>
                        </div>
                        <span aria-hidden="true" />
                    </div>
                )}
            </div>
        </div>
    );
}
