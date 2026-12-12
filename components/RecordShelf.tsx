"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { BsSpotify } from "react-icons/bs";
import { FiArrowUpRight, FiPlay, FiX } from "react-icons/fi";
import type ITrack from "../interfaces/ITrack";
import SpringObject from "./SpringObject";

export default function RecordShelf({ tracks }: { tracks: ITrack[] }) {
    const [selected, setSelected] = useState(0);
    const [player, setPlayer] = useState<number | null>(null);
    const current = tracks[selected];
    const previewTimer = useRef<number | undefined>(undefined);
    const cancelPreview = () => window.clearTimeout(previewTimer.current);
    useEffect(() => cancelPreview, []);
    return (
        <section
            className="collection music"
            id="music"
            aria-labelledby="music-title"
        >
            <div className="turntable">
                <h2 id="music-title">On repeat</h2>
                <div className="lp">
                    <SpringObject format="record">
                        <div className="platter">
                            <div className="grooves">
                                <Image
                                    src={current.cover}
                                    alt=""
                                    width={100}
                                    height={100}
                                />
                            </div>
                        </div>
                        <div className="sleeve">
                            <Image
                                key={current.cover}
                                src={current.cover}
                                alt={`Cover art for ${current.title}`}
                                fill
                                sizes="(max-width:760px) 57vw, 350px"
                            />
                        </div>
                    </SpringObject>
                </div>
                <a
                    className="listen"
                    href={current.url}
                    aria-label={`Listen to ${current.title} on Spotify`}
                >
                    <BsSpotify size={22} /> Listen on Spotify <FiArrowUpRight />
                </a>
            </div>
            <ol className="tracks">
                {tracks.map((track, i) => {
                    const open = player === i;
                    const artists = track.artists.map((a) => a.name).join(", ");
                    const credit =
                        track.artists.length > 3
                            ? `${track.artists[0].name} + ${track.artists.length - 1} more`
                            : artists;
                    const id = track.url.split("/").pop();
                    return (
                        <li key={track.url + i}>
                            <div className="track-line">
                                <button
                                    className="track"
                                    aria-expanded={open}
                                    aria-label={`${open ? "Close" : "Open"} Spotify player for ${track.title} by ${artists}`}
                                    onPointerEnter={(e) => {
                                        if (
                                            e.pointerType === "mouse" &&
                                            player === null
                                        )
                                            previewTimer.current =
                                                window.setTimeout(
                                                    () => setSelected(i),
                                                    160,
                                                );
                                    }}
                                    onPointerLeave={cancelPreview}
                                    onFocus={() => {
                                        cancelPreview();
                                        if (player === null) setSelected(i);
                                    }}
                                    onClick={() => {
                                        cancelPreview();
                                        setSelected(i);
                                        setPlayer(open ? null : i);
                                    }}
                                >
                                    <span className="rank">
                                        {String(i + 1).padStart(2, "0")}
                                    </span>
                                    <span className="track-art">
                                        <Image
                                            src={track.cover}
                                            alt=""
                                            width={52}
                                            height={52}
                                        />
                                        <span>
                                            {open ? (
                                                <FiX />
                                            ) : (
                                                <FiPlay fill="currentColor" />
                                            )}
                                        </span>
                                    </span>
                                    <span className="min-w-0">
                                        <span className="block truncate">
                                            {track.title}
                                        </span>
                                        <small
                                            className="block truncate muted"
                                            title={artists}
                                        >
                                            {credit}
                                        </small>
                                    </span>
                                    {selected === i && (
                                        <span
                                            className="levels"
                                            aria-hidden="true"
                                        >
                                            <i />
                                            <i />
                                            <i />
                                            <i />
                                            <i />
                                        </span>
                                    )}
                                    <span className="duration">
                                        {track.duration}
                                    </span>
                                </button>
                                <a
                                    href={track.url}
                                    aria-label={`Open ${track.title} on Spotify`}
                                >
                                    <FiArrowUpRight />
                                </a>
                            </div>
                            {open && (
                                <iframe
                                    title={`Spotify player for ${track.title}`}
                                    src={`https://open.spotify.com/embed/track/${id}?theme=0`}
                                    height="80"
                                    width="100%"
                                    allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                                />
                            )}
                        </li>
                    );
                })}
            </ol>
        </section>
    );
}
