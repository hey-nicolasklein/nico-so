import type { Metadata } from "next";
import PrivacyPolicyPage, {
    type PrivacyPolicyContent,
} from "../../../components/PrivacyPolicyPage";

export const metadata: Metadata = {
    title: "Privacy Policy — Stargate Kalender",
    description:
        "Privacy Policy for Stargate Kalender, a private tool that connects its owner's Google Calendar to his own devices and assistants.",
    alternates: {
        canonical: "/kalender/privacy",
    },
};

const policy: PrivacyPolicyContent = {
    appName: "Stargate Kalender",
    appSubtitle: "A private calendar connection for one household",
    bundleId: "stargate-kalender",
    effectiveDate: "December 30, 2026",
    privacyLabel: { term: "Availability", value: "Personal use only" },
    summary:
        "Stargate Kalender is a tool that Nicolas Klein built and runs to use his own Google Calendar on his own devices, such as a display in the kitchen and a voice assistant. It is not offered to the public. Calendar data is never sold or used for advertising.",
    noCollectionTitle: "What Stargate Kalender does not do",
    noCollectionIntro:
        "Stargate Kalender only connects to the Google account of its developer.",
    noCollectionPoints: [
        "No public sign-up",
        "No advertising",
        "No analytics SDKs",
        "No sale of data",
        "No use of calendar data to train AI models",
        "No changes to events without the owner's request",
    ],
    processingTitle: "Google user data",
    onDeviceParagraphs: [
        "With the account owner's consent, Stargate Kalender reads calendars and events from Google Calendar to show upcoming appointments. When the owner asks for it, it also adds, changes or deletes events.",
        "The access token is stored on a private server at the owner's home. Selected appointments may be stored there as part of a daily overview. The server is reachable only through the home network and an encrypted private network. Connections to Google are encrypted.",
        "Stargate Kalender's use and transfer of information received from Google APIs adheres to the Google API Services User Data Policy, including the Limited Use requirements.",
    ],
    permissions: [
        {
            name: "Google Calendar (calendar.readonly)",
            scope: "Required",
            description:
                "Read calendars and events.",
        },
        {
            name: "Google Calendar (calendar.events)",
            scope: "Required",
            description:
                "Add, change and delete events when the owner asks for it. Stargate Kalender does not request access to any other Google service.",
        },
    ],
    thirdPartyParagraphs: [
        "The owner uses AI assistants to summarize the day and to manage appointments. The appointments needed for a request then go to the provider of that assistant.",
    ],
    deletionParagraphs: [
        "Access can be revoked at any time in the Google Account under third-party connections. The stored token and overviews are deleted by removing them from the server. Existing events in Google Calendar are not affected.",
    ],
    contactEmail: "nicolasklein1998@gmail.com",
    developerName: "Nicolas Klein",
};

export default function KalenderPrivacyPage() {
    return <PrivacyPolicyPage policy={policy} />;
}
