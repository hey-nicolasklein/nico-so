import DeskButton from "../components/DeskButton";
import RecordShelf from "../components/RecordShelf";
import photos from "../data/photos";
import Image from "next/image";
import { FiArrowUpRight, FiArrowUp, FiArrowDown, FiPlus } from "react-icons/fi";
import Clock from "../components/Clock";
import Prints from "../components/Prints";
import Collection from "../components/Collection";
import skills from "../data/skills";
import cv from "../data/cv";
import socials from "../data/socialLinks";
import { getTopTracks } from "../lib/spotify";

export const revalidate = 86400;

async function topTracks() {
    if (
        !process.env.SPOTIFY_REFRESH_TOKEN ||
        !process.env.SPOTIFY_CLIENT_ID ||
        !process.env.SPOTIFY_CLIENT_SECRET
    )
        return [];
    return getTopTracks().catch(() => []);
}

export default async function Home() {
    const tracks = await topTracks();
    return (
        <main id="top">
            <div className="cover wrap">
                <header className="flex items-center justify-between">
                    <a
                        className="logo"
                        href="#top"
                        aria-label="Nicolas Klein, home"
                    >
                        nk<span>.</span>
                    </a>
                    <nav className="flex items-center">
                        <a href="#about">About</a>
                        <a href="#collection">Collection</a>
                        <a
                            className="hello flex items-center gap-2"
                            href="mailto:hey@nico.so"
                        >
                            Say hello <FiArrowUpRight />
                        </a>
                    </nav>
                </header>
                <div className="hero">
                    <div className="intro">
                        <p className="script">Hey, I’m</p>
                        <h1>
                            Nicolas
                            <br />
                            Klein
                            <DeskButton tracks={tracks} />
                        </h1>
                        <p className="bio">
                            I work on AI at{" "}
                            <a href="https://www.ergosign.de/">Ergosign</a>,
                            make digital art
                            <br className="hidden sm:block" /> and shoot
                            portraits in Germany.
                        </p>
                    </div>
                    <Prints />
                </div>
                <div className="baseline flex items-center justify-between">
                    <a className="flex items-center gap-2" href="#about">
                        <FiArrowDown size={19} />
                        Scroll to explore
                    </a>
                    <Clock />
                </div>
            </div>
            <div className="wrap">
                <section id="about" className="chapter">
                    <h2>About me</h2>
                    <div>
                        <p className="lead">
                            I’m the Technology Manager for AI &amp; Data at{" "}
                            <a href="https://www.ergosign.de/">Ergosign</a> in
                            southwest Germany. I started in UX engineering,
                            working on embedded systems and mobile apps. After
                            hours, I’m usually behind a{" "}
                            <a href="https://nicolasklein.photography/">
                                camera
                            </a>{" "}
                            or working on a{" "}
                            <a href="https://www.instagram.com/3d.nicolasklein/">
                                3D scene
                            </a>
                            .
                        </p>
                        <p className="tools">
                            My toolkit includes{" "}
                            {skills
                                .map((s) => s.title)
                                .slice(0, -1)
                                .join(", ")}{" "}
                            and {skills.at(-1)?.title}.
                        </p>
                        {cv.map((entry) => (
                            <details key={entry.id} className="row">
                                <summary className="flex items-center gap-4">
                                    <span className="muted text-sm tabular-nums">
                                        {entry.timeFrom} – {entry.timeTo}
                                    </span>
                                    {entry.title.endsWith("Ergosign") ? (
                                        <span className="flex flex-wrap items-center gap-x-2 gap-y-1">
                                            {entry.title.slice(
                                                0,
                                                -"Ergosign".length,
                                            )}
                                            <Image
                                                src="/assets/ergosign.svg"
                                                width={145}
                                                height={18}
                                                alt="Ergosign"
                                                className="w-[6.6em] h-auto invert"
                                            />
                                        </span>
                                    ) : (
                                        entry.title
                                    )}
                                    <FiPlus className="ml-auto shrink-0" />
                                </summary>
                                <p>
                                    {entry.description}{" "}
                                    <a href={entry.link}>
                                        Visit{" "}
                                        {entry.category === "experience"
                                            ? "Ergosign"
                                            : "htw saar"}{" "}
                                        <FiArrowUpRight className="inline" />
                                    </a>
                                </p>
                            </details>
                        ))}
                    </div>
                </section>
                <section className="collection">
                    <div className="flex items-center justify-between flex-wrap gap-4 mb-12">
                        <h2>Camera roll</h2>
                        <a
                            className="inline-flex items-center gap-1 text-lg"
                            href="https://www.instagram.com/hey.nicolasklein/"
                        >
                            @hey.nicolasklein <FiArrowUpRight />
                        </a>
                    </div>
                    <div className="roll grid grid-cols-3 md:grid-cols-6 gap-2 sm:gap-4">
                        {photos.map((photo) => (
                            <a
                                key={photo.code}
                                href={photo.href}
                                className="block"
                            >
                                <div className="relative overflow-hidden aspect-[3/4]">
                                    <Image
                                        src={photo.src}
                                        alt={photo.alt}
                                        fill
                                        sizes="(max-width:768px) 30vw, 240px"
                                        className="object-cover"
                                    />
                                </div>
                                <time
                                    className="block mt-2 text-sm muted"
                                    dateTime={photo.date}
                                >
                                    {photo.label}
                                </time>
                            </a>
                        ))}
                    </div>
                    <div className="camera-bag" aria-label="Cameras I carry">
                        <a href="https://nicolasklein.photography/">
                            <Image
                                src="/assets/desk/fuji.webp"
                                width={336}
                                height={185}
                                alt="Silver Fujifilm X100V"
                                unoptimized
                            />
                            <div>
                                <h3>
                                    Fujifilm X100V <FiArrowUpRight />
                                </h3>
                                <p>
                                    For stills. One fixed lens means I have to
                                    move my feet.
                                </p>
                            </div>
                        </a>
                        <a href="https://www.instagram.com/hey.nicolasklein/reels/">
                            <Image
                                src="/assets/desk/osmo.webp"
                                width={522}
                                height={332}
                                alt="DJI Osmo Action 4"
                                unoptimized
                            />
                            <div>
                                <h3>
                                    Osmo Action 4 <FiArrowUpRight />
                                </h3>
                                <p>
                                    My digital time capsule. I take it to every
                                    spot and save the footage for someday.
                                </p>
                            </div>
                        </a>
                    </div>
                </section>
                <Collection />
                {tracks.length > 0 && <RecordShelf tracks={tracks} />}
            </div>
            <footer>
                <div className="wrap">
                    <a
                        className="email inline-flex items-center"
                        href="mailto:hey@nico.so"
                    >
                        hey@nico.so
                        <FiArrowUpRight />
                    </a>
                    <div className="flex flex-wrap gap-5 items-center">
                        {socials
                            .filter((s) => s.visible)
                            .map((s) => (
                                <a key={s.id} href={s.url}>
                                    {s.platform}
                                </a>
                            ))}
                        <a
                            className="ml-auto"
                            href="#top"
                            aria-label="Back to top"
                        >
                            <FiArrowUp size={24} />
                        </a>
                    </div>
                </div>
            </footer>
        </main>
    );
}
