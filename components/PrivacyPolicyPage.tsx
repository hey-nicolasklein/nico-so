import { PolicyFooter, PolicyHeader } from "./PolicyChrome";
import styles from "./PrivacyPolicyPage.module.css";

export interface PermissionItem {
    name: string;
    scope: string;
    description: string;
}

export interface PrivacyPolicyContent {
    appName: string;
    appSubtitle: string;
    bundleId: string;
    effectiveDate: string;
    summary: string;
    noCollectionIntro: string;
    noCollectionPoints: string[];
    onDeviceParagraphs: string[];
    permissions: PermissionItem[];
    thirdPartyParagraphs: string[];
    deletionParagraphs: string[];
    contactEmail: string;
    developerName: string;
    /** Overrides for apps that work with an account or a server. */
    privacyLabel?: { term: string; value: string };
    noCollectionTitle?: string;
    processingTitle?: string;
}

export default function PrivacyPolicyPage({
    policy,
}: {
    policy: PrivacyPolicyContent;
}) {
    return (
        <div className={styles.page}>
            <PolicyHeader contactEmail={policy.contactEmail} />

            <main className="wrap">
                <section className={styles.intro}>
                    <p className={styles.kicker}>
                        <span className={styles.dot} aria-hidden="true" />
                        Privacy Policy
                    </p>
                    <h1>{policy.appName}</h1>
                    <p className={styles.subtitle}>{policy.appSubtitle}</p>
                    <p className={styles.summary}>{policy.summary}</p>

                    <dl className={styles.meta}>
                        <div>
                            <dt>
                                {policy.privacyLabel?.term ??
                                    "App Store Privacy"}
                            </dt>
                            <dd>
                                {policy.privacyLabel?.value ??
                                    "Data Not Collected"}
                            </dd>
                        </div>
                        <div>
                            <dt>Bundle Identifier</dt>
                            <dd>{policy.bundleId}</dd>
                        </div>
                        <div>
                            <dt>Developer</dt>
                            <dd>{policy.developerName}</dd>
                        </div>
                        <div>
                            <dt>Last Updated</dt>
                            <dd>{policy.effectiveDate}</dd>
                        </div>
                    </dl>
                </section>

                <section className={styles.section}>
                    <h2>{policy.noCollectionTitle ?? "Data not collected"}</h2>
                    <div className={styles.body}>
                        <p>{policy.noCollectionIntro}</p>
                        <ul className={styles.highlights}>
                            {policy.noCollectionPoints.map((point) => (
                                <li key={point}>{point}</li>
                            ))}
                        </ul>
                    </div>
                </section>

                <section className={styles.section}>
                    <h2>{policy.processingTitle ?? "On-device processing"}</h2>
                    <div className={styles.body}>
                        {policy.onDeviceParagraphs.map((paragraph) => (
                            <p key={paragraph}>{paragraph}</p>
                        ))}
                    </div>
                </section>

                <section className={styles.section}>
                    <h2>Permissions</h2>
                    <ul className={styles.permissions}>
                        {policy.permissions.map((permission) => (
                            <li
                                key={permission.name}
                                className={styles.permission}
                            >
                                <div className={styles.permissionHeader}>
                                    <h3>{permission.name}</h3>
                                    <span className={styles.badge}>
                                        {permission.scope}
                                    </span>
                                </div>
                                <p>{permission.description}</p>
                            </li>
                        ))}
                    </ul>
                </section>

                <section className={styles.section}>
                    <h2>Third parties &amp; system services</h2>
                    <div className={styles.body}>
                        {policy.thirdPartyParagraphs.map((paragraph) => (
                            <p key={paragraph}>{paragraph}</p>
                        ))}
                    </div>
                </section>

                <section className={styles.section}>
                    <h2>Control &amp; deletion</h2>
                    <div className={styles.body}>
                        {policy.deletionParagraphs.map((paragraph) => (
                            <p key={paragraph}>{paragraph}</p>
                        ))}
                    </div>
                </section>

                <section className={styles.section}>
                    <h2>Changes &amp; contact</h2>
                    <div className={styles.body}>
                        <p>
                            If this privacy policy changes in a future update,
                            the revised version will be published on this page
                            with an updated date.
                        </p>
                        <p>
                            Questions about {policy.appName} or this privacy
                            policy can be sent directly to{" "}
                            {policy.developerName} at{" "}
                            <a href={`mailto:${policy.contactEmail}`}>
                                {policy.contactEmail}
                            </a>
                            .
                        </p>
                    </div>
                </section>
            </main>

            <PolicyFooter
                appName={policy.appName}
                developerName={policy.developerName}
                contactEmail={policy.contactEmail}
            />
        </div>
    );
}
