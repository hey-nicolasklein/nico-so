import type { Metadata } from "next";
import PrivacyPolicyPage, {
    type PrivacyPolicyContent,
} from "../../../components/PrivacyPolicyPage";

export const metadata: Metadata = {
    title: "Privacy Policy — Muse Motion: Vlog & B-Roll Cam",
    description:
        "Privacy Policy for Muse Motion: Vlog & B-Roll Cam (de.nicolasklein.muse.motion). Data Not Collected. Clips, scoring, and spoken-word search run strictly on your device.",
    alternates: {
        canonical: "/muse-motion/privacy",
    },
};

const policy: PrivacyPolicyContent = {
    appName: "Muse Motion",
    appSubtitle: "Vlog & B-Roll Cam",
    bundleId: "de.nicolasklein.muse.motion",
    effectiveDate: "December 22, 2026",
    summary:
        "Muse Motion does not collect, upload, or sell your personal data. Your video clips, audio, and search index stay strictly on your iPhone.",
    noCollectionIntro:
        "Muse Motion is designed to run completely on your device without accounts, cloud uploads, or tracking.",
    noCollectionPoints: [
        "No user account required",
        "No cloud uploads",
        "No analytics SDKs",
        "No advertising SDKs",
        "No cross-app tracking",
        "No personal data shared or sold",
    ],
    onDeviceParagraphs: [
        "All recorded video clips, highlight scoring, similar-take grouping, and spoken-word search run strictly on your device.",
        "Neither your footage nor your transcripts are uploaded to developer servers or shared with third parties.",
    ],
    permissions: [
        {
            name: "Camera & Microphone",
            scope: "Required for recording",
            description:
                "Used to record portrait and upright widescreen A-roll and B-roll video clips, stored locally on your device.",
        },
        {
            name: "Speech Recognition",
            scope: "Optional",
            description:
                "Uses on-device Apple Speech Recognition so you can search spoken lines across your clips without uploading audio.",
        },
        {
            name: "Location (When In Use)",
            scope: "Optional",
            description:
                "Stored locally on your device to power the Daily Shooting Map. Optional city names are off by default. Only if you enable them are rounded (~1 km) coordinates sent to Apple Maps to look up the city name.",
        },
        {
            name: "Photos",
            scope: "On explicit export",
            description:
                "Used only when you explicitly export selected clips to your Apple Photos library or your daily Muse album.",
        },
    ],
    thirdPartyParagraphs: [
        "Muse Motion does not include third-party analytics, advertising, or tracking SDKs, and the developer does not operate servers that receive your videos, audio, or metadata.",
        "If you choose to enable optional city names for the Daily Shooting Map, rounded (~1 km) coordinates are resolved through Apple Maps system frameworks under Apple's privacy policy. On-device Speech Recognition runs locally through Apple's Speech framework without uploading audio.",
    ],
    deletionParagraphs: [
        "All video clips, transcripts, and location entries are stored locally on your device. You can delete individual clips inside Muse Motion at any time, or delete the app to remove all locally stored app data.",
        "You can change or revoke Camera, Microphone, Speech Recognition, Location, or Photos permissions at any time in the iOS Settings app.",
    ],
    contactEmail: "nicolasklein1998@gmail.com",
    developerName: "Nicolas Klein",
};

export default function MuseMotionPrivacyPage() {
    return <PrivacyPolicyPage policy={policy} />;
}
