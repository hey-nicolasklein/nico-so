import * as T from "three";
import type { DeckAction } from "./Player";
import type { studio } from "./models";
type Model = ReturnType<ReturnType<typeof studio>["make"]>;
const clamp = T.MathUtils.clamp;
export function createDeck(
    model: Model,
    command: DeckAction,
    wake: () => void,
) {
    const arm = model.arm!,
        disc = model.disc!,
        lamp = model.lamp!;
    let playing = false,
        progress = 0;
    let gesture: { part: string; angle: number; progress: number } | null =
        null;
    // Intersect the orthographic pointer ray with the platter, in deck coordinates.
    function local(cursor: T.Vector2) {
        const inverse = model.g.matrixWorld.clone().invert();
        const point = new T.Vector3(cursor.x, cursor.y, 0).applyMatrix4(
            inverse,
        );
        const dir = new T.Vector3(0, 0, 1).transformDirection(inverse);
        return point.addScaledVector(dir, (50 - point.z) / dir.z);
    }
    function part(cursor: T.Vector2) {
        const { x, y } = local(cursor);
        if (y > -154 && y < -91 && x > 101 && x < 193)
            return x < 146 ? "previous" : "next";
        if (Math.hypot(x + 169, y + 123) < 27) return "toggle";
        const tip = new T.Vector2(-53, -199).rotateAround(
            new T.Vector2(),
            arm.rotation.z,
        );
        if (
            Math.hypot(x - 148 - tip.x, y - 90 - tip.y) < 30 ||
            (x > 94 && x < 175 && y > -90 && y < 125)
        )
            return "arm";
        if (Math.hypot(x + 42, y - 5) < 134) return "disc";
        return Math.abs(x) < 201 && Math.abs(y) < 155 ? "base" : "outside";
    }
    function start(cursor: T.Vector2) {
        const p = local(cursor);
        gesture = {
            part: part(cursor),
            angle: Math.atan2(p.y - 5, p.x + 42),
            progress,
        };
    }
    function drag(cursor: T.Vector2) {
        if (!gesture) return;
        const p = local(cursor);
        if (gesture.part === "arm") {
            const angle = Math.atan2(p.y - 90, p.x - 148);
            gesture.progress = clamp((-angle - 2.1) / 0.41, 0, 1);
        } else if (gesture.part === "disc") {
            const angle = Math.atan2(p.y - 5, p.x + 42);
            const delta =
                T.MathUtils.euclideanModulo(
                    angle - gesture.angle + Math.PI,
                    2 * Math.PI,
                ) - Math.PI;
            disc.rotation.z += delta;
            gesture.angle = angle;
            gesture.progress = clamp(
                gesture.progress - (delta / (Math.PI * 2)) * 0.25,
                0,
                1,
            );
        }
    }
    function end(moved: boolean) {
        const held = gesture;
        gesture = null;
        if (!held) return;
        const { part } = held;
        if (moved) {
            if (part === "disc" || part === "arm")
                command("seek", held.progress);
        } else if (part === "next" || part === "previous") command(part);
        else if (part === "toggle" || part === "disc" || part === "arm")
            command("toggle");
        return !moved && part === "outside";
    }
    function draw(dt: number, reduced: boolean) {
        const cue = gesture?.part === "arm" || gesture?.part === "disc";
        const spinning = playing && !reduced && !cue;
        if (spinning) disc.rotation.z -= dt * 2.15;
        const target =
            cue || playing || progress > 0
                ? -0.27 - 0.41 * (cue ? gesture!.progress : progress)
                : 0;
        arm.rotation.z = reduced
            ? target
            : T.MathUtils.damp(arm.rotation.z, target, 16, dt);
        lamp.material.emissive.setHex(playing ? 0xff5805 : 0x240600);
        return spinning;
    }
    return {
        start,
        drag,
        end,
        part,
        draw,
        cancel() {
            gesture = null;
        },
        playback(active: boolean, value: number) {
            playing = active;
            progress = clamp(value, 0, 1);
            wake();
        },
    };
}
