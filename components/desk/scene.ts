import { createDeck } from "./deck";
import type { DeckAction } from "./Player";
import { library, reading } from "./books";
import * as T from "three";
import { Bodies, Body, Composite, Engine } from "matter-js";
import { items, photos } from "./items";
import { studio } from "./models";

// Position as a fraction of the usable surface, then rotation in degrees.
type Layout = Record<(typeof items)[number]["id"], [number, number, number]>;
// One shared tabletop scale, in scene units per millimetre. The Fuji's
// 128 mm body is 324 model units wide, excluding its strap.
const millimetres = 1.5;
const tableSize: Partial<Record<(typeof items)[number]["id"], number>> = {
    mac: (355.7 * millimetres) / 424,
    camera: (128 * millimetres) / 324,
    action: (70.5 * millimetres) / 195,
    phone: (71.5 * millimetres) / 124,
    kindle: (114 * millimetres) / 190,
    player: (380 * millimetres) / 397,
    portrait: 0.78,
    badge: 0.83,
    cube: 0.84,
};
const wide: Layout = {
    mac: [0.166, 0.239, -5],
    camera: [0.39, 0.148, 9],
    action: [0.375, 0.362, -12],
    art: [0.56, 0.19, 7],
    player: [0.821, 0.26, -4],
    phone: [0.079, 0.584, 8],
    badge: [0.235, 0.589, 8],
    portrait: [0.465, 0.487, -9],
    cube: [0.615, 0.485, 0],
    book: [0.17, 0.845, -9],
    kindle: [0.35, 0.788, 7],
    photo: [0.527, 0.824, -9],
    album: [0.724, 0.759, 6],
    notes: [0.912, 0.758, -6],
};
const square: Layout = {
    mac: [0.22, 0.171, -5],
    camera: [0.495, 0.102, 8],
    action: [0.5, 0.24, -8],
    player: [0.77, 0.18, -4],
    phone: [0.09, 0.455, 6],
    portrait: [0.28, 0.451, -7],
    badge: [0.476, 0.456, 8],
    art: [0.691, 0.478, 6],
    cube: [0.89, 0.44, 0],
    book: [0.14, 0.73, -9],
    kindle: [0.38, 0.684, 4],
    photo: [0.599, 0.726, -7],
    album: [0.843, 0.748, 9],
    notes: [0.398, 0.895, -6],
};
const tall: Layout = {
    mac: [0.277, 0.121, -5],
    phone: [0.689, 0.095, 6],
    action: [0.896, 0.09, -9],
    camera: [0.179, 0.285, 9],
    player: [0.674, 0.313, -4],
    cube: [0.174, 0.408, 0],
    portrait: [0.145, 0.555, -8],
    badge: [0.467, 0.54, 9],
    art: [0.805, 0.567, -7],
    book: [0.182, 0.736, 6],
    kindle: [0.506, 0.735, -7],
    photo: [0.817, 0.758, 7],
    notes: [0.341, 0.918, -6],
    album: [0.706, 0.928, 6],
};
const clamp = T.MathUtils.clamp;
const rad = T.MathUtils.degToRad;
const damp = T.MathUtils.damp;
export type DeskState = {
    selected: number;
    night: boolean;
    cover: string;
    photo: number;
    print: string;
    day: number;
    depth: boolean;
    clay: boolean;
    book: string;
    page: number;
    reduced: boolean;
};

export function buildScene(
    canvas: HTMLCanvasElement,
    choose: (index: number) => void,
    failed: () => void,
    command: DeckAction,
    chooseBook: (index: number) => void,
    read: (step: number) => void,
) {
    const renderer = new T.WebGLRenderer({
        canvas,
        antialias: true,
        alpha: false,
        powerPreference: "low-power",
    });
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = T.PCFShadowMap;
    const scene = new T.Scene();
    const camera = new T.OrthographicCamera(-1, 1, 1, -1, 1, 4000);
    camera.position.z = 2500;
    const engine = Engine.create({ gravity: { x: 0, y: 0, scale: 0 } });
    let width = 0,
        height = 0,
        layout = wide,
        scale = 1,
        selected = -1,
        night = 0;
    let state: DeskState = {
        selected: -1,
        night: false,
        cover: "/assets/drake.jpg",
        photo: 0,
        print: "day-91",
        day: 91,
        depth: false,
        clay: false,
        book: "/assets/desk/red-rising.webp",
        page: 0,
        reduced: false,
    };
    let frame = 0,
        last = 0,
        remaining = 0,
        disposed = false;
    const art = studio(wake);
    const light = new T.DirectionalLight(0xffeed8, 2.1);
    light.position.set(-510, 700, 1100);
    light.castShadow = true;
    light.shadow.mapSize.set(2048, 2048);
    light.shadow.bias = -0.0002;
    light.shadow.normalBias = 0.5;
    light.shadow.radius = 2.2;
    const fill = new T.HemisphereLight(0xfffaff, 0x966347, 1.67);
    scene.add(light, fill);
    const surface = new T.Mesh(
        new T.PlaneGeometry(),
        new T.MeshStandardMaterial({
            map: art.texture("/assets/desk/walnut.webp"),
            roughness: 1,
        }),
    );
    surface.receiveShadow = true;
    scene.add(surface);
    const shade = new T.Mesh(
        new T.PlaneGeometry(),
        new T.MeshBasicMaterial({
            transparent: true,
            opacity: 0,
            color: 0x100c0a,
            depthWrite: false,
        }),
    );
    shade.position.z = 225;
    scene.add(shade);
    // A broad shaft of light and a soft vignette fall across the whole desk.
    const sunshine = art.canvas("sun", (ctx) => {
        ctx.translate(384, 384);
        ctx.rotate(-0.43);
        const grad = ctx.createLinearGradient(-480, 0, 490, 0);
        for (const [x, a] of [
            [0, 0.22],
            [0.1, 0],
            [0.29, 0],
            [0.32, 0.15],
            [0.34, 0.16],
            [0.37, 0],
            [0.56, 0],
            [0.61, 0.15],
            [0.64, 0],
            [0.8, 0],
            [0.87, 0.26],
            [1, 0.38],
        ]) {
            grad.addColorStop(x, `rgba(33,19,12,${a})`);
        }
        ctx.fillStyle = grad;
        ctx.fillRect(-650, -650, 1300, 1300);
        const edge = ctx.createRadialGradient(0, 0, 165, 0, 0, 534);
        edge.addColorStop(0, "#190e0500");
        edge.addColorStop(1, "#190e0577");
        ctx.fillStyle = edge;
        ctx.fillRect(-650, -650, 1300, 1300);
    });
    const windowLight = new T.Mesh(
        new T.PlaneGeometry(),
        new T.MeshBasicMaterial({
            map: sunshine,
            transparent: true,
            depthWrite: false,
        }),
    );
    windowLight.position.z = 213;
    scene.add(windowLight);
    const objects = items.map((item, index) => {
        const model = art.make(item);
        const size = tableSize[item.id] ?? 1;
        // The same mass that resolves collisions also sets how readily the
        // object follows a hand and how quickly it settles after release.
        const mobility = 1 / Math.sqrt(item.weight);
        const body = Bodies.rectangle(0, 0, item.width, item.height, {
            frictionAir: 0.048 + item.weight * 0.014,
            restitution: 0.19 * mobility,
            friction: 0.5,
            chamfer: { radius: 10 },
        });
        scene.add(model.g);
        return {
            item,
            model,
            body,
            index,
            mobility,
            size,
            zoom: 0,
            angle: 0,
            open: 0,
        };
    });
    const player = objects.find((o) => o.item.id === "player")!;
    const turntable = player.model;
    const deck = createDeck(turntable, command, wake);
    const frameObject = objects.find((o) => o.item.id === "art")!;
    const relief = frameObject.model.relief!.uniforms;
    const volume = objects.find((o) => o.item.id === "book")!;
    const book = volume.model.image!;
    const reader = objects.find((o) => o.item.id === "kindle")!;
    let phoneFront = false,
        lidOpen = false;
    const outgoing = art.make(volume.item);
    outgoing.g.visible = false;
    scene.add(outgoing.g);
    let slide = 1,
        direction = 1;
    const tilt = new T.Vector2();
    const dragStart = new T.Vector2();
    const film = objects.find((o) => o.item.id === "photo")!.model;
    let held: {
        obj: (typeof objects)[number];
        origin: T.Vector2;
        offset: T.Vector2;
        angle: number;
        rotate: boolean;
        moved: boolean;
        id: number;
    } | null = null;
    const cursor = new T.Vector2();
    let hover = -1,
        spinning = false;
    function arrange() {
        held = null;
        Composite.clear(engine.world, false);
        Engine.clear(engine);
        for (const { body, item, size } of objects) {
            const [u, v, a] = layout[item.id];
            const ratio = (scale * size) / (body.plugin.scale ?? 1);
            Body.scale(body, ratio, ratio);
            body.plugin.scale = scale * size;
            Body.setMass(body, item.weight);
            Body.setPosition(body, {
                x: (u - 0.5) * width,
                y: (0.5 - v) * height * 0.79,
            });
            Body.setAngle(body, rad(a));
            Body.setVelocity(body, { x: 0, y: 0 });
            Body.setAngularVelocity(body, 0);
            Composite.add(engine.world, body);
        }
        const wall = { isStatic: true, friction: 0.3 };
        for (const n of [-1, 1]) {
            Composite.add(
                engine.world,
                Bodies.rectangle(
                    n * (width / 2 + 45),
                    0,
                    100,
                    height * 2,
                    wall,
                ),
            );
            Composite.add(
                engine.world,
                Bodies.rectangle(
                    0,
                    n * (height * 0.42 + 50),
                    width * 2,
                    100,
                    wall,
                ),
            );
        }
        wake();
    }
    function resize() {
        const w = canvas.clientWidth,
            h = canvas.clientHeight;
        if (!w || !h) return;
        const aspect = w / h;
        layout = aspect >= 1.32 ? wide : aspect < 0.75 ? tall : square;
        const [minW, minH] =
            layout === wide
                ? [2170, 1300]
                : layout === tall
                  ? [932, 1930]
                  : [1570, 1730];
        width = Math.max(minW, minH * aspect);
        height = width / aspect;
        scale = layout === tall ? 0.86 : 1;
        camera.left = -width / 2;
        camera.right = width / 2;
        camera.top = height / 2;
        camera.bottom = -height / 2;
        camera.updateProjectionMatrix();
        const size = Math.max(width, height) * 0.72;
        Object.assign(light.shadow.camera, {
            left: -size,
            right: size,
            top: size,
            bottom: -size,
            far: 3000,
        });
        light.shadow.camera.updateProjectionMatrix();
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
        renderer.setSize(w, h, false);
        surface.scale.set(width, height, 1);
        shade.scale.copy(surface.scale);
        windowLight.scale.copy(surface.scale);
        const wood = surface.material.map!;
        wood.repeat.set(Math.min(1, aspect), Math.min(1, 1 / aspect));
        wood.offset.set((1 - wood.repeat.x) / 2, (1 - wood.repeat.y) / 2);
        arrange();
    }
    function update(next: DeskState) {
        if (next.cover !== state.cover && turntable.recordLabel) {
            turntable.recordLabel.material.map = art.texture(next.cover);
        }
        if (next.page !== state.page)
            reader.model.image!.material.map = art.texture(
                reading[next.page].ink,
            );
        if (next.book !== state.book) {
            outgoing.image!.material.map = book.material.map;
            direction =
                library.findIndex((b) => b.cover === next.book) >
                library.findIndex((b) => b.cover === state.book)
                    ? 1
                    : -1;
            slide = next.reduced || selected !== volume.index ? 1 : 0;
            book.material.map = art.texture(next.book);
        }
        const inspecting = next.selected === frameObject.index;
        if (
            next.print !== state.print ||
            next.depth !== state.depth ||
            inspecting !== (selected === frameObject.index)
        ) {
            relief.print.value = art.texture(`/assets/desk/${next.print}.webp`);
            relief.day.value = next.day;
            if (inspecting && next.depth) {
                const map = art.texture(`/assets/desk/${next.print}-depth.png`);
                map.colorSpace = T.NoColorSpace;
                relief.depthField.value = map;
            }
            tilt.set(next.depth && !next.reduced ? -0.24 : 0, 0);
        }
        if (next.photo !== state.photo && film.image && film.label) {
            const photo = photos[next.photo];
            film.image.material.map = art.texture(photo.imageUrl);
            film.image.scale.y = photo.landscape ? 102 : 225;
            film.label.visible = next.photo === 0;
        }
        if (selected !== next.selected) {
            selected = next.selected;
            phoneFront = false;
            lidOpen = items[selected]?.id === "mac";
            if (selected === volume.index)
                for (const b of library) art.texture(b.cover);
            deck.cancel();
            slide = 1;
            held = null;
            hover = -1;
            canvas.style.cursor =
                selected < 0
                    ? "default"
                    : items[selected].id === "cube" ||
                        items[selected].id === "art"
                      ? "grab"
                      : "pointer";
            for (const o of objects) o.angle = 0;
        }
        state = next;
        wake();
    }
    function wake() {
        if (disposed) return;
        remaining = 1.4;
        if (!frame) frame = requestAnimationFrame(draw);
    }
    function applyDrag() {
        if (held?.moved) {
            const { obj, offset, rotate, angle, origin } = held;
            if (selected === frameObject.index && state.depth) {
                tilt.set(
                    clamp(
                        dragStart.x + ((cursor.x - origin.x) * 5) / width,
                        -1,
                        1,
                    ),
                    clamp(
                        dragStart.y + ((cursor.y - origin.y) * 5) / height,
                        -1,
                        1,
                    ),
                );
            } else if (selected === player.index) deck.drag(cursor);
            else if (selected >= 0) {
                if (obj.item.id === "cube")
                    obj.angle = angle + ((cursor.x - origin.x) * 6) / width;
            } else if (rotate)
                Body.setAngle(
                    obj.body,
                    angle + (cursor.x - origin.x) * 0.009 * obj.mobility,
                );
            else {
                const p = obj.body.position;
                const dx = cursor.x - offset.x - p.x,
                    dy = cursor.y - offset.y - p.y;
                const follow = 0.43 * obj.mobility;
                const speed = 14 + 14 * obj.mobility;
                Body.setVelocity(obj.body, {
                    x: clamp(dx * follow, -speed, speed),
                    y: clamp(dy * follow, -speed, speed),
                });
                Body.setAngularVelocity(
                    obj.body,
                    clamp(
                        (offset.x * dy - offset.y * dx) *
                            0.000002 *
                            obj.mobility,
                        -0.04,
                        0.04,
                    ),
                );
            }
        }
    }
    function draw(now: number) {
        frame = 0;
        const dt = Math.min(0.034, (now - last) / 1000);
        last = now;
        remaining -= dt;
        const ease = state.reduced ? 1 : 1 - Math.exp(-11 * dt);
        applyDrag();
        if (selected < 0) {
            const steps = Math.ceil(dt * 60);
            for (let i = 0; i < steps; i++)
                Engine.update(engine, (dt * 1000) / steps);
        }
        night += ((state.night ? 1 : 0) - night) * ease;
        light.intensity = 2.06 - night * 0.48;
        light.color.setRGB(1, 0.9 - night * 0.43, 0.77 - night * 0.6);
        fill.intensity = 1.7 - night * 0.91;
        fill.color.setRGB(0.99 - night * 0.65, 0.98 - night * 0.55, 1);
        windowLight.material.opacity = 1 - night * 0.8;
        shade.material.opacity +=
            ((selected >= 0 ? 0.79 : 0) - shade.material.opacity) * ease;
        const narrow =
            (canvas.clientWidth <= 760 && canvas.clientHeight > 550) ||
            canvas.clientWidth <= canvas.clientHeight;
        const raised = selected === frameObject.index && state.depth;
        relief.clay.value +=
            ((raised && state.clay ? 1 : 0) - relief.clay.value) * ease;
        relief.lift.value += ((raised ? 1 : 0) - relief.lift.value) * ease;
        relief.tilt.value.lerp(tilt, ease);
        for (const o of objects) {
            const { body, item, model, index } = o;
            const active = selected === index;
            const cube = item.id === "cube";
            o.zoom += ((active ? 1 : 0) - o.zoom) * ease;
            const t = o.zoom;
            const opening =
                active &&
                (model.lid ? lidOpen : item.id === "phone" && phoneFront);
            o.open += ((opening ? 1 : 0) - o.open) * ease;
            const hinge = model.lid ? o.open : 0;
            if (model.lid && model.open) {
                model.lid.rotation.x = -1.945 * hinge;
                model.open.value = hinge;
            }
            const focusScale = Math.min(
                (width * (narrow ? 0.68 : 0.39)) /
                    (item.width * (1 + 0.2 * hinge)),
                (height * (narrow ? 0.36 : 0.61)) /
                    (item.height * (1 + 0.42 * hinge)),
            );
            const s = T.MathUtils.lerp(scale * o.size, focusScale, t);
            const over = hover === index && selected < 0;
            const g = model.g;
            g.scale.setScalar(s);
            g.position.set(
                T.MathUtils.lerp(
                    body.position.x,
                    narrow ? 0 : -width * 0.205,
                    t,
                ),
                T.MathUtils.lerp(
                    body.position.y,
                    (narrow ? height * 0.208 : 0) -
                        hinge * item.height * s * 0.535,
                    t,
                ),
                1 + t * 460 + hinge * s * 122,
            );
            g.rotation.z = body.angle * (1 - t);
            g.rotation.x = damp(
                g.rotation.x,
                active ? (cube ? 0 : -0.13) : over ? -0.04 : 0,
                12,
                state.reduced ? 1 : dt,
            );
            g.rotation.y = damp(
                g.rotation.y,
                active
                    ? cube
                        ? o.angle
                        : item.id === "phone"
                          ? Math.PI * o.open - 0.08
                          : model.lid
                            ? -0.035
                            : -0.14
                    : 0,
                12,
                state.reduced ? 1 : dt,
            );
            if (model.lid) {
                g.rotation.x = -1.175 * hinge;
                g.rotation.y = 0;
            }
            if (item.id === "phone") g.position.z += o.open * 28;
            if (raised && o === frameObject) {
                g.rotation.x = -0.09 - relief.tilt.value.y * 0.29;
                g.rotation.y = relief.tilt.value.x * 0.39;
            }
        }
        // A new volume slides over the old one, then settles onto the desk.
        outgoing.g.visible = slide < 1;
        if (slide < 1) {
            slide = Math.min(1, slide + dt / 0.42);
            const t = T.MathUtils.smootherstep(slide, 0, 1);
            const incoming = volume.model.g,
                old = outgoing.g;
            old.position.copy(incoming.position);
            old.rotation.copy(incoming.rotation);
            old.scale.copy(incoming.scale).multiplyScalar(1 - 0.12 * t);
            old.position.z -= 95;
            old.position.x -= direction * width * 0.055 * Math.sin(t * Math.PI);
            incoming.position.x += direction * (1 - t) * width * 0.12;
            incoming.position.z += 60 * (1 - t);
            incoming.scale.multiplyScalar(1 + 0.045 * (1 - t));
        }
        spinning = deck.draw(dt, state.reduced);
        renderer.render(scene, camera);
        if (remaining > 0 || held || spinning)
            frame = requestAnimationFrame(draw);
    }
    function hit(e: PointerEvent | WheelEvent) {
        const rect = canvas.getBoundingClientRect();
        cursor.set(
            ((e.clientX - rect.left) / rect.width - 0.5) * width,
            (0.5 - (e.clientY - rect.top) / rect.height) * height,
        );
        const touchRadius =
            "pointerType" in e && e.pointerType === "touch"
                ? (22 * width) / rect.width
                : 0;
        return objects.find(({ body, item, size }) => {
            const point = cursor
                .clone()
                .sub(new T.Vector2(body.position.x, body.position.y))
                .rotateAround(new T.Vector2(), -body.angle);
            return (
                Math.abs(point.x) <
                    Math.max(touchRadius, (item.width * scale * size) / 2) &&
                Math.abs(point.y) <
                    Math.max(touchRadius, (item.height * scale * size) / 2)
            );
        });
    }
    canvas.onpointerdown = (e) => {
        if (!e.isPrimary || e.button !== 0) return;
        const target = hit(e);
        const obj = objects[selected] ?? target;
        if (!obj) return;
        if (selected === player.index) deck.start(cursor);
        dragStart.copy(tilt);
        held = {
            obj,
            origin: cursor.clone(),
            offset: cursor
                .clone()
                .sub(new T.Vector2(obj.body.position.x, obj.body.position.y)),
            angle: selected >= 0 ? obj.angle : obj.body.angle,
            rotate: e.shiftKey,
            moved: false,
            id: e.pointerId,
        };
        canvas.setPointerCapture(e.pointerId);
        canvas.style.cursor = "grabbing";
        wake();
    };
    canvas.onpointermove = (e) => {
        if (!e.isPrimary) return;
        const target = hit(e);
        if (held)
            held.moved ||=
                cursor.distanceTo(held.origin) >
                (5 * width) / canvas.clientWidth;
        else if (selected === player.index) {
            const part = deck.part(cursor);
            canvas.style.cursor =
                part === "arm" || part === "disc"
                    ? "grab"
                    : part === "base"
                      ? "default"
                      : "pointer";
            return;
        } else if (
            selected === frameObject.index &&
            state.depth &&
            e.pointerType === "mouse" &&
            !state.reduced
        ) {
            tilt.set(
                clamp((cursor.x / width + 0.205) * 4, -1, 1),
                clamp((cursor.y / height) * 3, -1, 1),
            );
        } else if (selected < 0 && hover !== (target?.index ?? -1)) {
            hover = target?.index ?? -1;
            canvas.style.cursor = target ? "grab" : "default";
        } else return;
        wake();
    };
    canvas.onpointerleave = () => {
        hover = -1;
        wake();
    };
    canvas.onpointerup = (e) => {
        if (held?.id !== e.pointerId) return;
        hit(e);
        applyDrag();
        const { obj, moved, origin: heldOrigin } = held;
        held = null;
        if (selected === player.index) {
            if (deck.end(moved)) choose(-1);
        } else if (
            moved &&
            selected === volume.index &&
            Math.abs(cursor.x - heldOrigin.x) > width * 0.05
        ) {
            const current = library.findIndex((b) => b.cover === state.book);
            chooseBook(
                (current +
                    (cursor.x < heldOrigin.x ? 1 : -1) +
                    library.length) %
                    library.length,
            );
        } else if (selected === reader.index) {
            const g = obj.model.g;
            const x = (cursor.x - g.position.x) / g.scale.x,
                y = (cursor.y - g.position.y) / g.scale.y;
            if (moved) read(cursor.x < heldOrigin.x ? 1 : -1);
            else if (Math.abs(x) > 110 || Math.abs(y) > 146) choose(-1);
            else if (y < -98 && x < -32) choose(-1);
            else if (y < -98 && x > 31) read(-state.page);
            else if (y < -98 && Math.abs(x) < 16) {
                chooseBook(library.length - reading.length + state.page);
                choose(volume.index);
            } else if (Math.abs(x) > 78) read(y > 18 ? -1 : 1);
            else read(x > 0 ? 1 : -1);
        } else if (
            !moved &&
            selected >= 0 &&
            (obj.item.id === "mac" || obj.item.id === "phone")
        ) {
            const g = obj.model.g;
            const inside =
                Math.abs(cursor.x - g.position.x) <
                    obj.item.width * g.scale.x * 0.53 &&
                cursor.y > g.position.y - obj.item.height * g.scale.x * 0.55 &&
                cursor.y <
                    g.position.y +
                        obj.item.height *
                            g.scale.x *
                            (obj.model.lid ? 1.5 : 0.55);
            if (!inside) choose(-1);
            else if (obj.model.lid) lidOpen = !lidOpen;
            else phoneFront = !phoneFront;
        } else if (!moved) choose(selected < 0 ? obj.index : -1);
        canvas.style.cursor = "grab";
        wake();
    };
    canvas.onlostpointercapture = canvas.onpointercancel = () => {
        deck.cancel();
        held = null;
        wake();
    };
    canvas.onwheel = (e) => {
        const target = objects[selected] ?? hit(e);
        if (!target || e.ctrlKey) return;
        e.preventDefault();
        const delta = clamp(e.deltaY * 0.004, -0.18, 0.18);
        if (selected === frameObject.index && state.depth)
            tilt.x = clamp(tilt.x - delta, -1, 1);
        else if (selected >= 0) {
            if (target.item.id === "cube") target.angle -= delta;
        } else
            Body.setAngularVelocity(
                target.body,
                -delta * 0.3 * target.mobility,
            );
        wake();
    };
    canvas.addEventListener("webglcontextlost", failed);
    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    resize();
    return {
        arrange,
        update,
        playback: deck.playback,
        toggleDevice() {
            if (items[selected]?.id === "phone") phoneFront = !phoneFront;
            else lidOpen = !lidOpen;
            wake();
        },
        rotate(amount: number) {
            if (selected >= 0) {
                objects[selected].angle =
                    amount === 0 ? 0 : objects[selected].angle + amount;
                wake();
            }
        },
        dispose() {
            disposed = true;
            cancelAnimationFrame(frame);
            observer.disconnect();
            canvas.onpointerdown =
                canvas.onpointermove =
                canvas.onpointerleave =
                canvas.onpointerup =
                canvas.onpointercancel =
                canvas.onlostpointercapture =
                canvas.onwheel =
                    null;
            canvas.removeEventListener("webglcontextlost", failed);
            for (const m of [surface, shade, windowLight]) {
                m.geometry.dispose();
                m.material.dispose();
            }
            light.shadow.dispose();
            art.dispose();
            renderer.dispose();
            Engine.clear(engine);
        },
    };
}
