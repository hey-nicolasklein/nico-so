import { CvEntry } from "../interfaces/content";

/**
 * Curriculum vitae entries, split into `experience` and `education` by the
 * `category` field and ordered by `order`.
 */
const cvEntries: CvEntry[] = [
    {
        id: 1,
        title: "Ergosign",
        category: "experience",
        timeFrom: "2021",
        timeTo: "now",
        description:
            "I moved from UX engineering to my current role as Technology Manager AI & Data. My work includes connecting language models to document search and evaluating the answers they give.",
        link: "https://www.ergosign.de/de/",
        order: 1,
    },
    {
        id: 2,
        title: "Master’s thesis @ Ergosign",
        category: "experience",
        timeFrom: "2020",
        timeTo: "2021",
        description:
            "For my master’s thesis, I studied how people use a Flutter app that keeps data in sync in real time.",
        link: "https://www.ergosign.de/de/",
        order: 2,
    },
    {
        id: 3,
        title: "Master of Science",
        category: "education",
        timeFrom: "2020",
        timeTo: "2022",
        description:
            "At htw saar, I studied machine learning, software development processes and data warehouses.",
        link: "https://www.htwsaar.de/studieren/studiengaenge/ingenieurwissenschaften/master/praktische-informatik-msc",
        order: 1,
    },
    {
        id: 4,
        title: "Bachelor of Science",
        category: "education",
        timeFrom: "2019",
        timeTo: "2020",
        description:
            "I focused on building applications, from software architecture to web development and machine learning.",
        link: "https://www.htwsaar.de/studieren/studiengaenge/ingenieurwissenschaften/bachelor/praktische-informatik-bsc",
        order: 2,
    },
];

export default cvEntries;
