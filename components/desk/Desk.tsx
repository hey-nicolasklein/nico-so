import Player, { type DeckAction } from "./Player";
import Image from "next/image";
import {
    useCallback,
    useEffectEvent,
    useEffect,
    useRef,
    useState,
} from "react";
import {
    FiSun,
    FiMoon,
    FiArrowUpRight,
    FiArrowLeft,
    FiArrowRight,
    FiRotateCcw,
    FiGrid,
} from "react-icons/fi";
import { useReducedMotion } from "framer-motion";
import { buildScene } from "./scene";
import { books, library, reading } from "./books";
import { items, photos, days, prints, forest, portrait } from "./items";
import type ITrack from "../../interfaces/ITrack";

export default function Desk({ tracks }: { tracks: ITrack[] }) {
    const canvas = useRef<HTMLCanvasElement>(null);
    const scene = useRef<ReturnType<typeof buildScene> | null>(null);
    const [selected, select] = useState(-1);
    const [night, setNight] = useState(false);
    const [broken, setBroken] = useState(false);
    const [menu, setMenu] = useState(false);
    const [track, setTrack] = useState(0);
    const controls = useRef<DeckAction | null>(null);
    const change = useCallback(
        (step: number) =>
            setTrack((i) => (i + step + tracks.length) % tracks.length),
        [tracks.length],
    );
    const report = useCallback(
        (playing: boolean, progress: number) =>
            scene.current?.playback(playing, progress),
        [],
    );
    const [photo, setPhoto] = useState(0);
    const [day, setDay] = useState(0);
    const reduced = !!useReducedMotion();
    const [volume, setVolume] = useState(0);
    const [page, setPage] = useState(0);
    const turnPage = useCallback(
        (step: number) =>
            setPage((p) => (p + step + reading.length) % reading.length),
        [],
    );
    function openReading() {
        setVolume(books.length + page);
        select(items.findIndex((i) => i.id === "book"));
    }
    const [version, setVersion] = useState(0);
    const [mode, setMode] = useState(reduced ? "Flat" : "3D relief");
    const depth = mode !== "Flat";
    const clay = mode === "Clay";
    const print = days[day] === 100 ? forest[version].file : `day-${days[day]}`;
    const book = library[volume];
    const item = items[selected];
    const preview =
        item?.id === "book"
            ? book.cover
            : item?.id === "kindle"
              ? reading[page].ink
              : item?.id === "art"
                ? `/assets/desk/${print}.webp`
                : item?.id === "portrait"
                  ? portrait
                  : item?.id === "photo"
                    ? photos[photo].imageUrl
                    : null;
    const title =
        item?.id === "book"
            ? book.title
            : item?.id === "art"
              ? "Day " + days[day]
              : item?.name;
    const link =
        item?.id === "book"
            ? { url: book.url, action: "Read about this book" }
            : item?.id === "art"
              ? prints[day]
              : item;
    const song = tracks[track];
    const cover = song?.cover ?? "/assets/drake.jpg";
    const syncScene = useEffectEvent(() =>
        scene.current?.update({
            selected,
            night,
            cover,
            photo,
            print,
            day: days[day],
            depth,
            clay,
            book: book.cover,
            page,
            reduced,
        }),
    );
    useEffect(() => {
        const target = canvas.current!;
        let cancelled = false;
        async function start() {
            await document.fonts.ready;
            if (cancelled) return;
            try {
                scene.current = buildScene(
                    target,
                    select,
                    () => setBroken(true),
                    (action, value) => controls.current?.(action, value),
                    setVolume,
                    turnPage,
                );
                syncScene();
            } catch (error) {
                console.error(error);
                setBroken(true);
            }
        }
        start();
        return () => {
            cancelled = true;
            scene.current?.dispose();
            scene.current = null;
        };
    }, [turnPage]);
    useEffect(() => {
        syncScene();
    }, [
        selected,
        night,
        cover,
        photo,
        print,
        day,
        depth,
        clay,
        book.cover,
        page,
        reduced,
    ]);
    useEffect(() => {
        function key(e: KeyboardEvent) {
            if (e.key === "Escape" && (menu || selected >= 0)) {
                e.preventDefault();
                setMenu(false);
                select(-1);
            }
            if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
                e.preventDefault();
                setMenu(false);
                if (items[selected]?.id === "kindle") {
                    turnPage(e.key === "ArrowLeft" ? -1 : 1);
                    return;
                }
                select((i) =>
                    e.key === "ArrowLeft"
                        ? i <= 0
                            ? items.length - 1
                            : i - 1
                        : (i + 1) % items.length,
                );
            }
        }
        window.addEventListener("keydown", key);
        return () => window.removeEventListener("keydown", key);
    }, [selected, menu, turnPage]);

    return (
        <>
            <canvas aria-hidden="true" ref={canvas} hidden={broken} />
            {menu && !broken && (
                <div
                    className="absolute inset-0"
                    onClick={() => setMenu(false)}
                />
            )}
            <div className="desk-heading">
                <b>
                    nk<span>.</span>
                </b>{" "}
                <span>On my desk</span>
            </div>
            <div className="desk-tools">
                {!broken && (
                    <>
                        <button
                            className="desk-round"
                            aria-label={night ? "Daylight" : "Evening light"}
                            title={night ? "Daylight" : "Evening light"}
                            onClick={() => setNight(!night)}
                        >
                            {night ? <FiSun /> : <FiMoon />}
                        </button>
                        {!item && (
                            <button
                                className="desk-round"
                                aria-label="Reset desk"
                                title="Reset desk"
                                onClick={() => scene.current?.arrange()}
                            >
                                <FiRotateCcw />
                            </button>
                        )}
                    </>
                )}
                <button
                    className="desk-round"
                    aria-expanded={menu || (broken && !item)}
                    aria-label="Browse desk objects"
                    title="Browse desk objects"
                    onClick={() => {
                        setMenu(!menu);
                        select(-1);
                    }}
                >
                    <FiGrid />
                </button>
            </div>
            {(menu || (broken && !item)) && (
                <div className="desk-index">
                    {broken && (
                        <p>
                            3D is unavailable here. Explore the objects below.
                        </p>
                    )}
                    {items.map((entry, i) => (
                        <button
                            key={entry.id}
                            onClick={() => {
                                setMenu(false);
                                select(i);
                            }}
                        >
                            {entry.id === "art"
                                ? "100 days of art"
                                : entry.id === "book"
                                  ? "Red Rising & more books"
                                  : entry.name}
                            <FiArrowRight />
                        </button>
                    ))}
                </div>
            )}
            {item ? (
                <>
                    <section
                        key={item.id}
                        className="desk-detail"
                        data-object={item.id}
                        data-fallback={broken}
                        aria-live="polite"
                    >
                        <button className="put-back" onClick={() => select(-1)}>
                            <FiArrowLeft /> Back to desk
                        </button>
                        {broken && preview && (
                            <Image
                                className="desk-preview"
                                alt=""
                                width={500}
                                height={600}
                                unoptimized
                                src={preview}
                            />
                        )}
                        {item.id === "book" && (
                            <div className="book-credit">
                                {volume >= books.length
                                    ? reading[volume - books.length].author
                                    : `Pierce Brown · Red Rising saga · Book ${volume + 1}`}
                            </div>
                        )}
                        <h2
                            className={
                                item.id === "book" && volume >= books.length
                                    ? "other-book"
                                    : undefined
                            }
                        >
                            {title}
                        </h2>
                        {item.id === "book" && (
                            <>
                                <div
                                    className="book-row"
                                    role="group"
                                    aria-label="Red Rising in reading order and three more books"
                                >
                                    {library.map((b, i) => (
                                        <button
                                            key={b.title}
                                            title={b.title}
                                            aria-label={`Book ${i + 1}, ${b.title}`}
                                            aria-pressed={volume === i}
                                            onClick={() => setVolume(i)}
                                        >
                                            <Image
                                                unoptimized
                                                width={72}
                                                height={108}
                                                src={b.cover}
                                                alt=""
                                            />
                                        </button>
                                    ))}
                                </div>
                                <p>{book.story}</p>
                                {volume === books.length - 1 && (
                                    <div className="book-next">
                                        Up next · Red God, the planned seventh
                                        novel
                                    </div>
                                )}
                            </>
                        )}
                        {item.id === "cube" && !broken && (
                            <div className="photo-picks">
                                <button
                                    onClick={() => scene.current?.rotate(-0.6)}
                                >
                                    Turn left
                                </button>
                                <button
                                    onClick={() => scene.current?.rotate(0)}
                                >
                                    Line up
                                </button>
                                <button
                                    onClick={() => scene.current?.rotate(0.6)}
                                >
                                    Turn right
                                </button>
                            </div>
                        )}
                        {item.id === "book" ? null : item.id === "art" ? (
                            <>
                                {!broken && (
                                    <div className="print-mode">
                                        {["Flat", "3D relief", "Clay"].map(
                                            (option) => (
                                                <button
                                                    key={option}
                                                    aria-pressed={
                                                        mode === option
                                                    }
                                                    onClick={() =>
                                                        setMode(option)
                                                    }
                                                >
                                                    {option}
                                                </button>
                                            ),
                                        )}
                                        {depth && <span>Drag to tilt</span>}
                                    </div>
                                )}
                                <p>{prints[day].description}</p>
                                <div className="photo-picks art-picks">
                                    {days.map((number, i) => (
                                        <button
                                            key={number}
                                            aria-pressed={i === day}
                                            onClick={() => {
                                                setDay(i);
                                                setVersion(0);
                                            }}
                                        >
                                            {number}
                                        </button>
                                    ))}
                                </div>
                                {days[day] === 100 && (
                                    <div className="forest-views">
                                        <b>From the Blender files</b>
                                        <div className="photo-picks">
                                            {forest.map((v, i) => (
                                                <button
                                                    key={v.file}
                                                    onClick={() =>
                                                        setVersion(i)
                                                    }
                                                    aria-pressed={version === i}
                                                >
                                                    {v.label}
                                                </button>
                                            ))}
                                        </div>
                                    </div>
                                )}
                            </>
                        ) : item.id === "player" && song ? (
                            <Player
                                key={song.url}
                                song={song}
                                actionRef={controls}
                                change={change}
                                report={report}
                                broken={broken}
                            />
                        ) : (
                            <p>
                                {broken && item.id === "cube"
                                    ? "An optical illusion I built in Blender."
                                    : item.description}
                            </p>
                        )}
                        {item.id === "photo" && (
                            <div className="photo-picks">
                                {photos.map((p, i) => (
                                    <button
                                        key={p.label}
                                        aria-pressed={i === photo}
                                        onClick={() => setPhoto(i)}
                                    >
                                        {p.label}
                                    </button>
                                ))}
                            </div>
                        )}
                        {item.id === "kindle" && (
                            <>
                                <div className="reader-nav">
                                    <button
                                        aria-label="Previous Kindle book"
                                        onClick={() => turnPage(-1)}
                                    >
                                        <FiArrowLeft />
                                    </button>
                                    <span>{reading[page].title}</span>
                                    <button
                                        aria-label="Next Kindle book"
                                        onClick={() => turnPage(1)}
                                    >
                                        <FiArrowRight />
                                    </button>
                                </div>
                                <button
                                    className="device-toggle"
                                    onClick={openReading}
                                >
                                    Open book <FiArrowRight />
                                </button>
                            </>
                        )}
                        {!broken &&
                            (item.id === "mac" || item.id === "phone") && (
                                <button
                                    className="device-toggle"
                                    onClick={() =>
                                        scene.current?.toggleDevice()
                                    }
                                >
                                    {item.id === "mac"
                                        ? "Toggle lid"
                                        : "Flip phone"}
                                </button>
                            )}
                        {link.url && (
                            <a href={link.url}>
                                {link.action} <FiArrowUpRight />
                            </a>
                        )}
                    </section>
                    <div className="desk-pager">
                        <button
                            aria-label="Previous object"
                            onClick={() =>
                                select(
                                    (selected + items.length - 1) %
                                        items.length,
                                )
                            }
                        >
                            <FiArrowLeft />
                        </button>
                        {selected + 1} / {items.length}
                        <button
                            aria-label="Next object"
                            onClick={() =>
                                select((selected + 1) % items.length)
                            }
                        >
                            <FiArrowRight />
                        </button>
                    </div>
                </>
            ) : (
                !broken &&
                !menu && (
                    <div className="desk-hint">
                        Drag to move <span>·</span> Tap to inspect{" "}
                        <span className="desk-mouse">
                            · &nbsp; Scroll to rotate
                        </span>
                    </div>
                )
            )}
        </>
    );
}
