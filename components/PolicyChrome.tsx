import Link from "next/link";
import { FiArrowLeft, FiArrowUpRight } from "react-icons/fi";
import styles from "./PrivacyPolicyPage.module.css";

// Header and footer shared by the app privacy policy pages.

export function PolicyHeader({ contactEmail }: { contactEmail: string }) {
    return (
        <div className="wrap">
            <header className="flex items-center justify-between">
                <Link
                    className="logo"
                    href="/"
                    aria-label="Nicolas Klein, home"
                >
                    nk<span>.</span>
                </Link>
                <nav className="flex items-center">
                    <Link className="inline-flex items-center gap-2" href="/">
                        <FiArrowLeft />
                        nico.so
                    </Link>
                    <a
                        className="hello flex items-center gap-2"
                        href={`mailto:${contactEmail}`}
                    >
                        Contact <FiArrowUpRight />
                    </a>
                </nav>
            </header>
        </div>
    );
}

export function PolicyFooter({
    appName,
    developerName,
    contactEmail,
}: {
    appName: string;
    developerName: string;
    contactEmail: string;
}) {
    return (
        <footer className={styles.footer}>
            <div className={`wrap ${styles.footerInner}`}>
                <p>
                    {appName} &middot; {developerName}
                </p>
                <div className={styles.footerLinks}>
                    <a href={`mailto:${contactEmail}`}>{contactEmail}</a>
                    <Link href="/">nico.so</Link>
                </div>
            </div>
        </footer>
    );
}
