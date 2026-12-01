import { PageRoot } from './styles';

type LegalPageProps = { kind: 'impressum' | 'datenschutz' };

export function LegalPage({ kind }: LegalPageProps) {
  const privacy = kind === 'datenschutz';
  return (
    <PageRoot data-ui="legal-page">
      <header data-ui="site-header">
        <a data-ui="brand" href="/"><span data-ui="brand__orbit"><img src="/media/images/brand-seal.svg" alt="IMT Balance" width={72} height={72} /></span><span data-ui="brand__wordmark">IMT <span>BALANCE</span></span></a>
        <a data-ui="button button--small button--outline" href="/">Zur Startseite</a>
      </header>
      <main data-ui="legal-content">
        <p data-ui="eyebrow eyebrow--dark">Rechtliche Informationen</p>
        <h1 data-ui="gold-shimmer">{privacy ? 'Datenschutz' : 'Impressum'}</h1>
        {privacy ? <PrivacyContent /> : <ImprintContent />}
        <a data-ui="text-link" href="/">← Zurück zu IMT Balance</a>
      </main>
      <footer data-ui="site-footer"><p data-ui="copyright">© {new Date().getFullYear()} IMT Balance · Hildesheim</p></footer>
    </PageRoot>
  );
}

function ImprintContent() {
  return <><p><strong>Angaben gemäß § 5 DDG</strong></p><p>[Vollständiger Name der Betreiberin]<br />[Straße und Hausnummer]<br />[Postleitzahl und Ort]<br />Deutschland</p><h2>Kontakt</h2><p>Telefon: <a href="tel:+491753591969">+49 175 359 19 69</a><br />E-Mail: [E-Mail-Adresse ergänzen]</p><h2>Verantwortlich für den Inhalt</h2><p>[Vollständiger Name und ladungsfähige Anschrift]</p><div data-ui="legal-notice"><strong>Vor der Veröffentlichung ergänzen:</strong> Betreiberin, ladungsfähige Adresse, E-Mail-Adresse und gegebenenfalls weitere gesetzlich erforderliche Angaben. Diese Musterseite ist noch kein vollständiges Impressum.</div></>;
}

function PrivacyContent() {
  return <><p><strong>Verantwortliche Stelle</strong><br />[Vollständiger Name der Betreiberin]<br />[Ladungsfähige Anschrift]<br />E-Mail: [E-Mail-Adresse ergänzen]</p><h2>Hosting und Serverprotokolle</h2><p>Beim Aufruf dieser Website verarbeitet der Hosting-Anbieter technisch erforderliche Verbindungsdaten, um die Website auszuliefern und die Sicherheit des Betriebs zu gewährleisten.</p><h2>Terminanfrage über Telegram</h2><p>Das Anfrageformular versendet keine Daten an einen Server dieser Website. Beim Absenden wird Telegram mit einem vorbereiteten Nachrichtentext geöffnet.</p><h2>Externe Dienste</h2><p>Diese Seite lädt keine Karten, Schriftarten, Analyse- oder Werbedienste von Drittanbietern automatisch.</p><h2>Ihre Rechte</h2><p>Im Rahmen der gesetzlichen Voraussetzungen haben Sie Rechte auf Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung, Datenübertragbarkeit und Widerspruch.</p><div data-ui="legal-notice"><strong>Vor der Veröffentlichung prüfen und ergänzen:</strong> Betreiberin und Kontaktdaten, Hosting-Anbieter, tatsächliche Server- und Formularverarbeitung sowie Speicherfristen.</div></>;
}
