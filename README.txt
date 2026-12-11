CONCEPT CAR SERVICES LTD. – WEBSITE
===================================

DEUTSCH
-------
Das ist eine fertige, statische Website (nur HTML, CSS, JavaScript – keine Datenbank, kein PHP, kein CMS).

Inhalt
  index.html         Startseite (Deutsch/Englisch umschaltbar)
  impressum.html     Impressum / Legal notice
  datenschutz.html   Datenschutz / Privacy policy
  assets/            Logo, Favicon, Schriften, style.css, app.js

Online stellen
  1. Den GESAMTEN Inhalt dieses Ordners (nicht den Ordner selbst) in das
     Web-Hauptverzeichnis des Hostings hochladen (oft "public_html", "www" oder "htdocs").
  2. Die Domain conceptcarservices.com auf dieses Hosting zeigen lassen
     und HTTPS/SSL aktivieren.
  3. Alternativ kostenlos z. B. bei Cloudflare Pages oder Netlify: Ordner per Drag & Drop
     hochladen und dort die eigene Domain verbinden.
  WICHTIG: Die MX-Einträge der Domain (E-Mail über Microsoft 365) nicht verändern –
  nur die Einträge für die Website (A/AAAA bzw. CNAME für @ und www).

Gut zu wissen
  - Das Anfrageformular öffnet das E-Mail-Programm des Besuchers mit einer
    vorausgefüllten Mail an info@conceptcarservices.com. Es braucht keinen Server.
    Wer echte Formular-Mails möchte, kann später einen Formulardienst
    (z. B. Formspree) oder ein Server-Skript anbinden (assets/app.js, Abschnitt "Anfrageformular").
  - Schriften liegen lokal (assets/fonts) – keine Google-Fonts-Verbindung, gut für den Datenschutz.
  - Texte stehen direkt in index.html: <span class="l-de"> = Deutsch, <span class="l-en"> = Englisch.
  - Akzentfarbe Lila: in assets/style.css bei  :root{--acc:#8F73FF}
  - Impressum und Datenschutz sind eine Vorlage und sollten rechtlich geprüft werden.


ENGLISH
-------
This is a finished static website (HTML, CSS, JavaScript only – no database, no PHP, no CMS).

Go live
  1. Upload the ENTIRE CONTENTS of this folder (not the folder itself) to the web root
     of the hosting (often "public_html", "www" or "htdocs").
  2. Point the domain conceptcarservices.com to this hosting and enable HTTPS/SSL.
  3. Or for free on e.g. Cloudflare Pages or Netlify: drag & drop the folder, then connect the domain.
  IMPORTANT: do not change the domain's MX records (email runs on Microsoft 365) –
  only the website records (A/AAAA or CNAME for @ and www).

Good to know
  - The enquiry form opens the visitor's email app with a pre-filled message to
    info@conceptcarservices.com. No server needed. For real form submissions, connect a
    form service (e.g. Formspree) or a server script later (assets/app.js, "Anfrageformular" section).
  - Fonts are self-hosted (assets/fonts) – no connection to Google Fonts.
  - All texts are in index.html: <span class="l-de"> = German, <span class="l-en"> = English.
  - Accent colour: assets/style.css,  :root{--acc:#8F73FF}
  - The legal notice and privacy policy are a template and should be reviewed by a lawyer.
