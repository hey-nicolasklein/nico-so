"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { FiArrowLeft, FiArrowRight, FiArrowUpRight } from "react-icons/fi";
import portfolio, { galleryLinks } from "../data/portfolio";
import type { PortfolioItem } from "../interfaces/content";
import SpringObject from "./SpringObject";
import Keepsake from "./Keepsake";

const collections = [
    {
        name: "Ergosign",
        hash: "#ergosign",
        description: "Talks, writing and project stories",
    },
    { name: "Art", hash: "#art", description: "3D renders and illustrations" },
    {
        name: "Photography",
        hash: "#photography",
        description: "Concerts and portraits",
    },
].map((group) => ({
    ...group,
    items: portfolio.filter((item) => item.category === group.name),
}));

const favorites = portfolio.filter((item) => item.category === "Favorites");

function ShelfItem({ item }: { item: PortfolioItem }) {
    const [selected, setSelected] = useState(0);
    const [preview, setPreview] = useState<number | null>(null);
    const frames = item.additionalFrames && [item, ...item.additionalFrames];
    return (
        <li>
            <a className="block" draggable={false} href={item.externalLink}>
                <div
                    className="mount"
                    onPointerMove={
                        frames &&
                        ((e) => {
                            if (e.pointerType !== "mouse" || e.buttons) return;
                            const bounds =
                                e.currentTarget.getBoundingClientRect();
                            const fraction =
                                (e.clientX - bounds.left) / bounds.width;
                            setPreview(
                                Math.min(
                                    frames.length - 1,
                                    Math.max(
                                        0,
                                        Math.floor(fraction * frames.length),
                                    ),
                                ),
                            );
                        })
                    }
                    onPointerLeave={() => setPreview(null)}
                >
                    <SpringObject format={item.format}>
                        <Keepsake
                            item={item}
                            frameIndex={preview ?? selected}
                        />
                    </SpringObject>
                </div>
                <h3 className="flex items-center justify-between">
                    {item.title}
                    <FiArrowUpRight />
                </h3>
                <p className="muted">{item.subtitle}</p>
            </a>
            {frames && (
                <div
                    className="contact-sheet"
                    role="group"
                    aria-label={`Photos from ${item.title}`}
                    onPointerLeave={() => setPreview(null)}
                >
                    {frames.map((frame, i) => (
                        <button
                            key={frame.imageUrl}
                            aria-pressed={selected === i}
                            aria-label={`Show photo ${i + 1}: ${frame.imageAlt}`}
                            data-preview={(preview ?? selected) === i}
                            onPointerEnter={(e) => {
                                if (e.pointerType === "mouse") setPreview(i);
                            }}
                            onClick={() => {
                                setSelected(i);
                                setPreview(null);
                            }}
                        >
                            <Image
                                src={frame.imageUrl}
                                alt=""
                                width={54}
                                height={54}
                            />
                        </button>
                    ))}
                </div>
            )}
            {item.projectUrl && (
                <a
                    className="inline-flex items-center gap-1 mt-2 underline underline-offset-4"
                    href={item.projectUrl}
                >
                    FichtelApp case study <FiArrowUpRight />
                </a>
            )}
        </li>
    );
}

function Shelf({
    items,
    more,
}: {
    items: PortfolioItem[];
    more?: PortfolioItem;
}) {
    return (
        <ul className="shelf grid gap-x-10 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((item) => (
                <ShelfItem item={item} key={item.title} />
            ))}
            {more && (
                <li className="more-work text-center">
                    <a
                        className="block"
                        draggable={false}
                        href={more.externalLink}
                    >
                        <div className="mount">
                            <SpringObject format={more.format}>
                                <Keepsake item={more} />
                            </SpringObject>
                        </div>
                        <span className="hello inline-flex items-center gap-2">
                            {more.title} <FiArrowUpRight />
                        </span>
                        <p className="muted mx-auto mt-2">{more.subtitle}</p>
                    </a>
                    {more.category === "Art" && (
                        <a
                            className="inline-flex items-center gap-1 mt-2 underline underline-offset-4"
                            href="https://www.instagram.com/3d.nicolasklein/"
                        >
                            All 3D renders <FiArrowUpRight />
                        </a>
                    )}
                </li>
            )}
        </ul>
    );
}

function Overview() {
    return (
        <ul className="collection-index">
            {collections.map(({ name, hash, items, description }) => (
                <li key={name}>
                    <a href={hash}>
                        <div className="bundle" aria-hidden="true">
                            {items
                                .slice(0, 3)
                                .reverse()
                                .map((item) => (
                                    <div key={item.title}>
                                        <Keepsake item={item} />
                                    </div>
                                ))}
                        </div>
                        <div>
                            <h3>
                                {name} <span>({items.length})</span>
                            </h3>
                            <p className="muted">{description}</p>
                        </div>
                        <FiArrowRight aria-hidden="true" />
                    </a>
                </li>
            ))}
        </ul>
    );
}

export default function Collection() {
    const [active, setActive] = useState<(typeof collections)[number]>();
    const heading = useRef<HTMLHeadingElement>(null);

    useEffect(() => {
        function navigate() {
            const group = collections.find(
                (entry) => entry.hash === location.hash,
            );
            if (
                !group &&
                location.hash !== "#collection" &&
                location.hash !== ""
            )
                return;
            setActive(group);
            if (location.hash) {
                heading.current?.focus({ preventScroll: true });
                heading.current?.scrollIntoView({
                    block: "start",
                    behavior: "instant",
                });
            }
        }
        navigate();
        window.addEventListener("hashchange", navigate);
        return () => window.removeEventListener("hashchange", navigate);
    }, []);

    return (
        <>
            <section id="collection" className="collection">
                <div className="collection-heading">
                    <h2 tabIndex={-1} ref={heading}>
                        {active?.name ?? "Things I made"}
                    </h2>
                    {active && (
                        <a
                            className="inline-flex items-center gap-2"
                            href="#collection"
                        >
                            <FiArrowLeft />
                            All collections
                        </a>
                    )}
                </div>
                {active ? (
                    <Shelf
                        items={active.items}
                        more={galleryLinks[active.name]}
                    />
                ) : (
                    <Overview />
                )}
            </section>
            <section id="favorites" className="collection">
                <h2 className="mb-12">Things I like</h2>
                <Shelf items={favorites} />
            </section>
        </>
    );
}
