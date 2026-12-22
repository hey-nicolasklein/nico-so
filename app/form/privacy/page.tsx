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
const brightSky = <a href="https://brightsky.dev/">Bright Sky</a>;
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
            overview: {
                heading: "Wer welche Daten bekommt",
                intro: (
                    <p>
                        Die Tabelle zeigt jede Stelle, die personenbezogene
                        Daten aus FORM erhält. Details stehen in den Abschnitten
                        darunter.
                    </p>
                ),
                columns: {
                    recipient: "Empfänger",
                    data: "Welche Daten",
                    purpose: "Wozu",
                    location: "Wo",
                    retention: "Wie lange",
                },
                rows: [
                    {
                        recipient: "Unser Server",
                        data: "Konto (E-Mail, Apple-Kennung), Sitzungen, Credit-Verlauf, Kosten als Zahlen. Für eine Erzeugung kurz die Fotos und Angaben dazu. IP-Adresse bei der Anmeldung.",
                        purpose:
                            "Konto und Credits führen, Erzeugungen an OpenAI weiterreichen, Missbrauch verhindern",
                        location: "Deutschland, eigener Server des Betreibers",
                        retention:
                            "Konto, Credit-Verlauf und Kosten bis zur Kontolöschung. Sitzungen gelten 30 Tage und werden bei Abmeldung gelöscht. Fotos höchstens 5 Minuten im Arbeitsspeicher, IP-Adresse 1 Minute. Sicherungskopien einige Tage. Ältere Fotos siehe „Speicherdauer und Löschen“.",
                    },
                    {
                        recipient: "OpenAI",
                        data: "Fotos von Kleidungsstücken, bei der Anprobe ein Foto von dir. Als Text: Name, Kategorie, Farben, Wärme, Art und Formalität deiner Teile, der gewählte Anlass, die Namen deiner Sammlungen mit den darin gemerkten Looks.",
                        purpose:
                            "Kleidung erkennen und einordnen, Look-Vorschläge zusammenstellen und nach Anlass und Geschmack ordnen, Katalogbilder, Looks und Anproben erzeugen",
                        location: "USA (OpenAI, L.L.C.)",
                        retention:
                            "Laut OpenAI bis zu 30 Tage zur Missbrauchserkennung, kein Training",
                    },
                    {
                        recipient: "Apple",
                        data: "Bei „Mit Apple anmelden“ deine Anmeldung, bei Käufen Zahlungs- und Kaufdaten",
                        purpose: "Anmeldung, Zahlung von In-App-Käufen",
                        location: "Apple, in eigener Verantwortung",
                        retention: "Nach der Datenschutzrichtlinie von Apple",
                    },
                    {
                        recipient: "RevenueCat",
                        data: "Deine FORM-Konto-ID (zufällige Kennung), Daten deiner Käufe wie Produkt, Zeitpunkt, Preis und Transaktionskennung",
                        purpose:
                            "Käufe verwalten und uns melden, damit wir Credits gutschreiben",
                        location: "USA (RevenueCat, Inc., Amazon Web Services)",
                        retention:
                            "Solange wir RevenueCat nutzen. Auf Wunsch veranlassen wir die Löschung früher.",
                    },
                    {
                        recipient: "Bright Sky",
                        data: "Auf zwei Nachkommastellen (etwa 1 km) gerundete Koordinaten, deine IP-Adresse. Nur wenn du das Wetter einschaltest.",
                        purpose:
                            "Wettervorhersage für Looks (Daten des Deutschen Wetterdienstes)",
                        location:
                            "Deutschland (Jakob de Maeyer, Münster, gehostet bei Hetzner)",
                        retention:
                            "Laut Bright Sky werden Zeitpunkt, Anfrage und Status protokolliert. Eine Frist nennt Bright Sky nicht.",
                    },
                    {
                        recipient: "Tailscale Funnel",
                        data: "Verbindungsdaten wie deine IP-Adresse, keine Inhalte",
                        purpose: "Verbindung zwischen App und unserem Server",
                        location:
                            "Kanada, Deutschland, USA, Großbritannien (Tailscale Inc.)",
                        retention: "Keine feste Frist von Tailscale genannt",
                    },
                ],
            },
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
                                Gerät. Seit dem Umbau im Dezember 2026 bewahrt
                                unser Server davon nichts mehr auf. Was mit
                                älteren Fotos ist, steht unter „Speicherdauer
                                und Löschen“.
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
                                Katalogbild erzeugen oder Looks vorschlagen und
                                erzeugen lässt, schickt die App die dafür
                                nötigen Fotos und Angaben an unseren Server.
                                Dazu gehören etwa das Foto eines
                                Kleidungsstücks, Name, Kategorie und Farben
                                deiner Teile und, bei der Anprobe, ein Foto von
                                dir.
                            </p>
                            <p>
                                Der Server reicht diese Daten an OpenAI weiter
                                und gibt das Ergebnis an die App zurück.
                                Hochgeladene Fotos und Ergebnisse hält er nur im
                                Arbeitsspeicher und speichert sie nicht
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
                                <strong>Konto:</strong> deine E-Mail-Adresse und
                                die Kennung, die Apple bei „Mit Apple anmelden“
                                übermittelt. Konten mit E-Mail und Passwort
                                legen wir nur selbst an, etwa für die
                                App-Prüfung durch Apple. Von deren Passwort
                                speichern wir nur einen sicheren Hash.
                            </li>
                            <li>
                                <strong>Sitzungen:</strong> ein Hash deines
                                Anmeldeschlüssels und sein Ablaufdatum. Eine
                                Sitzung gilt 30 Tage. Sie wird gelöscht, wenn du
                                dich abmeldest oder dein Konto löschst.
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
                                (zum Beispiel Katalogbild oder Look), die Kosten
                                bei OpenAI als Zahl und der Zeitpunkt. Keine
                                Fotos, keine Texte.
                            </li>
                            <li>
                                <strong>Schutz vor Missbrauch:</strong> die
                                IP-Adresse von Anmeldeversuchen, für eine Minute
                                im Arbeitsspeicher. Sie landet nicht in der
                                Datenbank.
                            </li>
                        </ul>
                    ),
                },
                {
                    heading: "Wo die Daten liegen",
                    content: (
                        <p>
                            Unser Server steht beim Betreiber in Deutschland.
                            Die App erreicht ihn über Tailscale Funnel
                            (Tailscale Inc.), das Daten in Kanada, Deutschland,
                            den USA und Großbritannien verarbeitet und sich
                            dabei auf EU-Standardvertragsklauseln stützt. Die
                            Verbindung ist verschlüsselt und wird erst auf
                            unserem Server entschlüsselt. Tailscale sieht dabei
                            Verbindungsdaten wie deine IP-Adresse, nicht aber
                            die Inhalte.
                        </p>
                    ),
                },
                {
                    heading: "OpenAI",
                    content: (
                        <>
                            <p>
                                OpenAI ist der einzige KI-Anbieter, den FORM
                                nutzt. Um Kleidungsstücke auf deinen Fotos zu
                                erkennen und einzuordnen und um Katalogbilder,
                                Looks und Anproben zu erzeugen, schickt unser
                                Server die dafür nötigen Fotos und Angaben an
                                die API von OpenAI (OpenAI, L.L.C., USA).
                            </p>
                            <p>
                                Um Look-Vorschläge zusammenzustellen und nach
                                Anlass und deinem Geschmack zu ordnen, schickt
                                er nur Text: Name, Kategorie, Farben, Wärme, Art
                                und Formalität deiner Teile, den gewählten
                                Anlass und die Namen deiner Sammlungen mit den
                                darin gemerkten Looks. Fotos gehen dafür nicht
                                mit.
                            </p>
                            <p>
                                OpenAI verarbeitet die Daten in unserem Auftrag
                                auf Grundlage seiner
                                Auftragsverarbeitungsbedingungen mit
                                EU-Standardvertragsklauseln. Nach eigenen
                                Angaben nutzt OpenAI über die API übermittelte
                                Daten nicht zum Training und speichert sie bis
                                zu 30 Tage zur Missbrauchserkennung.
                            </p>
                        </>
                    ),
                },
                {
                    heading: "Käufe im App Store",
                    content: (
                        <>
                            <p>
                                Du kannst in der App Credits kaufen. Die Zahlung
                                wickelt Apple über deinen Apple-Account ab
                                (In-App-Kauf). Dafür gilt die
                                Datenschutzrichtlinie von Apple. Zahlungsdaten
                                wie deine Kartennummer erhalten wir nicht.
                            </p>
                            <p>
                                Die Käufe verwalten wir mit RevenueCat
                                (RevenueCat, Inc., USA, gehostet bei Amazon Web
                                Services in den USA). RevenueCat verarbeitet die
                                Daten in unserem Auftrag auf Grundlage seiner
                                Auftragsverarbeitungsvereinbarung mit
                                EU-Standardvertragsklauseln. Die App meldet sich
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
                                Das Wetter ist optional. Wenn du es einschaltest
                                und den Standortzugriff erlaubst, fragt FORM
                                deinen ungefähren Standort ab und rundet die
                                Koordinaten vor der Übermittlung auf zwei
                                Nachkommastellen, etwa einen Kilometer.
                            </p>
                            <p>
                                Für die Vorhersage verbindet sich die App direkt
                                mit {brightSky}, betrieben von Jakob de Maeyer
                                in Münster und gehostet bei Hetzner in
                                Deutschland. Bright Sky stellt Daten des
                                Deutschen Wetterdienstes (DWD, CC BY 4.0) bereit
                                und erhält die gerundeten Koordinaten und deine
                                IP-Adresse. Laut Bright Sky werden Zeitpunkt,
                                Anfrage und Status protokolliert. Unser Server
                                ist daran nicht beteiligt. Nach Orten oder
                                Postleitzahlen sucht FORM nicht, Ortsnamen gehen
                                nirgendwohin.
                            </p>
                            <p>
                                FORM speichert deinen Standort nicht. Auf dem
                                Gerät merkt sich die App nur, dass du das Wetter
                                eingeschaltet hast, und fragt den Standort beim
                                nächsten Mal neu ab, solange der Zugriff erlaubt
                                ist. Du kannst das Wetter in der App
                                ausschalten, den Zugriff in den
                                Systemeinstellungen widerrufen und Looks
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
                                "Für die Wettervorhersage an deinem Ort, nur wenn du das Wetter einschaltest. Ohne diese Berechtigung erstellst du Looks ohne Wetter.",
                        },
                    ],
                },
                {
                    heading: "Zweck und Rechtsgrundlage",
                    content: (
                        <>
                            <p>
                                Wir verarbeiten deine Daten nur, um dir FORM
                                bereitzustellen: Bilder zu erzeugen, Looks
                                vorzuschlagen, dein Konto und deine Credits zu
                                führen und Käufe gutzuschreiben (Art. 6 Abs. 1
                                lit. b DSGVO). Die kurzzeitige Speicherung von
                                IP-Adressen dient dem Schutz vor Missbrauch
                                (Art. 6 Abs. 1 lit. f DSGVO).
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
                                Der Server legt jede Nacht eine Sicherungskopie
                                an und behält nur die drei neuesten. Gelöschte
                                Daten können darin also noch einige Tage stehen,
                                bis sie überschrieben werden.
                            </p>
                            <p>
                                Bis Dezember 2026 hat FORM hochgeladene Fotos
                                und erzeugte Bilder auf dem Server gespeichert.
                                Diese älteren Dateien liegen dort noch in einem
                                Archiv und damit auch in den Sicherungskopien,
                                bis wir sie löschen. Die Kontolöschung in der
                                App entfernt sie nicht automatisch. Schreib uns,
                                dann löschen wir deine.
                            </p>
                            <p>
                                Kaufdaten bei Apple und RevenueCat werden durch
                                die Kontolöschung nicht automatisch entfernt.
                                Schreib uns eine E-Mail, wenn wir die Löschung
                                bei RevenueCat veranlassen sollen.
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
                            einfach an {mail}. Du kannst dich außerdem bei einer
                            Datenschutzaufsichtsbehörde beschweren, zum Beispiel
                            beim Unabhängigen Datenschutzzentrum Saarland (
                            {supervisoryAuthority}).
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
            overview: {
                heading: "Who receives which data",
                intro: (
                    <p>
                        This table lists everyone who receives personal data
                        from FORM. The sections below give the details.
                    </p>
                ),
                columns: {
                    recipient: "Recipient",
                    data: "Which data",
                    purpose: "Why",
                    location: "Where",
                    retention: "How long",
                },
                rows: [
                    {
                        recipient: "Our server",
                        data: "Account (email, Apple identifier), sessions, credit history, costs as numbers. Briefly, the photos and details for a generation. IP address when you sign in.",
                        purpose:
                            "Run your account and credits, pass generations on to OpenAI, prevent abuse",
                        location: "Germany, the operator's own server",
                        retention:
                            "Account, credit history and costs until you delete your account. Sessions are valid for 30 days and deleted when you sign out. Photos at most 5 minutes in memory, IP address 1 minute. Backups a few days. For older photos see “Retention and deletion”.",
                    },
                    {
                        recipient: "OpenAI",
                        data: "Photos of clothing, a photo of you for try-on. As text: name, category, colors, warmth, kind and formality of your pieces, the chosen occasion, the names of your collections with the looks saved in them.",
                        purpose:
                            "Detect and classify clothing, put together look suggestions and rank them by occasion and taste, create catalog images, looks and try-ons",
                        location: "USA (OpenAI, L.L.C.)",
                        retention:
                            "According to OpenAI up to 30 days for abuse monitoring, no training",
                    },
                    {
                        recipient: "Apple",
                        data: "Your sign-in with Sign in with Apple, payment and purchase data for purchases",
                        purpose: "Sign-in, payment for In-App Purchases",
                        location: "Apple, as an independent controller",
                        retention: "Under Apple's privacy policy",
                    },
                    {
                        recipient: "RevenueCat",
                        data: "Your FORM account ID (a random identifier), details of your purchases such as product, time, price and transaction identifier",
                        purpose:
                            "Manage purchases and report them to us so we can add credits",
                        location: "USA (RevenueCat, Inc., Amazon Web Services)",
                        retention:
                            "As long as we use RevenueCat. On request we have it deleted earlier.",
                    },
                    {
                        recipient: "Bright Sky",
                        data: "Coordinates rounded to two decimal places (about 1 km), your IP address. Only if you turn weather on.",
                        purpose:
                            "Weather forecast for looks (data from Germany's national weather service, DWD)",
                        location:
                            "Germany (Jakob de Maeyer, Münster, hosted at Hetzner)",
                        retention:
                            "According to Bright Sky, time, request and status are logged. Bright Sky states no retention period.",
                    },
                    {
                        recipient: "Tailscale Funnel",
                        data: "Connection data such as your IP address, no content",
                        purpose: "Connection between the app and our server",
                        location:
                            "Canada, Germany, USA, United Kingdom (Tailscale Inc.)",
                        retention: "No fixed period stated by Tailscale",
                    },
                ],
            },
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
                                photos of you for try-on on your device. Since
                                the rebuild in December 2026, our server keeps
                                none of it. Older photos are covered under
                                “Retention and deletion”.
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
                                or ask for look suggestions and look images, the
                                app sends the photos and details this needs to
                                our server. These include the photo of a piece,
                                the name, category and colors of your pieces
                                and, for try-on, a photo of you.
                            </p>
                            <p>
                                The server passes this data on to OpenAI and
                                returns the result to the app. It keeps uploaded
                                photos and results in memory only and does not
                                store them permanently. They are gone from the
                                server no later than five minutes after a
                                generation finishes.
                            </p>
                        </>
                    ),
                },
                {
                    heading: "What our server stores",
                    content: (
                        <ul>
                            <li>
                                <strong>Account:</strong> your email address and
                                the identifier Apple sends with Sign in with
                                Apple. We only create accounts with email and
                                password ourselves, for example for Apple&apos;s
                                app review. For those, only a secure hash of the
                                password is stored.
                            </li>
                            <li>
                                <strong>Sessions:</strong> a hash of your
                                sign-in key and its expiry date. A session is
                                valid for 30 days. It is deleted when you sign
                                out or delete your account.
                            </li>
                            <li>
                                <strong>Credits:</strong> every booking with its
                                amount, type (sign-up credits, grant, use,
                                refund or purchase) and time. For purchases also
                                the product bought and an identifier of the
                                purchase event.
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
                                one minute. It is never written to the database.
                            </li>
                        </ul>
                    ),
                },
                {
                    heading: "Where the data is stored",
                    content: (
                        <p>
                            Our server is run by the operator in Germany. The
                            app reaches it through Tailscale Funnel (Tailscale
                            Inc.), which processes data in Canada, Germany, the
                            USA and the United Kingdom and relies on the EU
                            Standard Contractual Clauses. The connection is
                            encrypted and only decrypted on our server.
                            Tailscale sees connection data such as your IP
                            address but not your content.
                        </p>
                    ),
                },
                {
                    heading: "OpenAI",
                    content: (
                        <>
                            <p>
                                OpenAI is the only AI provider FORM uses. To
                                detect and classify clothing in your photos and
                                to create catalog images, looks and try-ons, our
                                server sends the required photos and details to
                                the OpenAI API (OpenAI, L.L.C., USA).
                            </p>
                            <p>
                                To put together look suggestions and rank them
                                by occasion and your taste, it sends text only:
                                the name, category, colors, warmth, kind and
                                formality of your pieces, the chosen occasion,
                                and the names of your collections with the looks
                                saved in them. No photos are sent for this.
                            </p>
                            <p>
                                OpenAI processes the data on our behalf under
                                its data processing terms, which include the EU
                                Standard Contractual Clauses. According to
                                OpenAI, data sent through the API is not used
                                for training and is kept for up to 30 days for
                                abuse monitoring.
                            </p>
                        </>
                    ),
                },
                {
                    heading: "Purchases in the App Store",
                    content: (
                        <>
                            <p>
                                You can buy credits in the app. Apple handles
                                the payment through your Apple Account (In-App
                                Purchase), under Apple&apos;s privacy policy. We
                                never receive payment details such as your card
                                number.
                            </p>
                            <p>
                                We manage purchases with RevenueCat (RevenueCat,
                                Inc., USA, hosted on Amazon Web Services in the
                                USA). RevenueCat processes the data on our
                                behalf under its data processing agreement,
                                which includes the EU Standard Contractual
                                Clauses. The app signs in there with your FORM
                                account ID, a random identifier, not your email
                                address. RevenueCat receives the details of your
                                purchases from the app and the App Store, such
                                as product, time, price and transaction
                                identifier.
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
                                Weather is optional. If you turn it on and grant
                                location access, FORM checks your approximate
                                location and rounds the coordinates to two
                                decimal places, about a kilometre, before
                                sending them.
                            </p>
                            <p>
                                For the forecast the app connects directly to{" "}
                                {brightSky}, run by Jakob de Maeyer in Münster
                                and hosted at Hetzner in Germany. Bright Sky
                                serves data from Germany&apos;s national weather
                                service (DWD, CC BY 4.0) and receives the
                                rounded coordinates and your IP address.
                                According to Bright Sky, time, request and
                                status are logged. Our server is not involved.
                                FORM has no place or postcode search, so no
                                place names are sent anywhere.
                            </p>
                            <p>
                                FORM does not store your location. On your
                                device the app only remembers that you turned
                                weather on, and checks your location again next
                                time as long as access is granted. You can turn
                                weather off in the app, revoke access in system
                                settings and create looks without weather at any
                                time.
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
                                "For the forecast where you are, only if you turn weather on. Without it, you create looks without weather.",
                        },
                    ],
                },
                {
                    heading: "Purpose and legal basis",
                    content: (
                        <>
                            <p>
                                We process your data only to provide FORM: to
                                create images, suggest looks, run your account
                                and credits, and add purchased credits (Art.
                                6(1)(b) GDPR). Briefly keeping IP addresses
                                protects the service against abuse (Art. 6(1)(f)
                                GDPR).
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
                                account. You can delete your account at any time
                                in the app under Settings. This removes your
                                account, sessions, credit history and cost
                                records from the server, and the app deletes
                                your wardrobe on this device.
                            </p>
                            <p>
                                The server makes a backup every night and keeps
                                only the newest three. Deleted data can
                                therefore remain in them for a few days until it
                                is overwritten.
                            </p>
                            <p>
                                Until December 2026, FORM stored uploaded photos
                                and generated images on the server. These older
                                files are still kept there in an archive, and so
                                in the backups, until we delete them. Deleting
                                your account in the app does not remove them
                                automatically. Email us and we will delete
                                yours.
                            </p>
                            <p>
                                Purchase records at Apple and RevenueCat are not
                                removed automatically when you delete your
                                account. Email us if you want us to request
                                their deletion at RevenueCat.
                            </p>
                        </>
                    ),
                },
                {
                    heading: "Your rights",
                    content: (
                        <p>
                            You have the right to access, rectification,
                            erasure, restriction of processing, data portability
                            and objection. Just write to {mail}. You can also
                            lodge a complaint with a data protection authority,
                            for example the Unabhängiges Datenschutzzentrum
                            Saarland ({supervisoryAuthority}).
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
