import type { ReactNode } from "react";
import { PolicyFooter, PolicyHeader } from "./PolicyChrome";
import type { PermissionItem } from "./PrivacyPolicyPage";
import styles from "./PrivacyPolicyPage.module.css";

export interface PolicySection {
    heading: string;
    content?: ReactNode;
    // Rendered as the permission list of the single-language policy page.
    permissions?: PermissionItem[];
}

// One row per recipient of personal data: who gets what, why, where, how long.
export interface RecipientRow {
    recipient: string;
    data: string;
    purpose: string;
    location: string;
    retention: string;
}

export interface RecipientOverview {
    heading: string;
    intro?: ReactNode;
    columns: Record<keyof RecipientRow, string>;
    rows: RecipientRow[];
}

const overviewColumns: (keyof RecipientRow)[] = [
    "recipient",
    "data",
    "purpose",
    "location",
    "retention",
];

// One full translation of a policy. All versions share one URL, so the app
// and App Store Connect can link a single address; `lang` is also the anchor.
export interface PolicyVersion {
    lang: string;
    languageName: string;
    kicker: string;
    subtitle: string;
    summary: string;
    meta: { term: string; value: string }[];
    // Shown full width between the intro and the sections.
    overview?: RecipientOverview;
    sections: PolicySection[];
}

export interface MultilingualPolicyContent {
    appName: string;
    developerName: string;
    contactEmail: string;
    versions: PolicyVersion[];
}

export default function MultilingualPrivacyPolicyPage({
    policy,
}: {
    policy: MultilingualPolicyContent;
}) {
    return (
        <div className={styles.page}>
            <PolicyHeader contactEmail={policy.contactEmail} />

            <main className="wrap">
                <nav className={styles.languages} aria-label="Language">
                    {policy.versions.map((version) => (
                        <a
                            key={version.lang}
                            href={`#${version.lang}`}
                            hrefLang={version.lang}
                            lang={version.lang}
                        >
                            {version.languageName}
                        </a>
                    ))}
                </nav>

                {policy.versions.map((version) => (
                    <article
                        key={version.lang}
                        id={version.lang}
                        lang={version.lang}
                        className={styles.version}
                    >
                        <section className={styles.intro}>
                            <p className={styles.kicker}>
                                <span
                                    className={styles.dot}
                                    aria-hidden="true"
                                />
                                {version.kicker}
                            </p>
                            <h1>{policy.appName}</h1>
                            <p className={styles.subtitle}>
                                {version.subtitle}
                            </p>
                            <p className={styles.summary}>{version.summary}</p>

                            <dl className={styles.meta}>
                                {version.meta.map((item) => (
                                    <div key={item.term}>
                                        <dt>{item.term}</dt>
                                        <dd>{item.value}</dd>
                                    </div>
                                ))}
                            </dl>
                        </section>

                        {version.overview && (
                            <section className={styles.overview}>
                                <h2>{version.overview.heading}</h2>
                                {version.overview.intro && (
                                    <div className={styles.body}>
                                        {version.overview.intro}
                                    </div>
                                )}
                                <table className={styles.recipients}>
                                    <thead>
                                        <tr>
                                            {overviewColumns.map((column) => (
                                                <th key={column} scope="col">
                                                    {
                                                        version.overview!
                                                            .columns[column]
                                                    }
                                                </th>
                                            ))}
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {version.overview.rows.map((row) => (
                                            <tr key={row.recipient}>
                                                {overviewColumns.map(
                                                    (column) =>
                                                        column ===
                                                        "recipient" ? (
                                                            <th
                                                                key={column}
                                                                scope="row"
                                                            >
                                                                {row.recipient}
                                                            </th>
                                                        ) : (
                                                            <td
                                                                key={column}
                                                                data-label={
                                                                    version
                                                                        .overview!
                                                                        .columns[
                                                                        column
                                                                    ]
                                                                }
                                                            >
                                                                {row[column]}
                                                            </td>
                                                        ),
                                                )}
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </section>
                        )}

                        {version.sections.map((section) => (
                            <section
                                key={section.heading}
                                className={styles.section}
                            >
                                <h2>{section.heading}</h2>
                                {section.permissions ? (
                                    <ul className={styles.permissions}>
                                        {section.permissions.map(
                                            (permission) => (
                                                <li
                                                    key={permission.name}
                                                    className={
                                                        styles.permission
                                                    }
                                                >
                                                    <div
                                                        className={
                                                            styles.permissionHeader
                                                        }
                                                    >
                                                        <h3>
                                                            {permission.name}
                                                        </h3>
                                                        <span
                                                            className={
                                                                styles.badge
                                                            }
                                                        >
                                                            {permission.scope}
                                                        </span>
                                                    </div>
                                                    <p>
                                                        {permission.description}
                                                    </p>
                                                </li>
                                            ),
                                        )}
                                    </ul>
                                ) : (
                                    <div className={styles.body}>
                                        {section.content}
                                    </div>
                                )}
                            </section>
                        ))}
                    </article>
                ))}
            </main>

            <PolicyFooter
                appName={policy.appName}
                developerName={policy.developerName}
                contactEmail={policy.contactEmail}
            />
        </div>
    );
}
