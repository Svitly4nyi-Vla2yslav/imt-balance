import { locale, t } from './locales';
import './servicePicker.css';
import { useRef, useState, type FormEvent } from 'react';
import { buildBookingMessage, buildSmsLink, detectLanguage, instagramDirect, instagramProfile, languages, serviceGroups, services, whatsapp } from './bookingMessage';

export function BookingForm() {
  const picker = useRef<HTMLDialogElement>(null);
  const [service, setService] = useState<keyof typeof services | ''>('');
  const [serviceError, setServiceError] = useState(false);
  const [selection, setSelection] = useState<keyof typeof languages | 'auto'>('auto');
  const [message, setMessage] = useState('');
  const [channel, setChannel] = useState<'whatsapp' | 'instagram' | 'sms'>('whatsapp');
  const [draft, setDraft] = useState('');
  const [status, setStatus] = useState('');
  const language = selection === 'auto' ? detectLanguage(message) ?? locale : selection;

  const smsLink = (text: string) => buildSmsLink(text, /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1));

  async function copyDraft(text: string) {
    try {
      await navigator.clipboard.writeText(text);
      setStatus(t(channel === 'sms' ? 'copied' : 'instagram_copied'));
    } catch {
      setStatus(t(channel === 'sms' ? 'copy_failed' : 'instagram_copy_failed'));
    }
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!service) {
      setServiceError(true);
      picker.current?.showModal();
      return;
    }
    const text = buildBookingMessage(new FormData(event.currentTarget), language);
    if (channel === 'whatsapp') {
      window.open(`${whatsapp}?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer');
      return;
    }
    setDraft(text);
    if (channel === 'sms') {
      setStatus(t('sms_fallback'));
      location.href = smsLink(text);
      return;
    }
    void copyDraft(text);
    window.open(instagramDirect, '_blank', 'noopener,noreferrer');
  }

  return (
    <form id="booking-form" onSubmit={submit} onChange={() => { setDraft(''); setStatus(''); }}>
      <div className="form-grid">
        <div className="field field-wide">
          <span id="service-label">{t('massage')}</span>
          <input type="hidden" name="service" value={service} />
          <button type="button" className="service-picker-trigger" aria-haspopup="dialog"
            aria-labelledby="service-label service-choice" aria-invalid={serviceError}
            aria-describedby={serviceError ? 'service-error' : undefined} onClick={() => picker.current?.showModal()}>
            <span id="service-choice">{service ? services[service][locale] : t('massage_auswahlen')}</span><span aria-hidden="true">⌄</span>
          </button>
          {serviceError && <p id="service-error" role="alert">{t('bitte_wahle_eine_massage_aus')}</p>}
          <dialog ref={picker} className="service-picker" aria-labelledby="service-picker-title">
            <header>
              <h2 id="service-picker-title">{t('massage_auswahlen')}</h2>
              <button type="button" aria-label={t('auswahl_schliessen')} onClick={() => picker.current?.close()}>×</button>
            </header>
            <div className="service-picker-list">
              {serviceGroups.map(group => <section key={group.titleKey}>
                <h3>{t(group.titleKey)}</h3>
                {group.ids.map(id => {
                  const option = services[id];
                  return <button type="button" key={id} aria-pressed={id === service} onClick={() => {
                    setService(id);
                    setServiceError(false);
                    setDraft('');
                    setStatus('');
                    picker.current?.close();
                  }}>
                    <span>{option[locale]}</span><span>{option.minutes} {t('minutes')}</span><strong>{option.price} €</strong>
                  </button>;
                })}
              </section>)}
            </div>
          </dialog>
        </div>
        <div className="field"><label htmlFor="date">{t('wunschdatum')}</label><input id="date" name="date" type="date" required /></div>
        <div className="field">
          <label htmlFor="time">{t('zeitfenster')}</label>
          <select id="time" name="time" required defaultValue="">
            <option value="">{t('bitte_wahlen')}</option>
            <option value="10–13 Uhr">10–13 {t('clock_suffix')}</option><option value="13–16 Uhr">13–16 {t('clock_suffix')}</option><option value="16–19 Uhr">16–19 {t('clock_suffix')}</option>
            <option value="flexible">{t('flexibel')}</option>
          </select>
        </div>
        <div className="field"><label htmlFor="name">{t('name')}</label><input id="name" name="name" autoComplete="name" pattern=".*\S.*" maxLength={100} required /></div>
        <div className="field"><label htmlFor="phone">{t('mobilnummer')}</label><input id="phone" name="phone" type="tel" autoComplete="tel" pattern=".*\d.*" maxLength={40} required /></div>
        <div className="field">
          <label htmlFor="booking-language">{t('sprache_der_anfrage')}</label>
          <select id="booking-language" value={selection} onChange={event => setSelection(event.target.value as typeof selection)}>
            <option value="auto">{t('automatisch')}{' '}{languages[language]}</option>
            {Object.entries(languages).map(([id, label]) => <option key={id} value={id}>{label}</option>)}
          </select>
          <small aria-live="polite">{selection === 'auto' ? languages[language] : ''}</small>
        </div>
        <div className="field">
          <label htmlFor="booking-channel">{t('kontakt_uber')}</label>
          <select id="booking-channel" value={channel} onChange={event => setChannel(event.target.value as typeof channel)}>
            <option value="whatsapp">WhatsApp</option><option value="instagram">Instagram Direct</option><option value="sms">SMS</option>
          </select>
        </div>
        <div className="field field-wide">
          <label htmlFor="message">{t('nachricht_optional')}</label>
          <textarea id="message" name="message" value={message} maxLength={1000} onChange={event => setMessage(event.target.value)} />
        </div>
        <label className="consent"><input type="checkbox" required /><span>{t('ich_stimme_der_verarbeitung_meiner')}</span></label>
        <button className="button-primary submit" type="submit">{channel === 'whatsapp' ? t('open_whatsapp') : channel === 'sms' ? t('open_sms') : t('open_instagram')} <span aria-hidden="true">↗</span></button>
        {channel === 'instagram' && <p className="field-wide">{t('fuge_den_vorbereiteten_text_im')}</p>}
        {draft && <div className="field field-wide">
          <p role="status">{status}</p>
          <label htmlFor="instagram-draft">{t('vorbereitete_nachricht')}</label>
          <textarea id="instagram-draft" readOnly value={draft} onFocus={event => event.currentTarget.select()} />
          <button type="button" className="button-secondary" onClick={() => void copyDraft(draft)}>{t('text_kopieren')}</button>
          {channel === 'sms' ? <a href={smsLink(draft)}>{t('sms_retry')}</a> : <>
          <a href={instagramDirect} target="_blank" rel="noreferrer">{t('instagram_direct_offnen')}</a>
          <a href={instagramProfile} target="_blank" rel="noreferrer">{t('profil_imt_balanse_offnen_und')}</a>
          </>}
        </div>}
      </div>
    </form>
  );
}
