import type { PortfolioItem } from "../interfaces/content";
import photos from "./photos";

const blog = "https://www.ergosign.de/en/insights/blog/";
const photography = "https://nicolasklein.photography/";
const instagram = "https://www.instagram.com/art.nicolasklein/";

// These links close the corresponding galleries without joining the hero stack.
export const galleryLinks: Record<string, PortfolioItem> = {
    Photography: {
        title: "Full photography portfolio",
        subtitle: "nicolasklein.photography",
        note: "More photography",
        category: "Photography",
        format: "instant",
        label: "More photos",
        imageUrl: "/assets/work/portfolio.webp",
        imageAlt: "Portraits, wedding photography and nightlife",
        externalLink: photography,
    },
    Art: {
        title: "All artwork",
        subtitle: "@art.nicolasklein",
        note: "More artwork",
        category: "Art",
        format: "instant",
        label: "More art",
        imageUrl: "/assets/work/art-index.webp",
        imageAlt: "A selection of my illustrations and 3D renders",
        externalLink: instagram,
    },
};

// The order here is also the order of the objects in the introduction.
const portfolio: PortfolioItem[] = [
    {
        title: "Nicolas Klein",
        note: "Drag me",
        subtitle: "Off the clock",
        category: "Portrait",
        format: "instant",
        label: "Out of office",
        imageUrl: photos.find((photo) => photo.portrait)!.src,
        imageAlt: "Nicolas smiling at an outdoor festival",
        externalLink: "https://www.instagram.com/hey.nicolasklein/",
    },
    {
        title: "Day 91",
        note: "From my 100 days of art",
        subtitle:
            "With nine days left in my art challenge, I used Blender to bury a sports car in flowers.",
        category: "Art",
        format: "frame",
        label: "Blender",
        imageUrl: "/assets/Day91.png",
        imageAlt: "A yellow sports car surrounded by flowers",
        externalLink: "https://www.instagram.com/p/CPyES_kBhVQ/",
    },
    {
        title: "Testing AI answers",
        note: "My webinar",
        subtitle:
            "I gave a webinar on how to spot unreliable answers when the model or the data changes.",
        category: "Ergosign",
        format: "pass",
        label: "Speaker",
        date: "02 Dec 2026",
        imageUrl: "/assets/work/speaker.jpg",
        imageAlt: "Nicolas Klein, webinar speaker",
        externalLink:
            "https://www.ergosign.de/en/insights/webinars/ergosign-webinar-gen-ai-ops",
    },
    {
        title: "Concert photography",
        note: "My view from the crowd",
        subtitle:
            "Three shots from my night photographing Eliza Day and Society is Falling at Studio8.",
        category: "Photography",
        format: "film",
        label: "DSCF 9245",
        imageUrl: "/assets/work/shot04.webp",
        imageAlt: "A guitarist performing under stage lights",
        additionalFrames: [
            {
                label: "DSCF 9007",
                imageUrl: "/assets/work/DSCF_9007.webp",
                imageAlt:
                    "A singer at the microphone with a guitarist behind him",
            },
            {
                label: "DSCF 9254",
                imageUrl: "/assets/work/DSCF_9254.webp",
                imageAlt:
                    "A guitarist lifting his instrument overhead under the stage lights",
            },
        ],
        externalLink: photography,
    },
    {
        title: "Nothing Was the Same",
        note: "Drake at his best",
        subtitle: "One of my favorite records of all time. Drake at his peak.",
        category: "Favorites",
        format: "record",
        label: "Drake",
        imageUrl: "/assets/drake.jpg",
        imageAlt: "Drake in profile against a blue sky",
        externalLink: "https://www.instagram.com/p/CR_G-qwsMhL/",
    },
    {
        title: "FichtelApp day planner",
        note: "Our day planner",
        subtitle:
            "I co-wrote the story of how our team combined planning rules and AI to build a day trip from 3,000 places.",
        category: "Ergosign",
        format: "journal",
        label: "Ergosign",
        date: "10 Jul 2026",
        projectUrl: "https://www.ergosign.de/en/projects/die-fichtelapp",
        byline: "Esther Barra, Lorena Mayer, Nicolas Klein & Sven Weiland",
        imageUrl: "/assets/work/fichtelapp-tagesplaner.webp",
        imageAlt: "Three FichtelApp screens showing the day planner",
        externalLink: blog + "fichtelapp-tagesplaner",
    },
    {
        title: "Tretti",
        note: "I drew this in Illustrator",
        subtitle:
            "Look closely at the sunglasses. I tucked a concert crowd into the reflections.",
        category: "Art",
        format: "sketch",
        label: "Illustrator",
        imageUrl: "/assets/tretti-art.png",
        imageAlt: "A black and white illustration of a man in sunglasses",
        externalLink: instagram,
    },
    {
        title: "GenAI in production",
        note: "My byline with Björn",
        subtitle:
            "Björn Busch-Geertsema and I wrote about measuring quality and cost once an AI assistant goes live.",
        category: "Ergosign",
        format: "journal",
        label: "BigData-Insider",
        date: "28 Apr 2026",
        byline: "Nicolas Klein & Björn Busch-Geertsema",
        imageUrl: "/assets/work/big.webp",
        imageAlt: "Co-authors Nicolas Klein and Björn Busch-Geertsema",
        externalLink:
            "https://www.bigdata-insider.de/genai-betrieb-observability-evals-guardrails-a-30d524d8d5ece1472134de6013d756fe/",
    },
    {
        title: "Day 100",
        note: "My final render",
        subtitle: "I finished my 100 days of art with this neon forest.",
        category: "Art",
        format: "frame",
        label: "Blender",
        imageUrl: "/assets/Day100.png",
        imageAlt: "A car in a violet forest lit by neon",
        externalLink: "https://www.instagram.com/3d.nicolasklein/",
    },
    {
        title: "Pulp Fiction",
        note: "I love the dialogue",
        subtitle: "My favorite Tarantino dialogue.",
        category: "Favorites",
        format: "poster",
        label: "Cinema",
        imageUrl: "/assets/pulp-fiction.jpg",
        imageAlt: "Pulp Fiction movie poster",
        externalLink: "https://www.imdb.com/title/tt0110912/",
    },
    {
        title: "Golden hour",
        note: "Chasing the last light",
        subtitle:
            "Three frames from my walk along the river, just before sunset.",
        category: "Photography",
        format: "film",
        label: "DSCF 0451",
        imageUrl: "/assets/work/shot05.webp",
        additionalFrames: [
            {
                label: "DSCF 0454",
                imageUrl: "/assets/work/DSCF_0454.webp",
                imageAlt: "Two friends laughing in the low sun by the river",
                landscape: true,
            },
            {
                label: "DSCF 0443",
                imageUrl: "/assets/work/DSCF_0443.webp",
                imageAlt:
                    "A man leaning against the riverside railing with the sun behind him",
            },
        ],
        imageAlt: "A woman smiling in golden sunlight against a teal sky",
        externalLink: photography,
    },
    {
        title: "GenAI Ops",
        note: "Our white paper",
        subtitle:
            "A white paper I co-wrote with Björn Busch-Geertsema on moving from a demo to a product.",
        category: "Ergosign",
        format: "journal",
        label: "Ergosign",
        date: "26 Mar 2026",
        byline: "Nicolas Klein & Björn Busch-Geertsema",
        imageUrl: "/assets/work/genai-ops-whitepaper.webp",
        imageAlt: "The Ergosign team meeting at a table",
        externalLink: blog + "genai-ops-whitepaper",
    },
    {
        title: "Day 88",
        note: "Roses I grew in Blender",
        subtitle:
            "I built this field of roses around a silver coupe in Blender.",
        category: "Art",
        format: "frame",
        label: "Blender",
        imageUrl: "/assets/Day88.png",
        imageAlt: "A silver sports car surrounded by red roses",
        externalLink: "https://www.instagram.com/p/CPK9v2VhphV/",
    },
    {
        title: "Santiago",
        note: "On loop while I code",
        subtitle: "My coding soundtrack. It loops perfectly.",
        category: "Favorites",
        format: "record",
        label: "Russ",
        imageUrl: "/assets/santiago.jpeg",
        imageAlt: "Painted portrait on the cover of Santiago",
        externalLink: "https://open.spotify.com/album/3mX0HbDt7oIzBBJHgQYnDY",
    },
    {
        title: "Vibe coding",
        note: "My side of the debate",
        subtitle:
            "Milena Peter and I compared what AI coding tools change for a designer and a developer.",
        category: "Ergosign",
        format: "journal",
        label: "Ergosign",
        date: "16 Apr 2025",
        byline: "Milena Peter & Nicolas Klein",
        imageUrl: "/assets/work/vibe-coding.webp",
        imageAlt: "Silhouette against an orange backdrop reading Vibe Coding",
        externalLink: blog + "vibe-coding",
    },
    {
        title: "True Romance",
        note: "Another Tarantino script",
        subtitle:
            "Two Tarantino scripts on my shelf. Tony Scott directed this one.",
        category: "Favorites",
        format: "poster",
        label: "Cinema",
        imageUrl: "/assets/true-romance.jpg",
        imageAlt: "True Romance poster with Clarence and Alabama",
        externalLink: "https://www.imdb.com/title/tt0108399/",
    },
    {
        title: "Sundown",
        note: "My take on sunset",
        subtitle:
            "My 2024 experiment with layering an Illustrator portrait over a sunset.",
        category: "Art",
        format: "sketch",
        label: "Illustrator",
        imageUrl: "/assets/sundown-art.png",
        imageAlt: "A colorful illustrated figure against a sunset",
        externalLink: instagram,
    },
    {
        title: "Red Rising",
        note: "The whole series",
        subtitle:
            "One of my favorite sci-fi series. Pierce Brown starts the story deep in the mines of Mars.",
        category: "Favorites",
        format: "book",
        label: "Pierce Brown",
        imageUrl: "/assets/red-rising.jpg",
        imageAlt:
            "Red Rising by Pierce Brown, with a red wing on a black cover",
        externalLink:
            "https://www.penguinrandomhouse.com/series/RRT/red-rising-series/",
    },
];
export default portfolio;
