const dateFormat = new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
});

const photos = [
    {
        code: "DgqMdkdRmtZ",
        date: "2026-12-07",
        alt: "Skateboarder holding a board in the evening sun",
        reel: true,
    },
    {
        code: "Dgp5UFmRMRN",
        date: "2026-12-07",
        alt: "Skater silhouetted against the sun at a skate park",
        reel: true,
    },
    {
        code: "Dgig7P1RIUU",
        date: "2026-12-04",
        alt: "Laughing at the dinner table in a blue sweatshirt",
        reel: true,
    },
    {
        code: "DffjjK1RQpq",
        date: "2026-11-08",
        alt: "Friends on a paddleboard by the riverbank",
        reel: true,
    },
    {
        code: "DdZj7O0kbn7",
        date: "2026-09-17",
        alt: "Nicolas at an outdoor festival",
        portrait: true,
    },
    {
        code: "DcYmTNSjLBg",
        date: "2026-08-23",
        alt: "Opening a bottle at Weinzeit x Silo",
    },
].map((photo) => ({
    ...photo,
    src: `/assets/instagram/${photo.code}.jpg`,
    href: `https://www.instagram.com/${photo.reel ? "reel" : "p"}/${photo.code}/`,
    label: dateFormat.format(new Date(photo.date)),
}));

export default photos;
