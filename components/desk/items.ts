import portfolio, { galleryLinks } from "../../data/portfolio";

const work = (title: string) => portfolio.find((item) => item.title === title)!;
const photography = "https://nicolasklein.photography/";

export const items = [
    {
        id: "camera",
        name: "Behind the lens",
        width: 424,
        height: 248,
        weight: 4,
        description:
            "Concerts, portraits and everything in between. My photography portfolio lives on its own site.",
        url: photography,
        action: "See my photography",
    },
    {
        id: "portrait",
        name: "Out of office",
        width: 171,
        height: 252,
        weight: 0.6,
        description:
            "That’s me, somewhere between the stage and the crowd. You’ll find more of my weekends on Instagram.",
        url: work("Nicolas Klein").externalLink,
        action: "Open Instagram",
    },
    {
        id: "art",
        name: "Day 91",
        width: 222,
        height: 277,
        weight: 2.6,
        description: work("Day 91").subtitle,
        url: work("Day 91").externalLink,
        action: "See the original",
    },
    {
        id: "player",
        name: "On repeat",
        width: 397,
        height: 304,
        weight: 7,
        description: "My most played tracks on Spotify.",
        url: "https://open.spotify.com/user/funforstarax",
        action: "My Spotify",
    },
    {
        id: "book",
        name: "Red Rising",
        width: 192,
        height: 282,
        weight: 2,
        description: work("Red Rising").subtitle,
        url: work("Red Rising").externalLink,
        action: "Explore the series",
    },
    {
        id: "badge",
        name: "Testing AI answers",
        width: 179,
        height: 259,
        weight: 0.85,
        description: work("Testing AI answers").subtitle,
        url: work("Testing AI answers").externalLink,
        action: "Visit Ergosign",
    },
    {
        id: "photo",
        name: "Golden hour",
        width: 184,
        height: 254,
        weight: 0.55,
        description: work("Golden hour").subtitle,
        url: photography + "portfolio",
        action: "More photo stories",
    },
    {
        id: "album",
        name: "Santiago",
        width: 256,
        height: 220,
        weight: 1.3,
        description: work("Santiago").subtitle,
        url: work("Santiago").externalLink,
        action: "Listen on Spotify",
    },
    {
        id: "notes",
        name: "Drop me a line",
        width: 201,
        height: 268,
        weight: 1.6,
        description:
            "Have an idea for a shoot, something to build, or a record I should hear?",
        url: "mailto:hey@nico.so",
        action: "hey@nico.so",
    },
    {
        id: "cube",
        name: "Impossible cube",
        width: 142,
        height: 142,
        weight: 1.75,
        description:
            "A little optical trick from my Blender files. Drag the cube to break the illusion, then line it back up.",
        url: "https://www.instagram.com/3d.nicolasklein/",
        action: "More 3D work",
    },
    {
        id: "mac",
        name: "MacBook Pro",
        width: 424,
        height: 292,
        weight: 7.5,
        description:
            "My 16-inch M4 MacBook Pro in Space Black. This is where my code, photos and Blender files meet.",
        url: "https://github.com/hey-nicolasklein",
        action: "See my code",
    },
    {
        id: "action",
        name: "Osmo Action 4",
        width: 195,
        height: 140,
        weight: 1.5,
        description:
            "I take this little camera to every spot. I hit record and leave the footage unwatched. It’s a digital time capsule. Maybe one day I’ll sit down and watch it all. It’s practically indestructible, which helps.",
        url: "https://www.instagram.com/hey.nicolasklein/reels/",
        action: "My reels",
    },
    {
        id: "phone",
        name: "iPhone 17",
        width: 124,
        height: 255,
        weight: 1.4,
        description:
            "Dark silver. The camera that’s always in my pocket, even when the Fuji stays home.",
        url: work("Nicolas Klein").externalLink,
        action: "My Instagram",
    },
    {
        id: "kindle",
        name: "My old Kindle",
        width: 190,
        height: 275,
        weight: 1.25,
        description:
            "Page buttons on both sides, a little D-pad in the middle. In 2026 I hacked it back to life and cut the Amazon cord. Now it goes everywhere with me.",
        url: null,
        action: null,
    },
] as const;
export const days = [91, 93, 100, 22, 38, 62, 69, 83, 88];
export type DeskItem = (typeof items)[number];
export const portrait = work("Nicolas Klein").imageUrl;
const golden = work("Golden hour");
export const photos = [golden, ...golden.additionalFrames!];

export const prints = days.map((day) => {
    const entry = portfolio.find((entry) => entry.title === `Day ${day}`);
    const url = entry?.externalLink ?? galleryLinks.Art.externalLink;
    return {
        description:
            entry?.subtitle ??
            "From my 100 days of art. Flip through nine prints from the original files.",
        url,
        action: url?.includes("/p/") ? "See original post" : "More art",
    };
});

export const forest = [
    { label: "Final", file: "day-100" },
    { label: "Forest", file: "forest-4" },
    { label: "Head-on", file: "forest-2" },
    { label: "Low angle", file: "forest-1" },
];
