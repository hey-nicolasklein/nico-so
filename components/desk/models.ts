import { reliefMaterial } from "./relief";
import cube from "./cube.json";
import * as T from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { portrait, photos, type DeskItem } from "./items";

type Paint = string | T.Texture;
const ink = "#181817",
    paper = "#fff8e9",
    silver = "#c6c5ba",
    orange = "#ff5c22";
const tau = Math.PI * 2;

// Coordinates are in the plane of the desk. Positive Z faces the viewer.
export function studio(invalidate: () => void) {
    const loader = new T.TextureLoader();
    const textures = new Map<string, T.Texture>();
    const geometries = new Map<string, T.BufferGeometry>();
    let disposed = false;
    function texture(url: string) {
        if (!textures.has(url)) {
            const image = loader.load(url, () => {
                if (!disposed) invalidate();
            });
            image.colorSpace = T.SRGBColorSpace;
            image.anisotropy = 4;
            textures.set(url, image);
        }
        return textures.get(url)!;
    }
    function canvas(
        key: string,
        draw: (ctx: CanvasRenderingContext2D) => void,
    ) {
        if (!textures.has(key)) {
            const el = document.createElement("canvas");
            el.width = el.height = 768;
            draw(el.getContext("2d")!);
            const map = new T.CanvasTexture(el);
            map.colorSpace = T.SRGBColorSpace;
            map.anisotropy = 4;
            textures.set(key, map);
        }
        return textures.get(key)!;
    }
    function geometry(key: string, create: () => T.BufferGeometry) {
        if (!geometries.has(key)) geometries.set(key, create());
        return geometries.get(key)!;
    }
    const materials = new Set<T.Material>();
    function mesh(
        parent: T.Object3D,
        shape: T.BufferGeometry,
        x: number,
        y: number,
        z: number,
        paint: Paint,
        metal = 0,
    ) {
        const material = new T.MeshStandardMaterial({
            ...(typeof paint === "string"
                ? { color: paint }
                : { map: paint, alphaTest: 0.35 }),
            roughness: metal ? 0.32 : 0.74,
            metalness: metal,
        });
        materials.add(material);
        const object = new T.Mesh(shape, material);
        object.position.set(x, y, z);
        object.castShadow = object.receiveShadow = true;
        parent.add(object);
        return object;
    }
    function box(
        g: T.Object3D,
        x: number,
        y: number,
        z: number,
        w: number,
        h: number,
        d: number,
        c: Paint,
        r = 0,
        metal = 0,
    ) {
        const shape = geometry([w, h, d, r].join(), () =>
            r
                ? new RoundedBoxGeometry(w, h, d, 2, r)
                : new T.BoxGeometry(w, h, d),
        );
        return mesh(g, shape, x, y, z, c, metal);
    }
    function face(
        g: T.Object3D,
        x: number,
        y: number,
        z: number,
        w: number,
        h: number,
        c: Paint,
    ) {
        const m = mesh(
            g,
            geometry("plane", () => new T.PlaneGeometry()),
            x,
            y,
            z,
            c,
        );
        m.scale.set(w, h, 1);
        m.castShadow = false;
        return m;
    }
    function dial(
        g: T.Object3D,
        x: number,
        y: number,
        z: number,
        r: number,
        h: number,
        c: Paint,
        metal = 0,
    ) {
        const shape = geometry("dial", () =>
            new T.CylinderGeometry(1, 1, 1, 80).rotateX(Math.PI / 2),
        );
        const m = mesh(g, shape, x, y, z, c, metal);
        m.scale.set(r, r, h);
        return m;
    }
    function circle(
        g: T.Object3D,
        x: number,
        y: number,
        z: number,
        r: number,
        c: Paint,
    ) {
        const m = mesh(
            g,
            geometry("circle", () => new T.CircleGeometry(1, 96)),
            x,
            y,
            z,
            c,
        );
        m.scale.set(r, r, 1);
        m.castShadow = false;
        return m;
    }
    function type(
        g: T.Object3D,
        x: number,
        y: number,
        z: number,
        w: number,
        h: number,
        text: string,
        color = ink,
        font = "bold 100px Arial",
    ) {
        const map = canvas(text + color + font, (ctx) => {
            ctx.font = font;
            ctx.textAlign = "center";
            ctx.textBaseline = "middle";
            ctx.fillStyle = color;
            ctx.translate(384, 384);
            ctx.scale(735 / ctx.measureText(text).width, 6.6);
            ctx.fillText(text, 0, 0);
        });
        return face(g, x, y, z, w, h, map);
    }
    function wire(
        g: T.Object3D,
        points: number[][],
        radius: number,
        color: string,
    ) {
        const path = new T.CatmullRomCurve3(
            points.map(([x, y, z]) => new T.Vector3(x, y, z)),
        );
        const shape = new T.TubeGeometry(path, 48, radius, 10, false);
        geometries.set(shape.uuid, shape);
        return mesh(g, shape, 0, 0, 0, color, 0.35);
    }
    function vinyl(
        g: T.Object3D,
        x: number,
        y: number,
        z: number,
        r: number,
        label: Paint,
    ) {
        const disc = new T.Group();
        g.add(disc);
        disc.position.set(x, y, z);
        dial(disc, 0, 0, 0, r, 4, "#121214");
        circle(disc, 0, 0, 2.2, r, texture("/assets/vinyl.png"));
        const recordLabel = circle(disc, 0, 0, 2.6, r * 0.35, label);
        dial(disc, 0, 0, 4, r * 0.026, 6, silver, 0.4);
        return { disc, recordLabel };
    }
    function player(g: T.Group) {
        box(g, 0, 0, 13, 397, 304, 26, "#473328", 12);
        box(g, 0, 0, 26, 395, 302, 12, "#e3dfce", 9);
        dial(g, -42, 5, 36, 136, 9, ink);
        dial(g, -42, 5, 41, 134, 4, silver, 0.4);
        const record = vinyl(g, -42, 5, 46, 129, texture("/assets/drake.jpg"));
        dial(g, 148, 90, 42, 30, 20, ink);
        dial(g, 148, 90, 55, 22, 10, silver, 0.38);
        const arm = new T.Group();
        arm.position.set(148, 90, 63);
        g.add(arm);
        wire(
            arm,
            [
                [0, 18, 0],
                [0, -105, 0],
                [-5, -140, 0],
                [-40, -184, -2],
            ],
            4,
            silver,
        );
        box(arm, 0, 25, 1, 26, 34, 19, ink, 4);
        box(arm, -44, -188, 0, 16, 36, 15, ink, 3).rotation.z = -0.66;
        box(arm, -53, -199, 2, 13, 13, 15, orange, 2).rotation.z = -0.66;
        for (const x of [126, 166]) {
            dial(g, x, -119, 38, 13, 12, ink);
            dial(g, x, -119, 46, 11, 5, silver, 0.4);
            type(g, x, -119, 49, 13, 10, x === 126 ? "|◀" : "▶|", ink);
        }
        type(g, 139, -63, 33, 66, 13, "nico.so");
        type(g, 139, -77, 33, 54, 7, "STEREO  /  33");
        dial(g, -169, -123, 35, 12, 5, ink);
        const lamp = circle(g, -169, -123, 38, 9, orange);
        return { ...record, arm, lamp };
    }
    function lensTexture() {
        return canvas("lens", (ctx) => {
            const glass = ctx.createRadialGradient(385, 386, 35, 384, 384, 386);
            [
                "#080e10",
                "#184238",
                "#0c201e",
                "#122634",
                "#312838",
                "#0c1317",
            ].forEach((c, i) => glass.addColorStop(i / 5, c));
            ctx.fillStyle = glass;
            ctx.fillRect(0, 0, 768, 768);
            for (const [x, y, r] of [
                [278, 230, 106],
                [496, 499, 47],
                [260, 192, 32],
            ]) {
                const glint = ctx.createRadialGradient(x, y, 0, x, y, r);
                glint.addColorStop(0, "#efffffda");
                glint.addColorStop(1, "#7af7ea00");
                ctx.fillStyle = glint;
                ctx.fillRect(x - r, y - r, 2 * r, 2 * r);
            }
        });
    }
    function camera(g: T.Group) {
        const metal = "#d8dbe0",
            black = "#171819";
        const leather = canvas("pebbled leather", (ctx) => {
            const pixels = ctx.createImageData(768, 768);
            let seed = 42;
            for (let i = 0; i < pixels.data.length; i += 4) {
                seed = (seed * 16807) % 2147483647;
                const tone = 13 + (seed / 2147483647) * 42;
                pixels.data.set([tone, tone + 1, tone + 2, 255], i);
            }
            ctx.putImageData(pixels, 0, 0);
        });
        box(g, 0, 0, 36, 324, 188, 71, black, 10);
        box(g, 0, -23, 38, 324, 132, 74, leather, 7);
        box(g, -129, -22, 72, 61, 125, 17, leather, 8);
        box(g, 0, 68, 39, 324, 55, 78, metal, 5, 0.18);
        box(g, 0, -89, 38, 324, 8, 74, metal, 3, 0.25);
        for (const [x, w, h] of [
            [-140, 34, 10],
            [-108, 23, 14],
            [-62, 46, 13],
        ]) {
            box(g, x, 96, 44, w, h, 34, metal, 3, 0.33);
            for (let i = 3; i < w - 2; i += 3)
                box(g, x - w / 2 + i, 96, 61, 0.9, h - 3, 1, "#74767a");
        }
        for (const side of [-1, 1]) {
            dial(g, side * 165, 49, 46, 8, 9, metal, 0.36);
            dial(g, side * 165, 49, 52, 4, 3, ink);
        }
        box(g, -107, 60, 79, 35, 10, 5, ink, 2);
        box(g, -107, 60, 82, 28, 8, 3, silver, 1, 0.4);
        dial(g, -58, 57, 79, 14, 5, ink);
        dial(g, -58, 57, 84, 12, 7, metal, 0.34);
        dial(g, -58, 57, 89, 8, 4, "#96989b", 0.45);
        box(g, -58, 74, 84, 7, 12, 7, metal, 2);
        box(g, -58, 76, 88, 3, 6, 2, "#bd2114");
        dial(g, -24, 77, 79, 6, 4, black);
        circle(g, -24, 77, 82, 3.8, "#ffdf78");
        box(g, 13, 77, 79, 41, 12, 4, "#616468", 2);
        box(g, 13, 77, 82, 37, 9, 3, "#fbfbf6", 1);
        for (let x = -3; x <= 29; x += 3)
            box(g, x, 77, 84, 0.6, 7, 1, "#c0c3c6");
        dial(g, 60, 76, 78, 2.7, 3, "#5d6164");
        box(g, 107, 68, 78, 58, 40, 6, "#393b3e", 3);
        box(g, 107, 68, 82, 53, 35, 4, black, 2);
        box(g, 107, 68, 85, 39, 28, 3, "#152529", 3);
        circle(g, 107, 68, 87, 10, "#596960");
        circle(g, 104, 71, 87.3, 6, "#92a7a4");
        const barrel = new T.Group();
        g.add(barrel);
        barrel.position.set(28, -16, 0);
        for (const side of [-1, 1])
            box(barrel, side * 75, 0, 91, 9, 38, 21, metal, 4, 0.28);
        for (const [r, z, c] of [
            [76, 77, metal],
            [73, 84, "#69696a"],
            [71, 90, metal],
            [68, 96, "#828387"],
            [66, 101, metal],
            [62, 106, black],
            [45, 109, "#343637"],
            [42, 111, "#0a0c0f"],
            [37, 113, "#29292b"],
            [34, 115, black],
        ] as const)
            dial(barrel, 0, 0, z, r, 7, c, 0.18);
        const lens = lensTexture();
        circle(barrel, 0, 0, 119, 31, lens);
        const ring = canvas("ring", (ctx) => {
            ctx.translate(384, 384);
            ctx.fillStyle = "#ece7d9";
            ctx.font = "bold 32px Arial";
            ctx.textAlign = "center";
            for (const [text, side] of [
                ["FUJINON ASPHERICAL LENS", 1],
                ["SUPER EBC  f=23mm  1:2", -1],
            ] as const) {
                ctx.save();
                ctx.rotate(-side * (text.length - 1) * 0.056);
                for (const char of text) {
                    ctx.fillText(char, 0, side === 1 ? -316 : 341);
                    ctx.rotate(side * 0.112);
                }
                ctx.restore();
            }
        });
        circle(barrel, 0, 0, 119, 62, ring);
    }
    function strap(g: T.Group) {
        // The cord passes through the right lug into a red-rimmed quick release.
        wire(
            g,
            [
                [166, 48, 54],
                [174, 54, 49],
                [196, 53, 28],
                [207, 42, 19],
                [198, 43, 23],
                [166, 48, 54],
            ],
            1.65,
            "#181818",
        );
        const clip = new T.Group();
        g.add(clip);
        clip.position.set(207, 40, 17);
        clip.rotation.z = 0.21;
        box(clip, 0, -13, 0, 20, 43, 7, "#232325", 3);
        dial(clip, 0, 0, 4, 10, 3, "#f33829");
        dial(clip, 0, 0, 6, 8.2, 3, "#1d1c1e");
        type(clip, 0, 0, 8, 10, 6, "pd", "#94918a");
        box(clip, 0, -31, 1, 29, 25, 7, "#19191a", 3);
        for (let i = -9; i <= 9; i += 2)
            box(clip, i, -29, 5, 1.3, 4, 1, "#e32c22").rotation.z =
                i % 4 === 1 ? 0.4 : -0.4;
        const path = new T.CatmullRomCurve3(
            [
                [213, 6, 15],
                [220, -59, 13],
                [219, -95, 10],
                [196, -122, 10],
                [130, -127, 10],
                [65, -114, 7],
                [57, -92, 6],
                [102, -83, 5],
                [176, -82, 6],
                [201, -67, 6],
                [213, 5, 6],
            ].map((p) => new T.Vector3(...p)),
        );
        const ribbon = geometry("strap", () => {
            const positions: number[] = [],
                indices: number[] = [],
                uv: number[] = [];
            for (let i = 0; i <= 120; i++) {
                const p = path.getPoint(i / 120),
                    d = path.getTangent(i / 120);
                for (const sign of [-1, 1]) {
                    positions.push(
                        p.x + sign * d.y * 10,
                        p.y - sign * d.x * 10,
                        p.z,
                    );
                    uv.push((sign + 1) / 2, i / 120);
                }
                const j = i * 2;
                if (i) indices.push(j - 2, j - 1, j, j, j - 1, j + 1);
            }
            const geo = new T.BufferGeometry();
            geo.setAttribute(
                "position",
                new T.Float32BufferAttribute(positions, 3),
            );
            geo.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
            geo.setIndex(indices);
            geo.computeVertexNormals();
            return geo;
        });
        const webbing = canvas("strap weave", (ctx) => {
            ctx.fillStyle = "#242426";
            ctx.fillRect(0, 0, 768, 768);
            ctx.fillStyle = "#404043";
            for (let i = 0; i < 768; i += 6) ctx.fillRect(0, i, 768, 2);
            ctx.fillStyle = "#111113";
            for (const x of [36, 700]) ctx.fillRect(x, 0, 24, 768);
        });
        mesh(g, ribbon, 0, 0, 0, webbing).material.side = T.DoubleSide;
        box(g, 169, -125, 14, 16, 24, 6, "#393839", 2, 0.3);
    }
    function apple(g: T.Group, x: number, y: number, z: number, size: number) {
        const logo = canvas("apple", (ctx) => {
            ctx.fillStyle = "#111114";
            ctx.fill(
                new Path2D(
                    "M394 192 C300 185 265 122 149 190 C-7 282 92 565 193 687 C260 774 323 692 388 692 C475 692 521 777 594 684 Q662 604 682 528 C537 468 520 306 644 229 C538 100 449 188 394 192 M389 154 Q383 27 540 4 Q518 151 389 154",
                ),
            );
        });
        face(g, x, y, z, size, size, logo);
    }
    function mac(g: T.Group) {
        // Perspective-corrected textures from Nicolas's front-view photo.
        // Taper the base towards the hinge in the otherwise orthographic view.
        const open = { value: 0 };
        const chassis = box(g, 0, 0, 9, 424, 292, 17, "#404045", 7, 0.25);
        const deck = mesh(
            g,
            geometry("mac deck", () => new T.PlaneGeometry(414, 282, 1, 48)),
            0,
            0,
            17.7,
            texture("/assets/desk/mac-base.webp"),
        );
        deck.castShadow = false;
        for (const part of [chassis, deck]) {
            part.material.onBeforeCompile = (shader) => {
                shader.uniforms.openLid = open;
                shader.vertexShader =
                    "uniform float openLid;\n" +
                    shader.vertexShader.replace(
                        "#include <begin_vertex>",
                        `
                    #include <begin_vertex>
                    transformed.x*=1.+openLid*.245*(.5-position.y/292.);
                `,
                    );
            };
        }
        box(g, 0, -145, 12, 80, 4, 9, "#222226", 2, 0.26);
        box(g, 0, 139, 17, 370, 11, 9, "#101012", 4);
        const lid = new T.Group();
        g.add(lid);
        lid.position.set(0, 143, 24);
        box(lid, 0, -144, 0, 424, 291, 7, "#404145", 3.5, 0.32);
        apple(lid, 0, -144, 3.7, 61);
        box(lid, 0, -145, -3.3, 420, 286, 2, "#070709", 1);
        const display = face(
            lid,
            0,
            -152,
            -4.5,
            410,
            264,
            texture("/assets/desk/mac-screen.webp"),
        );
        display.rotation.x = Math.PI;
        display.material.emissiveMap = display.material.map;
        display.material.emissive.setRGB(0.2, 0.2, 0.2);
        return { lid, open };
    }
    function phone(g: T.Group) {
        // Extruding the silhouette keeps the corner radius independent of the thin frame.
        function outline(w: number, h: number, r: number) {
            const shape = new T.Shape();
            const x = w / 2 - r,
                y = h / 2 - r;
            shape.absarc(x, y, r, 0, Math.PI / 2, false);
            shape.absarc(-x, y, r, Math.PI / 2, Math.PI, false);
            shape.absarc(-x, -y, r, Math.PI, 1.5 * Math.PI, false);
            shape.absarc(x, -y, r, 1.5 * Math.PI, tau, false);
            shape.closePath();
            return shape;
        }
        function shell(
            x: number,
            y: number,
            z: number,
            w: number,
            h: number,
            r: number,
            d: number,
            c: string,
            metal: number,
        ) {
            const geo = geometry(
                "shell" + [w, h, r, d].join(),
                () =>
                    new T.ExtrudeGeometry(outline(w, h, r), {
                        depth: d,
                        bevelSegments: 4,
                        bevelThickness: 0.76,
                        bevelSize: 0.76,
                        curveSegments: 12,
                    }),
            );
            return mesh(g, geo, x, y, z, c, metal);
        }
        shell(0, 0, 1, 122.5, 253.5, 21, 11.8, "#919298", 0.52);
        shell(0, 0, 12, 120, 251, 20, 1.3, "#53565c", 0.13);
        apple(g, 0, 1, 14.4, 28);
        shell(-33, 79, 14, 43, 82, 21.5, 3.8, "#34353c", 0.22);
        for (const y of [59.8, 98.2]) {
            for (const [z, r, d, c] of [
                [19, 19, 3, "#6e717b"],
                [21, 18.1, 3, "#191b20"],
                [23, 17, 2, "#50535c"],
                [24, 16.3, 1.5, "#08090e"],
                [25, 10, 1.1, "#12141c"],
            ] as const)
                dial(g, -33, y, z, r, d, c, 0.28);
            circle(g, -33, y, 25.8, 7.3, lensTexture());
            circle(g, -35, y + 2, 26, 2, "#485479");
            circle(g, -31, y - 2, 26, 1, "#6c6398");
        }
        dial(g, 1, 79, 14.3, 7.1, 1, "#a8a9ab", 0.35);
        circle(g, 1, 79, 15, 6.1, "#faf6e9");
        circle(g, 1, 79, 15.2, 3.4, "#ffe4b9");
        for (const [x, y, h] of [
            [62, 71, 13],
            [62, 43, 22],
            [62, 14, 22],
            [-62, 30, 31],
            [-62, -67, 32],
        ])
            box(g, x, y, 7, 2.4, h, 5, "#8d8e94", 1, 0.45);
        shell(0, 0, 0.2, 121, 252, 20.5, 0.4, "#101114", 0.05);
        const glass = geometry("screen", () => {
            const geo = new T.ShapeGeometry(outline(115, 246, 18), 16);
            const uv = geo.getAttribute("uv");
            for (let i = 0; i < uv.count; i++)
                uv.setXY(i, uv.getX(i) / 115 + 0.5, uv.getY(i) / 246 + 0.5);
            return geo;
        });
        mesh(
            g,
            glass,
            0,
            0,
            -0.8,
            texture("/assets/desk/lock.webp"),
        ).rotation.y = Math.PI;
        shell(0, 109, -1.7, 34, 8.5, 4.25, 0.25, "#08080a", 0);
        circle(g, 11, 109, -2.6, 2.65, "#202331").rotation.y = Math.PI;
    }
    function actionCamera(g: T.Group) {
        box(g, 0, 0, 24, 195, 135, 48, "#343537", 11);
        box(g, 0, 0, 45, 190, 130, 13, "#27292b", 6);
        box(g, -49, 12, 52, 77, 78, 5, ink, 2);
        face(g, -49, 12, 55, 69, 69, texture("/assets/desk/spot.webp"));
        type(
            g,
            -68,
            -45,
            52,
            34,
            15,
            "dji",
            "#ededed",
            "italic bold 100px Arial",
        );
        type(g, -23, -45, 52, 40, 9, "ACTION", paper);
        type(g, 4, -45, 52, 9, 11, "4", "#ed3b24");
        box(g, -55, 67, 26, 38, 10, 23, ink, 4);
        box(g, -55, 71, 26, 22, 3, 14, "#d02e1f", 1);
        for (const [radius, z, color] of [
            [48, 54, "#131416"],
            [46, 60, "#48484a"],
            [44, 65, "#161719"],
            [36, 69, "#29292b"],
            [33, 72, "#08090a"],
        ] as const)
            dial(g, 43, 12, z, radius, 6, color, 0.21);
        circle(g, 43, 12, 76, 28, lensTexture());
        for (let i = 0; i < 6; i++) dial(g, 51 + i * 5, -47, 52, 1.5, 1, ink);
        circle(g, -82, 58, 52, 2.4, "#ff4a30");
    }
    function kindle(g: T.Group) {
        const graphite = "#5d6063";
        box(g, 0, 0, 8, 190, 275, 16, "#292b2e", 8);
        box(g, 0, 0, 11, 187, 272, 13, graphite, 6.5);
        box(g, 0, 8, 17, 155, 210, 4, "#202225", 2);
        const image = face(
            g,
            0,
            8,
            19.2,
            150,
            203,
            texture("/assets/desk/money-ink.webp"),
        );
        type(g, 0, 124, 18, 24, 10, "kindle", "#151619", "100px Arial");
        for (const side of [-1, 1]) {
            for (const [y, h] of [
                [36, 38],
                [-19, 68],
            ])
                box(g, side * 94, y, 11, 3.4, h, 8, "#3e4043", 1.6);
        }
        // Back, keyboard, menu and home surround the five-way controller.
        const icons = [
            "M296 211 L106 384 L296 557 M110 384 H490 Q634 384 634 537",
            "M65 180 H703 V588 H65 Z M180 302 H200 M307 302 H327 M440 302 H460 M570 302 H590 M180 410 H200 M307 410 H327 M440 410 H460 M570 410 H590 M260 501 H510",
            "M159 213 H609 M159 384 H609 M159 555 H609",
            "M80 370 L384 99 L688 370 M158 313 V648 H610 V313",
        ];
        [-37, -23, 23, 37].forEach((x, i) => {
            dial(g, x, -116, 18, 6.2, 2, "#303133");
            dial(g, x, -116, 19.4, 5.4, 1.5, "#535559");
            const mark = canvas("key" + i, (ctx) => {
                ctx.strokeStyle = "#17181a";
                ctx.lineWidth = 62;
                ctx.lineCap = ctx.lineJoin = "round";
                ctx.stroke(new Path2D(icons[i]));
            });
            face(g, x, -116, 20.4, 8.5, 8.5, mark);
        });
        box(g, 0, -116, 18, 24, 24, 5, "#292a2c", 2.5);
        box(g, 0, -116, 19, 21.5, 21.5, 5, "#87878a", 2.5, 0.22);
        box(g, 0, -116, 21, 17, 17, 3, "#1d1e20", 1.5);
        box(g, 0, -116, 22, 14.5, 14.5, 2, "#47494c", 1);
        circle(g, 0, -116, 23.2, 0.9, "#27282a");
        return image;
    }
    function make(item: DeskItem): {
        g: T.Group;
        relief?: ReturnType<typeof reliefMaterial>;
        disc?: T.Group;
        recordLabel?: ReturnType<typeof circle>;
        arm?: T.Group;
        lid?: T.Group;
        open?: { value: number };
        lamp?: ReturnType<typeof circle>;
        image?: ReturnType<typeof face>;
        label?: ReturnType<typeof face>;
    } {
        const g = new T.Group();
        const { width: w, height: h } = item;
        switch (item.id) {
            case "camera":
                const fuji = new T.Group();
                g.add(fuji);
                fuji.position.set(-29, 13, 0);
                camera(fuji);
                strap(fuji);
                break;
            case "kindle":
                return { g, image: kindle(g) };
            case "mac":
                return { g, ...mac(g) };
            case "phone":
                phone(g);
                break;
            case "action":
                actionCamera(g);
                break;
            case "player":
                return { g, ...player(g) };
            case "album":
                vinyl(g, 17, 0, 4, 109, orange);
                box(g, -20, 0, 11, 216, 216, 6, ink, 2);
                face(
                    g,
                    -20,
                    0,
                    14.2,
                    215,
                    215,
                    texture("/assets/santiago.jpeg"),
                );
                break;
            case "portrait":
                box(g, 0, 0, 2, w, h, 4, paper, 1);
                face(g, 0, 16, 4.2, 151.5, 202, texture(portrait));
                type(
                    g,
                    0,
                    -101,
                    4.3,
                    140,
                    26,
                    "Out of office",
                    ink,
                    "600 100px Caveat",
                );
                break;
            case "art": {
                box(g, 0, 0, 10, w, h, 20, "#211f1a", 3);
                face(g, 0, 0, 20.2, w - 14, h - 14, paper);
                const relief = reliefMaterial(
                    texture("/assets/desk/day-91.webp"),
                );
                materials.add(relief);
                const print = new T.Mesh(
                    geometry(
                        "relief",
                        () => new T.PlaneGeometry(184, 230, 144, 180),
                    ),
                    relief,
                );
                print.position.z = 20.6;
                g.add(print);
                return { g, relief };
            }
            case "cube": {
                // Original vertices expressed in the Blender orthographic camera basis.
                const geo = geometry("cube", () => {
                    const shape = new T.BufferGeometry();
                    shape.setAttribute(
                        "position",
                        new T.Float32BufferAttribute(cube.position, 3),
                    );
                    shape.setIndex(cube.indices);
                    const flat = shape.toNonIndexed();
                    flat.computeVertexNormals();
                    flat.center();
                    return flat;
                });
                const toy = mesh(g, geo, 0, 0, 76, "#ff651e", 0.1);
                toy.scale.setScalar(w);
                toy.material.side = T.DoubleSide;
                break;
            }
            case "photo": {
                box(g, 0, 0, 2, w, h, 4, ink, 1);
                const image = face(
                    g,
                    0,
                    3,
                    4.3,
                    w - 31,
                    h - 29,
                    texture(photos[0].imageUrl),
                );
                for (const s of [-1, 1])
                    for (let y = -113; y <= 113; y += 15)
                        box(g, s * 84, y, 4.4, 6, 9, 0.6, paper);
                const label = type(
                    g,
                    0,
                    -119,
                    4.4,
                    74,
                    8,
                    "DSCF 0451",
                    "#ffae4f",
                );
                return { g, image, label };
            }
            case "book":
                box(g, 0, 0, 18, w - 6, h - 6, 32, "#d6c6a9", 2);
                for (const z of [2, 35]) box(g, 0, 0, z, w, h, 4, ink, 2);
                box(g, -94, 0, 18, 5, h, 36, ink, 2);
                const cover = face(
                    g,
                    0,
                    0,
                    37.2,
                    w,
                    h,
                    texture("/assets/desk/red-rising.webp"),
                );
                box(g, 50, -148, 6, 19, 25, 1, "#941524");
                return { g, image: cover };
            case "badge":
                box(g, 0, -19, 4, w, 222, 8, orange, 4);
                face(g, 0, 52, 8.5, 118, 15, texture("/assets/ergosign.svg"));
                circle(g, 0, -1, 8.5, 36, texture("/assets/work/speaker.jpg"));
                type(g, 0, -55, 8.5, 139, 23, "Nicolas Klein");
                type(g, 0, -77, 8.5, 110, 10, "AI & DATA   /   2026");
                box(g, 0, -92, 8.5, 148, 1, 0.4, ink);
                type(g, 0, -108, 8.5, 83, 12, "S P E A K E R");
                wire(
                    g,
                    [
                        [-3, 85, 3],
                        [-68, 124, 3],
                        [-124, 112, 3],
                        [-100, 82, 3],
                        [-6, 98, 11],
                    ],
                    8,
                    "#23211e",
                );
                box(g, 0, 98, 10, 23, 41, 13, silver, 4, 0.45);
                box(g, 0, 103, 17, 18, 7, 3, ink);
                break;
            case "notes": {
                box(g, 0, 0, 12, w - 5, h - 5, 21, paper, 6);
                box(g, 0, 0, 24, w, h, 7, "#173e38", 4);
                box(g, -96, 0, 14, 9, h, 28, "#14352f", 3);
                box(g, 75, 0, 29, 7, h, 4, "#132a26", 2);
                type(g, -12, 78, 28, 119, 20, "FIELD NOTES", "#efcf90");
                type(g, -12, 57, 28, 100, 10, "N I C O   /   0 1", "#efcf90");
                const sticker = canvas("smile", (ctx) => {
                    ctx.fillStyle = orange;
                    ctx.fillRect(0, 0, 768, 768);
                    ctx.fillStyle = ctx.strokeStyle = ink;
                    ctx.lineWidth = 34;
                    for (const x of [285, 483]) {
                        ctx.beginPath();
                        ctx.ellipse(x, 291, 34, 84, 0, 0, tau);
                        ctx.fill();
                    }
                    ctx.beginPath();
                    ctx.arc(384, 364, 230, 0.2, Math.PI - 0.2);
                    ctx.stroke();
                });
                circle(g, -15, -40, 28.5, 54, sticker).rotation.z = -0.25;
                break;
            }
        }
        return { g };
    }
    return {
        make,
        texture,
        canvas,
        dispose() {
            disposed = true;
            textures.forEach((t) => t.dispose());
            geometries.forEach((g) => g.dispose());
            materials.forEach((m) => m.dispose());
        },
    };
}
