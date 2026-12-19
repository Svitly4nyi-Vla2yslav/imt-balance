import { localizedHref, t } from './locales';
import { LanguageSwitch } from './LanguageSwitch';
import { DeveloperCredit } from './DeveloperCredit';
import * as S from './LegalPage.styled';

const asset = (path: string) => `${import.meta.env.BASE_URL}${path}`;

type LegalPageProps = { kind: 'impressum' | 'datenschutz' };

export function LegalPage({ kind }: LegalPageProps) {
  const privacy = kind === 'datenschutz';
  return (
    <S.Page>
      <S.Header>
        <S.Brand href={localizedHref(import.meta.env.BASE_URL)}><S.Logo><img src={asset('media/images/brand-seal.svg')} alt="IMT Balance" width={72} height={72} /></S.Logo><S.Wordmark>IMT <span>BALANCE</span></S.Wordmark></S.Brand>
        <LanguageSwitch />
        <S.BackLink href={localizedHref(import.meta.env.BASE_URL)}>{t('zur_startseite')}</S.BackLink>
      </S.Header>
      <S.Content>
        <S.Eyebrow>{t('rechtliche_informationen')}</S.Eyebrow>
        <h1>{privacy ? t('datenschutz') : t('impressum')}</h1>
        {privacy ? <PrivacyContent /> : <ImprintContent />}
        <a href={localizedHref(import.meta.env.BASE_URL)}>{t('zuruck_zu_imt_balance')}</a>
      </S.Content>
      <S.Footer><p>© {new Date().getFullYear()} IMT Balance · Hildesheim</p><DeveloperCredit /></S.Footer>
    </S.Page>
  );
}

function StudioAddress() {
  return <>Irina Pavlenko<br />IMT Balance<br />Heinrichstraße 26<br />31137 Hildesheim<br />{t('deutschland')}</>;
}

function StudioPhone() {
  return <a href="tel:+491753591969">+49 175 359 19 69</a>;
}

function ImprintContent() {
  return <>
    <p><strong>{t('angaben_gemass_5_ddg')}</strong></p>
    <p><StudioAddress /></p>
    <h2>{t('kontakt')}</h2>
    <p>{t('telefon')}{' '}<StudioPhone /></p>
    <h2>{t('verantwortlich_fur_den_inhalt')}</h2>
    <p><StudioAddress /></p>
  </>;
}

function PrivacyContent() {
  return <><p><strong>{t('verantwortliche_stelle')}</strong><br /><StudioAddress /><br />{t('telefon')}{' '}<StudioPhone /></p><h2>{t('hosting_und_serverprotokolle')}</h2><p>{t('beim_aufruf_dieser_website_verarbeitet')}</p><h2>{t('terminanfrage_uber_whatsapp_und_instagram')}</h2><p>{t('die_website_verarbeitet_die_formulareingaben')}</p><h2>{t('externe_dienste')}</h2><p>{t('die_karte_von_openstreetmap_wird')}</p><h2>{t('ihre_rechte')}</h2><p>{t('im_rahmen_der_gesetzlichen_voraussetzungen')}</p></>;
}
