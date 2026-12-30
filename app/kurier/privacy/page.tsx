import type { Metadata } from "next";
import PrivacyPolicyPage, {
    type PrivacyPolicyContent,
} from "../../../components/PrivacyPolicyPage";

export const metadata: Metadata = {
    title: "Privacy Policy — Kurier",
    description:
        "Privacy Policy for Kurier, a private, self-hosted Gmail client. How Kurier accesses, uses, stores and deletes Google user data.",
    alternates: {
        canonical: "/kurier/privacy",
    },
};

const policy: PrivacyPolicyContent = {
    appName: "Kurier",
    appSubtitle: "A private, self-hosted Gmail client",
    bundleId: "de.nicolasklein.kurier",
    effectiveDate: "December 30, 2026",
    privacyLabel: { term: "Availability", value: "Personal use only" },
    summary:
        "Kurier is a mail client that Nicolas Klein built and runs for his own mailbox. It is not offered to the public. Mail is stored only on his own private server and is never sold or used for advertising.",
    noCollectionTitle: "What Kurier does not do",
    noCollectionIntro:
        "Kurier only connects to the Gmail account of its developer.",
    noCollectionPoints: [
        "No public sign-up",
        "No advertising",
        "No analytics SDKs",
        "No sale of data",
        "No use of mail to train AI models",
        "No access for other people",
    ],
    processingTitle: "Google user data",
    onDeviceParagraphs: [
        "With the account owner's consent, Kurier reads messages, labels, drafts and attachments from Gmail to show and search them. It writes back only what the owner does in the app, such as archiving, labelling, saving drafts and sending mail.",
        "A copy of the mailbox and the access token are stored on a private server at the owner's home. The server is reachable only through an encrypted private network. Connections to Google are encrypted.",
        "Kurier's use and transfer of information received from Google APIs adheres to the Google API Services User Data Policy, including the Limited Use requirements.",
    ],
    permissions: [
        {
            name: "Gmail (gmail.modify)",
            scope: "Required",
            description:
                "Read, organize, draft and send mail. Kurier cannot permanently delete mail that is not a draft, and it does not request access to any other Google service.",
        },
        {
            name: "Notifications",
            scope: "Optional",
            description:
                "Shows new important mail and reminders on the owner's iPhone.",
        },
    ],
    thirdPartyParagraphs: [
        "Notifications are delivered through Apple's push service and contain the sender, the subject and a short preview.",
        "The owner can connect an AI assistant to search and read mail or prepare drafts. Mail then goes to the provider of that assistant only for the request the owner makes. The assistant cannot send or delete mail.",
        "When the owner turns on open tracking for a mail, it contains an invisible picture. Kurier then stores the time at which the picture was loaded. It does not store IP addresses or details about the recipient's device.",
    ],
    deletionParagraphs: [
        "Access can be revoked at any time in the Google Account under third-party connections. The stored copy is deleted by removing Kurier's database from the server. Mail in Gmail is not affected.",
        "If you wrote to the owner and have a question about your mail, use the contact address below.",
    ],
    contactEmail: "nicolasklein1998@gmail.com",
    developerName: "Nicolas Klein",
};

export default function KurierPrivacyPage() {
    return <PrivacyPolicyPage policy={policy} />;
}
