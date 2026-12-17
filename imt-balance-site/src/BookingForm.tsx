import './servicePicker.css';
import { useRef, useState, type FormEvent } from 'react';
import { buildBookingMessage, detectLanguage, instagramDirect, instagramProfile, languages, serviceGroups, services, whatsapp } from './bookingMessage';

export function BookingForm() {
  const picker = useRef<HTMLDialogElement>(null);
  const [service, setService] = useState<keyof typeof services | ''>('');
  const [serviceError, setServiceError] = useState(false);
  const [selection, setSelection] = useState<keyof typeof languages | 'auto'>('auto');
  const [message, setMessage] = useState('');
  const [channel, setChannel] = useState<'whatsapp' | 'instagram'>('whatsapp');
  const [draft, setDraft] = useState('');
  const [status, setStatus] = useState('');
  const browserLanguage = typeof navigator === 'undefined' ? 'de' : navigator.language.split('-')[0];
  const fallback = browserLanguage === 'uk' || browserLanguage === 'ru' ? browserLanguage : 'de';
  const language = selection === 'auto' ? detectLanguage(message) ?? fallback : selection;

  async function copyDraft(text: string) {
    try {
      await navigator.clipboard.writeText(text);
      setStatus('Text kopiert. Füge ihn im Instagram-Chat ein und sende ihn ab.');
    } catch {
      setStatus('Markiere und kopiere den Text unten und füge ihn im Instagram-Chat ein.');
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
    void copyDraft(text);
    window.open(instagramDirect, '_blank', 'noopener,noreferrer');
  }

  return (
    <form id="booking-form" onSubmit={submit} onChange={() => { setDraft(''); setStatus(''); }}>
      <div className="form-grid">
        <div className="field field-wide">
          <span id="service-label">Massage</span>
          <input type="hidden" name="service" value={service} />
          <button type="button" className="service-picker-trigger" aria-haspopup="dialog"
            aria-labelledby="service-label service-choice" aria-invalid={serviceError}
            aria-describedby={serviceError ? 'service-error' : undefined} onClick={() => picker.current?.showModal()}>
            <span id="service-choice">{service ? services[service].de : 'Massage auswählen'}</span><span aria-hidden="true">⌄</span>
          </button>
          {serviceError && <p id="service-error" role="alert">Bitte wähle eine Massage aus.</p>}
          <dialog ref={picker} className="service-picker" aria-labelledby="service-picker-title">
            <header>
              <h2 id="service-picker-title">Massage auswählen</h2>
              <button type="button" aria-label="Auswahl schließen" onClick={() => picker.current?.close()}>×</button>
            </header>
            <div className="service-picker-list">
              {serviceGroups.map(group => <section key={group.title}>
                <h3>{group.title}</h3>
                {group.ids.map(id => {
                  const option = services[id];
                  return <button type="button" key={id} aria-pressed={id === service} onClick={() => {
                    setService(id);
                    setServiceError(false);
                    setDraft('');
                    setStatus('');
                    picker.current?.close();
                  }}>
                    <span>{option.de}</span><span>{option.minutes} Min.</span><strong>{option.price} €</strong>
                  </button>;
                })}
              </section>)}
            </div>
          </dialog>
        </div>
        <div className="field"><label htmlFor="date">Wunschdatum</label><input id="date" name="date" type="date" required /></div>
        <div className="field">
          <label htmlFor="time">Zeitfenster</label>
          <select id="time" name="time" required defaultValue="">
            <option value="">Bitte wählen</option>
            <option>10–13 Uhr</option><option>13–16 Uhr</option><option>16–19 Uhr</option>
            <option value="flexible">Flexibel</option>
          </select>
        </div>
        <div className="field"><label htmlFor="name">Name</label><input id="name" name="name" autoComplete="name" pattern=".*\S.*" maxLength={100} required /></div>
        <div className="field"><label htmlFor="phone">Mobilnummer</label><input id="phone" name="phone" type="tel" autoComplete="tel" pattern=".*\d.*" maxLength={40} required /></div>
        <div className="field">
          <label htmlFor="booking-language">Sprache der Anfrage</label>
          <select id="booking-language" value={selection} onChange={event => setSelection(event.target.value as typeof selection)}>
            <option value="auto">Automatisch · {languages[language]}</option>
            {Object.entries(languages).map(([id, label]) => <option key={id} value={id}>{label}</option>)}
          </select>
          <small aria-live="polite">{selection === 'auto' ? languages[language] : ''}</small>
        </div>
        <div className="field">
          <label htmlFor="booking-channel">Kontakt über</label>
          <select id="booking-channel" value={channel} onChange={event => setChannel(event.target.value as typeof channel)}>
            <option value="whatsapp">WhatsApp</option><option value="instagram">Instagram Direct</option>
          </select>
        </div>
        <div className="field field-wide">
          <label htmlFor="message">Nachricht · optional</label>
          <textarea id="message" name="message" value={message} maxLength={1000} onChange={event => setMessage(event.target.value)} />
        </div>
        <label className="consent"><input type="checkbox" required /><span>Ich stimme der Verarbeitung meiner Angaben zur Bearbeitung der Anfrage zu.</span></label>
        <button className="button-primary submit" type="submit">{channel === 'whatsapp' ? 'In WhatsApp öffnen' : 'Text kopieren und Instagram öffnen'} <span aria-hidden="true">↗</span></button>
        {channel === 'instagram' && <p className="field-wide">Füge den vorbereiteten Text im Chat mit @imt.balanse ein und sende ihn ab.</p>}
        {draft && <div className="field field-wide">
          <p role="status">{status}</p>
          <label htmlFor="instagram-draft">Vorbereitete Nachricht</label>
          <textarea id="instagram-draft" readOnly value={draft} onFocus={event => event.currentTarget.select()} />
          <button type="button" className="button-secondary" onClick={() => void copyDraft(draft)}>Text kopieren</button>
          <a href={instagramDirect} target="_blank" rel="noreferrer">Instagram Direct öffnen ↗</a>
          <a href={instagramProfile} target="_blank" rel="noreferrer">Profil @imt.balanse öffnen und „Nachricht“ wählen ↗</a>
        </div>}
      </div>
    </form>
  );
}
