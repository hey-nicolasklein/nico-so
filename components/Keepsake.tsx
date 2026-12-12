import Image from "next/image";
import type { PortfolioItem } from "../interfaces/content";

export default function Keepsake({
    item,
    eager = false,
    frameIndex,
}: {
    item: PortfolioItem;
    eager?: boolean;
    frameIndex?: number;
}) {
    const { format, label, title, date } = item;
    const frames =
        frameIndex === undefined
            ? [item]
            : [item, ...(item.additionalFrames ?? [])];
    const active = frameIndex ?? 0;
    return (
        <div className={`object ${format}`}>
            {format === "record" && <div className="disc" aria-hidden="true" />}
            {format === "pass" && (
                <div className="badge-top">
                    <Image
                        src="/assets/ergosign.svg"
                        width={145}
                        height={18}
                        alt="Ergosign"
                        className="w-[45%] h-auto invert"
                        draggable={false}
                    />{" "}
                    <span>Webinar</span>
                </div>
            )}
            {format === "journal" && (
                <div className="masthead">
                    {label}
                    <span>{date}</span>
                </div>
            )}
            {frames.map((frame, index) => (
                <div
                    key={frame.imageUrl}
                    className="picture"
                    aria-hidden={index !== active}
                    style={{ opacity: index === active ? 1 : 0 }}
                >
                    <Image
                        src={frame.imageUrl}
                        alt={frame.imageAlt}
                        fill
                        draggable={false}
                        sizes="(max-width: 760px) 68vw, 430px"
                        loading={eager ? "eager" : "lazy"}
                        fetchPriority={format === "instant" ? "high" : "auto"}
                        style={
                            frame.landscape
                                ? { objectFit: "contain" }
                                : undefined
                        }
                    />
                </div>
            ))}
            {format === "instant" && <span>{label}</span>}
            {format === "film" && (
                <span>
                    {frames[active].label}
                    {frames.length > 1 && (
                        <b>
                            {active + 1} / {frames.length}
                        </b>
                    )}
                </span>
            )}
            {format === "pass" && (
                <>
                    <strong>Nicolas Klein</strong>
                    <span>{title}</span>
                    <div className="badge-foot">
                        {label}
                        <span>{date}</span>
                    </div>
                </>
            )}
            {format === "journal" && (
                <>
                    <strong>{title}</strong>
                    <div className="byline">{item.byline}</div>
                </>
            )}
        </div>
    );
}
