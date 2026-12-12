/**
 * Local content types
 *
 * These types describe the site content that used to live in the Strapi CMS.
 * All content is now defined statically in the `data/` directory and committed
 * to the repository (git-first). Images are served from `/public/assets`.
 */

export interface CvEntry {
    id: number;
    title: string;
    category: "education" | "experience";
    timeFrom: string;
    timeTo: string;
    description: string;
    link?: string;
    order: number;
}

export interface Skill {
    id: number;
    title: string;
    iconName: string;
    category?: string;
    order: number;
}

export interface PhotoFrame {
    imageUrl: string;
    imageAlt: string;
    label: string;
    landscape?: boolean;
}

export interface PortfolioItem extends PhotoFrame {
    title: string;
    subtitle: string;
    note: string;
    additionalFrames?: PhotoFrame[];
    externalLink: string;
    category: "Ergosign" | "Art" | "Photography" | "Favorites" | "Portrait";
    format:
        | "instant"
        | "frame"
        | "pass"
        | "film"
        | "record"
        | "poster"
        | "book"
        | "journal"
        | "sketch";
    date?: string;
    byline?: string;
    projectUrl?: string;
}

export interface SocialLink {
    id: number;
    platform: string;
    /** react-icons/bs component name, e.g. `BsGithub` */
    iconName: string;
    url: string;
    order: number;
    visible: boolean;
}
