import type { Metadata } from "next";
import PrivacyPolicyPage, {
    type PrivacyPolicyContent,
} from "../../../components/PrivacyPolicyPage";

export const metadata: Metadata = {
    title: "Privacy Policy — Muse: Solo Travel Camera",
    description:
        "Privacy Policy for Muse: Solo Travel Camera (de.nicolasklein.muse.camera). Data Not Collected. All photos and Vision ranking stay strictly on your device.",
    alternates: {
        canonical: "/muse/privacy",
    },
};

const policy: PrivacyPolicyContent = {
    appName: "Muse",
    appSubtitle: "Solo Travel Camera",
    bundleId: "de.nicolasklein.muse.camera",
    effectiveDate: "December 22, 2026",
    summary:
        "Muse does not collect, transmit, or sell your personal data. Everything you capture and organize stays on your iPhone.",
    noCollectionIntro:
        "Muse is built to work privately without collecting personal information or usage telemetry.",
    noCollectionPoints: [
        "No user account required",
        "No developer servers",
        "No analytics SDKs",
        "No advertising SDKs",
        "No cross-app tracking",
        "No personal data shared or sold",
    ],
    onDeviceParagraphs: [
        "All photos you capture in Muse, along with Apple Vision frame ranking and generated shoot titles, are processed and stored strictly on your device.",
        "Your images and shoot metadata never leave your device unless you explicitly choose to export or share them yourself.",
    ],
    permissions: [
        {
            name: "Camera",
            scope: "Required for capture",
            description:
                "Used solely to preview, frame, and capture timed photo shoots inside Muse.",
        },
        {
            name: "Photos (Add Only)",
            scope: "On explicit export",
            description:
                "Used only when you explicitly export selected shots to your Apple Photos library. Muse does not read or browse your existing photo library.",
        },
        {
            name: "Location (When In Use)",
            scope: "Optional",
            description:
                "Optionally tags shoots with a city name and an Apple Maps minimap while you use the app. If you deny location access, Muse shoots work normally without location metadata.",
        },
    ],
    thirdPartyParagraphs: [
        "Muse does not integrate third-party analytics, crash-reporting, or advertising SDKs, and no data is sent to servers operated by the developer.",
        "If you grant optional Location access, Muse uses Apple Maps system frameworks to resolve city names and render the shoot minimap. Any Apple Maps requests are handled directly by iOS under Apple's privacy policy.",
    ],
    deletionParagraphs: [
        "Because all shoots, photos, and metadata are stored locally on your device, you have full control over them. You can delete individual shots or entire shoots inside Muse at any time, or uninstall the app to remove all locally stored app data.",
        "You can review or revoke Camera, Photos, or Location permissions at any time in the iOS Settings app.",
    ],
    contactEmail: "nicolasklein1998@gmail.com",
    developerName: "Nicolas Klein",
};

export default function MusePrivacyPage() {
    return <PrivacyPolicyPage policy={policy} />;
}
