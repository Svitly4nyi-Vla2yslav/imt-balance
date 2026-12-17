import { DeveloperCredit } from './DeveloperCredit';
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
      <S.Footer><p>© {new Date().getFullYear()} IMT Balance · Hildesheim</p><DeveloperCredit /></S.Footer>
    </S.Page>
  );
}

function StudioAddress() {
  return <>Irina Pavlenko<br />IMT Balance<br />Heinrichstraße 26<br />31137 Hildesheim<br />Deutschland</>;
}

function StudioPhone() {
  return <a href="tel:+491753591969">+49 175 359 19 69</a>;
}

function ImprintContent() {
  return <>
    <p><strong>Angaben gemäß § 5 DDG</strong></p>
    <p><StudioAddress /></p>
    <h2>Kontakt</h2>
    <p>Telefon: <StudioPhone /></p>
    <h2>Verantwortlich für den Inhalt</h2>
    <p><StudioAddress /></p>
  </>;
}

function PrivacyContent() {
  return <><p><strong>Verantwortliche Stelle</strong><br /><StudioAddress /><br />Telefon: <StudioPhone /></p><h2>Hosting und Serverprotokolle</h2><p>Beim Aufruf dieser Website verarbeitet der Hosting-Anbieter technisch erforderliche Verbindungsdaten, um die Website auszuliefern und die Sicherheit des Betriebs zu gewährleisten.</p><h2>Terminanfrage über WhatsApp und Instagram</h2><p>Die Website verarbeitet die Formulareingaben im Browser. Bei WhatsApp wird der vorbereitete Text an WhatsApp übergeben. Bei Instagram kannst du den Text aus der Zwischenablage in den Chat einfügen. Die Anfrage sendest du selbst im jeweiligen Dienst. Dort gelten die Datenschutzinformationen des jeweiligen Anbieters.</p><h2>Externe Dienste</h2><p>Die Karte von OpenStreetMap wird erst nach Auswahl von „Karte laden“ eingebettet. Links zu Google Maps und den Messenger-Diensten öffnen externe Angebote.</p><h2>Ihre Rechte</h2><p>Im Rahmen der gesetzlichen Voraussetzungen haben Sie Rechte auf Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung, Datenübertragbarkeit und Widerspruch.</p></>;
}
