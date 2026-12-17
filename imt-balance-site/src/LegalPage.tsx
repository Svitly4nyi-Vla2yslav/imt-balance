import * as S from './LegalPage.styled';

const asset = (path: string) => `${import.meta.env.BASE_URL}${path}`;

type LegalPageProps = { kind: 'impressum' | 'datenschutz' };

export function LegalPage({ kind }: LegalPageProps) {
  const privacy = kind === 'datenschutz';
  return (
    <S.Page>
      <S.Header>
        <S.Brand href={import.meta.env.BASE_URL}><S.Logo><img src={asset('media/images/brand-seal.svg')} alt="IMT Balance" width={72} height={72} /></S.Logo><S.Wordmark>IMT <span>BALANCE</span></S.Wordmark></S.Brand>
        <S.BackLink href={import.meta.env.BASE_URL}>Zur Startseite</S.BackLink>
      </S.Header>
      <S.Content>
        <S.Eyebrow>Rechtliche Informationen</S.Eyebrow>
        <h1>{privacy ? 'Datenschutz' : 'Impressum'}</h1>
        {privacy ? <PrivacyContent /> : <ImprintContent />}
        <a href={import.meta.env.BASE_URL}>← Zurück zu IMT Balance</a>
      </S.Content>
      <S.Footer><p>© {new Date().getFullYear()} IMT Balance · Hildesheim</p></S.Footer>
    </S.Page>
  );
}

function ImprintContent() {
  return <><p><strong>Angaben gemäß § 5 DDG</strong></p><p>[Vollständiger Name der Betreiberin]<br />[Straße und Hausnummer]<br />[Postleitzahl und Ort]<br />Deutschland</p><h2>Kontakt</h2><p>Telefon: <a href="tel:+491753591969">+49 175 359 19 69</a><br />E-Mail: [E-Mail-Adresse ergänzen]</p><h2>Verantwortlich für den Inhalt</h2><p>[Vollständiger Name und ladungsfähige Anschrift]</p><S.Notice><strong>Vor der Veröffentlichung ergänzen:</strong> Betreiberin, ladungsfähige Adresse, E-Mail-Adresse und gegebenenfalls weitere gesetzlich erforderliche Angaben. Diese Musterseite ist noch kein vollständiges Impressum.</S.Notice></>;
}

function PrivacyContent() {
  return <><p><strong>Verantwortliche Stelle</strong><br />[Vollständiger Name der Betreiberin]<br />[Ladungsfähige Anschrift]<br />E-Mail: [E-Mail-Adresse ergänzen]</p><h2>Hosting und Serverprotokolle</h2><p>Beim Aufruf dieser Website verarbeitet der Hosting-Anbieter technisch erforderliche Verbindungsdaten, um die Website auszuliefern und die Sicherheit des Betriebs zu gewährleisten.</p><h2>Terminanfrage über WhatsApp und Instagram</h2><p>Die Website verarbeitet die Formulareingaben im Browser. Bei WhatsApp wird der vorbereitete Text an WhatsApp übergeben. Bei Instagram kannst du den Text aus der Zwischenablage in den Chat einfügen. Die Anfrage sendest du selbst im jeweiligen Dienst. Dort gelten die Datenschutzinformationen des jeweiligen Anbieters.</p><h2>Externe Dienste</h2><p>Die Karte von OpenStreetMap wird erst nach Auswahl von „Karte laden“ eingebettet. Links zu Google Maps und den Messenger-Diensten öffnen externe Angebote.</p><h2>Ihre Rechte</h2><p>Im Rahmen der gesetzlichen Voraussetzungen haben Sie Rechte auf Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung, Datenübertragbarkeit und Widerspruch.</p><S.Notice><strong>Vor der Veröffentlichung prüfen und ergänzen:</strong> Betreiberin und Kontaktdaten, Hosting-Anbieter, tatsächliche Server- und Formularverarbeitung sowie Speicherfristen.</S.Notice></>;
}
