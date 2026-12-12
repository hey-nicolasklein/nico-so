// Reading order from Penguin Random House. Cover images from Apple Books.
export const books = [
    {
        title: "Red Rising",
        id: 221552,
        story: "Darrow mines helium beneath Mars. He believes his work will make the surface habitable for his children. Then he sees the cities already standing above him.",
    },
    {
        title: "Golden Son",
        id: 221583,
        story: "Darrow has learned to pass for a Gold. Now he has to turn the ruling families against each other while keeping his closest friends in the dark.",
    },
    {
        title: "Morning Star",
        id: 221584,
        story: "The rebellion needs a fleet. Getting one means trusting old enemies and persuading people raised to fear each other to fight on the same side.",
    },
    {
        title: "Iron Gold",
        id: 545685,
        story: "Ten years later, the story splits into four voices. A refugee, a thief, an heir and Darrow each have a different answer to what the revolution won.",
    },
    {
        title: "Dark Age",
        id: 545686,
        story: "Darrow’s army is stranded on Mercury. Back on Luna, Virginia fights to hold a republic together as its citizens begin to lose faith in it.",
    },
    {
        title: "Light Bringer",
        id: 545689,
        story: "Darrow wants to get home to his family. The long way back takes him to the outer planets, with an old rival for company.",
    },
].map(({ title, id, story }) => {
    const slug = title.toLowerCase().replace(" ", "-");
    return {
        title,
        story,
        cover: `/assets/desk/${slug}.webp`,
        url: `https://www.penguinrandomhouse.com/books/${id}/${slug}-by-pierce-brown/`,
    };
});

export const reading = [
    {
        title: "The Psychology of Money",
        author: "Morgan Housel",
        file: "money",
        url: "https://books.apple.com/us/book/the-psychology-of-money/id6814832729",
        story: "Two people can look at the same risk and see completely different things. Housel traces those differences back to the lives we’ve lived and the money lessons we picked up along the way.",
    },
    {
        title: "Das Café am Rande der Welt",
        author: "John Strelecky",
        file: "cafe",
        url: "https://books.apple.com/de/book/das-caf%C3%A9-am-rande-der-welt/id838488076",
        story: "John gets lost on a road trip and stops at a little café. On the back of the menu are three questions. The first is simple enough to keep him there all night. Why are you here?",
    },
    {
        title: "Design of the 20th Century",
        author: "Charlotte & Peter Fiell",
        file: "design",
        url: "https://www.taschen.com/en/books/architecture-design/45407/design-of-the-20th-century/",
        story: "A century of design, arranged from A to Z. Open it at a chair, a radio or a lamp and you get the people and ideas behind an object you might otherwise walk right past.",
    },
].map((entry) => ({
    ...entry,
    cover: `/assets/desk/${entry.file}.webp`,
    ink: `/assets/desk/${entry.file}-ink.webp`,
}));
export const library = [...books, ...reading];
