import type { Metadata } from "next";
import MultilingualPrivacyPolicyPage, {
    type MultilingualPolicyContent,
} from "../../../components/MultilingualPrivacyPolicyPage";

// The FORM app and App Store Connect link to exactly this path. Keep it.
export const metadata: Metadata = {
    title: "Datenschutz / Privacy Policy — FORM",
    description:
        "Datenschutzerklärung und Privacy Policy für FORM, die Kleiderschrank-App (de.nicolasklein.form). Kleiderschrank und Fotos bleiben auf dem Gerät.",
    alternates: {
        canonical: "/form/privacy",
    },
};

const contactEmail = "hey@nico.so";
const mail = <a href={`mailto:${contactEmail}`}>{contactEmail}</a>;
const openMeteo = <a href="https://open-meteo.com/en/terms">Open-Meteo</a>;
const supervisoryAuthority = (
    <a href="https://www.datenschutz.saarland.de">datenschutz.saarland.de</a>
);

const policy: MultilingualPolicyContent = {
    appName: "FORM",
    developerName: "Nicolas Klein",
    contactEmail,
    versions: [
        {
            lang: "de",
            languageName: "Deutsch",
            kicker: "Datenschutzerklärung",
            subtitle: "Kleiderschrank-App",
            summary:
                "FORM ist eine kleine App für deinen Kleiderschrank, betrieben von einer Privatperson, ohne Werbung und ohne Tracking. Dein Schrank und deine Fotos liegen auf deinem Gerät. Hier steht, welche Daten trotzdem entstehen und wohin sie gehen.",
            meta: [
                { term: "Verantwortlich", value: "Nicolas Klein" },
                { term: "Kontakt", value: contactEmail },
                { term: "Bundle Identifier", value: "de.nicolasklein.form" },
                { term: "Stand", value: "22. Dezember 2026" },
            ],
            sections: [
                {
                    heading: "Verantwortlich",
                    content: (
                        <p>
                            Nicolas Klein
                            <br />
                            E-Mail: {mail}
                        </p>
                    ),
                },
                {
                    heading: "Auf deinem Gerät",
                    content: (
                        <>
                            <p>
                                Deine Fotos, die erkannten Kleidungsstücke,
                                Katalogbilder, Looks, Sammlungen und Fotos von
                                dir für die Anprobe speichert FORM auf deinem
                                Gerät. Unser Server bewahrt davon nichts auf.
                            </p>
                            <p>
                                In deine Fotomediathek speichert FORM nur, wenn
                                du ein Bild ausdrücklich dorthin sicherst.
                            </p>
                        </>
                    ),
                },
                {
                    heading: "Was unser Server verarbeitet",
                    content: (
                        <>
                            <p>
                                Wenn du Kleidungsstücke erkennen, ein
                                Katalogbild erzeugen oder Looks vorschlagen
                                und erzeugen lässt, schickt die App die dafür
                                nötigen Fotos und Angaben an unseren Server.
                                Dazu gehören etwa das Foto eines
                                Kleidungsstücks, Name, Kategorie und Farben
                                deiner Teile und, bei der Anprobe, ein Foto von
                                dir.
                            </p>
                            <p>
                                Der Server reicht diese Daten an OpenAI weiter
                                und gibt das Ergebnis an die App zurück.
                                Hochgeladene Fotos und Ergebnisse hält er nur
                                im Arbeitsspeicher und speichert sie nicht
                                dauerhaft. Spätestens fünf Minuten nach
                                Abschluss einer Erzeugung sind sie dort
                                gelöscht.
                            </p>
                        </>
                    ),
                },
                {
                    heading: "Was unser Server speichert",
                    content: (
                        <ul>
                            <li>
                                <strong>Konto:</strong> deine E-Mail-Adresse
                                und, bei Anmeldung mit Apple oder Google, die
                                Kennung, die der Anbieter dafür übermittelt.
                                Bei Anmeldung mit Passwort wird nur ein
                                sicherer Hash des Passworts gespeichert.
                            </li>
                            <li>
                                <strong>Sitzungen:</strong> ein Hash deines
                                Anmeldeschlüssels und sein Ablaufdatum. Eine
                                Sitzung gilt 30 Tage. Sie wird gelöscht, wenn
                                du dich abmeldest oder dein Konto löschst.
                            </li>
                            <li>
                                <strong>Credits:</strong> jede Buchung mit
                                Menge, Art (Startguthaben, Gutschrift,
                                Verbrauch, Erstattung oder Kauf) und Zeitpunkt.
                                Bei Käufen zusätzlich das gekaufte Produkt und
                                eine Kennung des Kaufereignisses.
                            </li>
                            <li>
                                <strong>Kosten:</strong> pro Erzeugung die Art
                                (zum Beispiel Katalogbild oder Look), die
                                Kosten bei OpenAI als Zahl und der Zeitpunkt.
                                Keine Fotos, keine Texte.
                            </li>
                            <li>
                                <strong>Schutz vor Missbrauch:</strong> die
                                IP-Adresse von Anmeldeversuchen, für eine
                                Minute im Arbeitsspeicher. Sie landet nicht in
                                der Datenbank.
                            </li>
                        </ul>
                    ),
                },
                {
                    heading: "Wo die Daten liegen",
                    content: (
                        <p>
                            Unser Server steht beim Betreiber in Deutschland.
                            Die App erreicht ihn über Tailscale (Tailscale
                            Inc., Kanada/USA). Die Verbindung ist
                            verschlüsselt und wird erst auf unserem Server
                            entschlüsselt. Tailscale sieht dabei
                            Verbindungsdaten wie deine IP-Adresse, nicht aber
                            die Inhalte.
                        </p>
                    ),
                },
                {
                    heading: "OpenAI",
                    content: (
                        <p>
                            Um Kleidungsstücke auf deinen Fotos zu erkennen,
                            ihre Eigenschaften einzuordnen, Looks
                            vorzuschlagen und Katalogbilder, Looks und
                            Anproben zu erzeugen, schickt unser Server die
                            dafür nötigen Fotos und Angaben an die API von
                            OpenAI (OpenAI, L.L.C., USA). OpenAI verarbeitet
                            sie in unserem Auftrag auf Grundlage seiner
                            Auftragsverarbeitungsbedingungen mit
                            EU-Standardvertragsklauseln. Nach eigenen Angaben
                            nutzt OpenAI über die API übermittelte Daten nicht
                            zum Training und speichert sie bis zu 30 Tage zur
                            Missbrauchserkennung.
                        </p>
                    ),
                },
                {
                    heading: "Käufe im App Store",
                    content: (
                        <>
                            <p>
                                Du kannst in der App Credits kaufen. Die
                                Zahlung wickelt Apple über deinen Apple-Account
                                ab (In-App-Kauf). Dafür gilt die
                                Datenschutzrichtlinie von Apple. Zahlungsdaten
                                wie deine Kartennummer erhalten wir nicht.
                            </p>
                            <p>
                                Die Käufe verwalten wir mit RevenueCat
                                (RevenueCat, Inc., USA). Die App meldet sich
                                dort mit deiner FORM-Konto-ID an, einer
                                zufälligen Kennung, nicht mit deiner
                                E-Mail-Adresse. RevenueCat erhält von der App
                                und vom App Store die Daten deiner Käufe, etwa
                                Produkt, Zeitpunkt, Preis und
                                Transaktionskennung.
                            </p>
                            <p>
                                Nach einem Kauf meldet RevenueCat ihn an unseren
                                Server, damit wir die Credits deinem Konto
                                gutschreiben. Wir speichern davon nur Produkt,
                                Art des Ereignisses und dessen Kennung im
                                Credit-Verlauf.
                            </p>
                        </>
                    ),
                },
                {
                    heading: "Wetter für Looks",
                    content: (
                        <>
                            <p>
                                Das Wetter ist optional. Für die Ortssuche und
                                Wettervorhersage verbindet sich die App direkt
                                mit {openMeteo}. Der Dienst erhält Suchanfragen
                                nach Ortsnamen, die Koordinaten für die
                                Vorhersage und deine IP-Adresse. Die Suche nach
                                deutschen Postleitzahlen läuft auf dem Gerät.
                                Einen manuell gewählten Ort merkt sich die App,
                                bis du ihn änderst oder entfernst.
                            </p>
                            <p>
                                Wenn du den aktuellen Standort auswählst und den
                                Zugriff erlaubst, fragt FORM deinen ungefähren
                                Standort einmal für diesen Look ab und rundet
                                die Koordinaten vor der Übermittlung auf zwei
                                Nachkommastellen. FORM speichert den
                                Gerätestandort nicht dauerhaft. Du kannst Looks
                                jederzeit ohne Wetter erstellen.
                            </p>
                        </>
                    ),
                },
                {
                    heading: "Berechtigungen",
                    permissions: [
                        {
                            name: "Kamera",
                            scope: "Zum Fotografieren",
                            description:
                                "Damit du Kleidungsstücke direkt in der App fotografieren kannst.",
                        },
                        {
                            name: "Fotos",
                            scope: "Nur ausgewählte Fotos",
                            description:
                                "Damit du Kleidungsstücke aus Fotos hinzufügen kannst, die du selbst auswählst.",
                        },
                        {
                            name: "Fotos hinzufügen",
                            scope: "Beim Sichern",
                            description:
                                "Damit FORM Looks und Katalogbilder in deiner Fotomediathek sichern kann, wenn du das auslöst.",
                        },
                        {
                            name: "Standort (ungefähr)",
                            scope: "Optional",
                            description:
                                "Für die Wettervorhersage an deinem Ort. Ohne diese Berechtigung wählst du den Ort von Hand oder lässt das Wetter weg.",
                        },
                    ],
                },
                {
                    heading: "Zweck und Rechtsgrundlage",
                    content: (
                        <>
                            <p>
                                Wir verarbeiten deine Daten nur, um dir FORM
                                bereitzustellen: Bilder zu erzeugen, dein Konto
                                und deine Credits zu führen und Käufe
                                gutzuschreiben (Art. 6 Abs. 1 lit. b DSGVO).
                                Die kurzzeitige Speicherung von IP-Adressen
                                dient dem Schutz vor Missbrauch (Art. 6 Abs. 1
                                lit. f DSGVO).
                            </p>
                            <p>
                                Wir nutzen keine Analyse-, Werbe- oder
                                Tracking-Dienste und verkaufen keine Daten.
                            </p>
                        </>
                    ),
                },
                {
                    heading: "Speicherdauer und Löschen",
                    content: (
                        <>
                            <p>
                                Die Daten auf dem Server bleiben gespeichert,
                                solange du dein Konto nutzt. Du kannst dein
                                Konto jederzeit in der App unter Einstellungen
                                löschen. Dabei werden Konto, Sitzungen,
                                Credit-Verlauf und Kostenaufzeichnungen vom
                                Server entfernt, und die App löscht deinen
                                Schrank auf diesem Gerät.
                            </p>
                            <p>
                                Sicherungskopien des Servers, die vor der
                                Löschung erstellt wurden, können die Daten noch
                                einige Tage enthalten, bis sie überschrieben
                                werden. Kaufdaten bei Apple und RevenueCat
                                werden durch die Kontolöschung nicht
                                automatisch entfernt. Schreib uns eine E-Mail,
                                wenn wir die Löschung bei RevenueCat
                                veranlassen sollen.
                            </p>
                        </>
                    ),
                },
                {
                    heading: "Deine Rechte",
                    content: (
                        <p>
                            Du hast das Recht auf Auskunft, Berichtigung,
                            Löschung, Einschränkung der Verarbeitung,
                            Datenübertragbarkeit und Widerspruch. Schreib dafür
                            einfach an {mail}. Du kannst dich außerdem bei
                            einer Datenschutzaufsichtsbehörde beschweren, zum
                            Beispiel beim Unabhängigen Datenschutzzentrum
                            Saarland ({supervisoryAuthority}).
                        </p>
                    ),
                },
                {
                    heading: "Änderungen",
                    content: (
                        <p>
                            Ändert sich etwas an der Verarbeitung, passen wir
                            diese Erklärung an. Das Datum oben zeigt den
                            aktuellen Stand.
                        </p>
                    ),
                },
            ],
        },
        {
            lang: "en",
            languageName: "English",
            kicker: "Privacy Policy",
            subtitle: "Wardrobe app",
            summary:
                "FORM is a small wardrobe app run by an individual, with no ads and no tracking. Your wardrobe and photos live on your device. This page explains which data is still created and where it goes.",
            meta: [
                { term: "Controller", value: "Nicolas Klein" },
                { term: "Contact", value: contactEmail },
                { term: "Bundle Identifier", value: "de.nicolasklein.form" },
                { term: "Last Updated", value: "December 22, 2026" },
            ],
            sections: [
                {
                    heading: "Controller",
                    content: (
                        <p>
                            Nicolas Klein
                            <br />
                            Email: {mail}
                        </p>
                    ),
                },
                {
                    heading: "On your device",
                    content: (
                        <>
                            <p>
                                FORM stores your photos, the pieces detected in
                                them, catalog images, looks, collections and
                                photos of you for try-on on your device. Our
                                server keeps none of it.
                            </p>
                            <p>
                                FORM only saves to your photo library when you
                                explicitly save an image there.
                            </p>
                        </>
                    ),
                },
                {
                    heading: "What our server processes",
                    content: (
                        <>
                            <p>
                                When you detect pieces, create a catalog image,
                                or ask for look suggestions and look images,
                                the app sends the photos and details this needs
                                to our server. These include the photo of a
                                piece, the name, category and colors of your
                                pieces and, for try-on, a photo of you.
                            </p>
                            <p>
                                The server passes this data on to OpenAI and
                                returns the result to the app. It keeps
                                uploaded photos and results in memory only and
                                does not store them permanently. They are gone
                                from the server no later than five minutes
                                after a generation finishes.
                            </p>
                        </>
                    ),
                },
                {
                    heading: "What our server stores",
                    content: (
                        <ul>
                            <li>
                                <strong>Account:</strong> your email address
                                and, with Sign in with Apple or Google, the
                                identifier the provider sends. With a password,
                                only a secure hash is stored.
                            </li>
                            <li>
                                <strong>Sessions:</strong> a hash of your sign-in
                                key and its expiry date. A session is valid for
                                30 days. It is deleted when you sign out or
                                delete your account.
                            </li>
                            <li>
                                <strong>Credits:</strong> every booking with
                                its amount, type (sign-up credits, grant, use,
                                refund or purchase) and time. For purchases
                                also the product bought and an identifier of
                                the purchase event.
                            </li>
                            <li>
                                <strong>Costs:</strong> for each generation its
                                type (for example catalog image or look), the
                                OpenAI cost as a number, and the time. No
                                photos, no text.
                            </li>
                            <li>
                                <strong>Abuse protection:</strong> the IP
                                address of sign-in attempts, kept in memory for
                                one minute. It is never written to the
                                database.
                            </li>
                        </ul>
                    ),
                },
                {
                    heading: "Where the data is stored",
                    content: (
                        <p>
                            Our server is run by the operator in Germany. The
                            app reaches it through Tailscale (Tailscale Inc.,
                            Canada/USA). The connection is encrypted and only
                            decrypted on our server. Tailscale sees connection
                            data such as your IP address but not your content.
                        </p>
                    ),
                },
                {
                    heading: "OpenAI",
                    content: (
                        <p>
                            To detect clothing in your photos, classify its
                            traits, suggest looks, and create catalog images,
                            looks and try-ons, our server sends the required
                            photos and details to the OpenAI API (OpenAI,
                            L.L.C., USA). OpenAI processes them on our behalf
                            under its data processing terms, which include the
                            EU Standard Contractual Clauses. According to
                            OpenAI, data sent through the API is not used for
                            training and is kept for up to 30 days for abuse
                            monitoring.
                        </p>
                    ),
                },
                {
                    heading: "Purchases in the App Store",
                    content: (
                        <>
                            <p>
                                You can buy credits in the app. Apple handles
                                the payment through your Apple Account
                                (In-App Purchase), under Apple&apos;s privacy
                                policy. We never receive payment details such
                                as your card number.
                            </p>
                            <p>
                                We manage purchases with RevenueCat
                                (RevenueCat, Inc., USA). The app signs in there
                                with your FORM account ID, a random identifier,
                                not your email address. RevenueCat receives the
                                details of your purchases from the app and the
                                App Store, such as product, time, price and
                                transaction identifier.
                            </p>
                            <p>
                                After a purchase, RevenueCat reports it to our
                                server so we can add the credits to your
                                account. Of that report we only store the
                                product, the event type and its identifier in
                                your credit history.
                            </p>
                        </>
                    ),
                },
                {
                    heading: "Weather for looks",
                    content: (
                        <>
                            <p>
                                Weather is optional. For place searches and
                                forecasts the app connects directly to{" "}
                                {openMeteo}. The service receives place name
                                searches, forecast coordinates and your IP
                                address. German postcode searches run on the
                                device. The app remembers a manually chosen
                                place until you change or remove it.
                            </p>
                            <p>
                                If you select your current location and grant
                                permission, FORM checks your approximate
                                location once for this look and rounds the
                                coordinates to two decimal places before
                                sending them. FORM does not retain your device
                                location. You can create looks without weather
                                at any time.
                            </p>
                        </>
                    ),
                },
                {
                    heading: "Permissions",
                    permissions: [
                        {
                            name: "Camera",
                            scope: "To take photos",
                            description:
                                "Lets you photograph pieces of clothing right in the app.",
                        },
                        {
                            name: "Photos",
                            scope: "Selected photos only",
                            description:
                                "Lets you add pieces from photos you pick yourself.",
                        },
                        {
                            name: "Add to Photos",
                            scope: "When you save",
                            description:
                                "Lets FORM save looks and catalog images to your photo library when you ask it to.",
                        },
                        {
                            name: "Location (approximate)",
                            scope: "Optional",
                            description:
                                "For the forecast where you are. Without it, you pick the place by hand or leave the weather out.",
                        },
                    ],
                },
                {
                    heading: "Purpose and legal basis",
                    content: (
                        <>
                            <p>
                                We process your data only to provide FORM: to
                                create images, run your account and credits,
                                and add purchased credits (Art. 6(1)(b) GDPR).
                                Briefly keeping IP addresses protects the
                                service against abuse (Art. 6(1)(f) GDPR).
                            </p>
                            <p>
                                We use no analytics, advertising or tracking
                                services and never sell data.
                            </p>
                        </>
                    ),
                },
                {
                    heading: "Retention and deletion",
                    content: (
                        <>
                            <p>
                                Data on the server is kept while you use your
                                account. You can delete your account at any
                                time in the app under Settings. This removes
                                your account, sessions, credit history and
                                cost records from the server, and the app
                                deletes your wardrobe on this device.
                            </p>
                            <p>
                                Server backups made before the deletion may
                                still contain the data for a few days until
                                they are overwritten. Purchase records at Apple
                                and RevenueCat are not removed automatically
                                when you delete your account. Email us if you
                                want us to request their deletion at
                                RevenueCat.
                            </p>
                        </>
                    ),
                },
                {
                    heading: "Your rights",
                    content: (
                        <p>
                            You have the right to access, rectification,
                            erasure, restriction of processing, data
                            portability and objection. Just write to {mail}.
                            You can also lodge a complaint with a data
                            protection authority, for example the Unabhängiges
                            Datenschutzzentrum Saarland
                            ({supervisoryAuthority}).
                        </p>
                    ),
                },
                {
                    heading: "Changes",
                    content: (
                        <p>
                            If the processing changes, we update this policy.
                            The date above shows the current version.
                        </p>
                    ),
                },
            ],
        },
    ],
};

export default function FormPrivacyPage() {
    return <MultilingualPrivacyPolicyPage policy={policy} />;
}
