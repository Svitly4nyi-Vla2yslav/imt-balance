import { PageRoot } from './styles';
import { useSiteBehaviour } from './useSiteBehaviour';

export function HomePage() {
  useSiteBehaviour();
  return (
<PageRoot>
  <a data-ui="skip-link" href="#main">Direkt zum Inhalt</a>
  <header data-ui="site-header" id="top">
    <a data-ui="brand" href="#top" aria-label="IMT Balance — Startseite">
      <span data-ui="brand__orbit"><img src="/media/images/brand-seal.svg" alt="IMT Balance Logo" width={72} height={72} /></span>
      <span data-ui="brand__wordmark">IMT <span>BALANCE</span></span>
    </a>
    <button data-ui="menu-toggle" type="button" aria-expanded="false" aria-controls="main-nav" aria-label="Menü öffnen">
      <span /><span /><span />
    </button>
    <nav data-ui="main-nav" id="main-nav" aria-label="Hauptnavigation">
      <a href="#angebote">Massagen</a><a href="#ueber-mich">Über mich</a><a href="#praxis">Atmosphäre</a>
      <a href="#preise">Preise</a><a href="#faq">FAQ</a><a href="#kontakt">Kontakt</a>
      <a data-ui="button button--small button--outline" href="#buchung">Termin anfragen</a>
    </nav>
    <svg data-ui="header-wave" viewBox="0 0 1440 70" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <linearGradient id="headerGoldFlow" x1={0} x2={1}>
          <stop offset={0} stopColor="#b9873d" />
          <stop offset=".48" stopColor="#fff0bd" />
          <stop offset={1} stopColor="#aa7833" />
        </linearGradient>
      </defs>
      <path data-ui="wave-base" d="M0 35 C190 55 320 12 510 33 S830 55 1030 35 S1280 16 1440 38" fill="none" stroke="url(#headerGoldFlow)" strokeWidth={2} />
      <path data-ui="wave-glint" d="M0 35 C190 55 320 12 510 33 S830 55 1030 35 S1280 16 1440 38" fill="none" stroke="#fff1c8" strokeWidth={3} />
    </svg>
  </header>
  <main id="main">
    <section data-ui="hero" aria-labelledby="hero-title">
      <div data-ui="hero-scene" aria-hidden="true">
        <svg data-ui="hero-scene__layer hero-scene__room" viewBox="0 0 1672 941" preserveAspectRatio="xMidYMid slice">
          <image href="/media/images/room-background.webp" width={1672} height={941} />
        </svg>
        <div data-ui="hero__veil" />
        <svg data-ui="hero-scene__layer hero-scene__owner" viewBox="0 0 1086 1448" preserveAspectRatio="xMidYMid meet">
          <defs>
            <clipPath id="heroOwnerCutout" clipPathUnits="userSpaceOnUse">
              <path d="M0 0H1086V980C1045 1000 1005 1012 965 1008C930 1020 902 1087 875 1175H300C235 1172 160 1150 0 1160Z" />
            </clipPath>
          </defs>
          <image href="/media/images/hero-owner-layer.webp" width={1086} height={1448} clipPath="url(#heroOwnerCutout)" />
        </svg>
        <svg data-ui="hero-scene__layer hero-scene__table" viewBox="0 0 1754 897" preserveAspectRatio="xMidYMid meet">
          <image href="/media/images/hero-table-layer.webp" width={1754} height={897} />
        </svg>
      </div>
      <div data-ui="hero__content">
        <p data-ui="eyebrow">IMT BALANCE · HILDESHEIM</p>
        <h1 data-ui="gold-shimmer" id="hero-title">Zeit für dich</h1>
        <div data-ui="hero__ornament" aria-hidden="true"><span /><svg viewBox="0 0 48 36">
            <path d="M24 31C15 26 10 18 10 8c8 2 13 7 14 15C25 14 30 9 38 7c0 11-5 19-14 24Zm0-1V12M17 20l7 6m8-8-8 9" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg><span /></div>
        <p data-ui="hero__lead">Massage, Entspannung &amp; Wohlbefinden in Hildesheim</p>
        <p data-ui="hero__copy">Deine persönliche Auszeit vom Alltag — mit wohltuenden Massagen für Körper, Geist und
          Seele.</p>
        <div data-ui="hero__actions">
          <a data-ui="button button--gold" href="#buchung"><svg data-ui="icon-calendar" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <rect x="3.5" y={5} width={17} height={16} rx={2} stroke="currentColor" strokeWidth="1.6" />
              <path d="M7.5 3.5v3M16.5 3.5v3M4 9.5h16M8 13h2m4 0h2M8 17h2m4 0h2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            </svg> Termin anfragen <span aria-hidden="true">↗</span></a>
          <a data-ui="text-link" href="#angebote">Massagen entdecken <span aria-hidden="true">↓</span></a>
        </div>
      </div>
      <div data-ui="hero__scroll-note" aria-hidden="true"><span /> Entdecke IMT Balance</div>
      <svg data-ui="flow-line flow-line--hero" viewBox="0 0 1440 100" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <linearGradient id="goldFlow" x1={0} x2={1}>
            <stop offset={0} stopColor="#8d662d" />
            <stop offset=".45" stopColor="#fff0c4" />
            <stop offset={1} stopColor="#a97833" />
          </linearGradient>
        </defs>
        <path data-ui="wave-base" d="M0 50 C220 8 360 95 560 54 S900 5 1080 48 S1280 86 1440 34" fill="none" stroke="url(#goldFlow)" strokeWidth={2} />\n
        <path data-ui="wave-glint" d="M0 50 C220 8 360 95 560 54 S900 5 1080 48 S1280 86 1440 34" fill="none" stroke="#fff4d2" strokeWidth={3} />
      </svg>
    </section>
    <section data-ui="section services-section" id="angebote" aria-labelledby="services-title">
      <div data-ui="section-heading reveal" data-reveal="up">
        <p data-ui="eyebrow eyebrow--dark">Finde deine Auszeit</p>
        <h2 data-ui="gold-shimmer" id="services-title">Massagen</h2>
        <p>Jede Anwendung beginnt mit einem kurzen Gespräch — damit wir gemeinsam die passende Massage finden.</p>
      </div>
      <div data-ui="service-grid">
        <article data-ui="service-card reveal" data-reveal="up"><span data-ui="service-card__number">01</span><img data-ui="service-card__image" src="/media/images/service-classic.svg" alt="Ruhe und Erholung in warmem Behandlungsraum" loading="lazy" decoding="async" />
          <div data-ui="service-card__body"><span data-ui="service-card__icon" aria-hidden="true">✧</span>
            <h3>Klassische Massage</h3>
            <p data-ui="service-card__intro">Ruhige, fließende Massagegriffe für eine bewusste Pause vom Alltag.</p>
            <dl>
              <div>
                <dt>Geeignet für</dt>
                <dd>Alle, die sich eine persönliche Auszeit wünschen</dd>
              </div>
              <div>
                <dt>Dauer</dt>
                <dd>Nach Absprache</dd>
              </div>
              <div>
                <dt>Preis</dt>
                <dd>Ca. 50–70 €</dd>
              </div>
            </dl><a data-ui="card-link" href="#buchung">Details &amp; Anfrage <span>↗</span></a>
          </div>
        </article>
        <article data-ui="service-card reveal" data-reveal="up"><span data-ui="service-card__number">02</span><img data-ui="service-card__image" src="/media/images/service-sport.svg" alt="Handtücher und Massageöl für die Sportmassage" loading="lazy" decoding="async" />
          <div data-ui="service-card__body"><span data-ui="service-card__icon" aria-hidden="true">⌁</span>
            <h3>Sportmassage</h3>
            <p data-ui="service-card__intro">Eine gezieltere, kräftigere Massage — die Intensität stimmen wir vorher ab.
            </p>
            <dl>
              <div>
                <dt>Geeignet für</dt>
                <dd>Aktive Menschen und nach sportlicher Belastung</dd>
              </div>
              <div>
                <dt>Dauer</dt>
                <dd>Nach Absprache</dd>
              </div>
              <div>
                <dt>Preis</dt>
                <dd>Ca. 50–70 €</dd>
              </div>
            </dl><a data-ui="card-link" href="#buchung">Details &amp; Anfrage <span>↗</span></a>
          </div>
        </article>
        <article data-ui="service-card reveal" data-reveal="up"><span data-ui="service-card__number">03</span><img data-ui="service-card__image" src="/media/images/service-chiro.svg" alt="Warme Steine und weiches Tuch im Massageraum" loading="lazy" decoding="async" />
          <div data-ui="service-card__body"><span data-ui="service-card__icon" aria-hidden="true">❋</span>
            <h3>Chiromassage</h3>
            <p data-ui="service-card__intro">Eine manuelle Anwendung mit sanften, individuell abgestimmten Griffen.</p>
            <dl>
              <div>
                <dt>Geeignet für</dt>
                <dd>Menschen, die eine ruhige Anwendung bevorzugen</dd>
              </div>
              <div>
                <dt>Dauer</dt>
                <dd>Nach Absprache</dd>
              </div>
              <div>
                <dt>Preis</dt>
                <dd>Ca. 50–70 €</dd>
              </div>
            </dl><a data-ui="card-link" href="#buchung">Details &amp; Anfrage <span>↗</span></a>
          </div>
        </article>
        <article data-ui="service-card reveal" data-reveal="up"><span data-ui="service-card__number">04</span><img data-ui="service-card__image" src="/media/images/service-anticellulite.svg" alt="Massageöl und Kerzenlicht für eine Massage" loading="lazy" decoding="async" />
          <div data-ui="service-card__body"><span data-ui="service-card__icon" aria-hidden="true">◌</span>
            <h3>Anti-Cellulite-Massage</h3>
            <p data-ui="service-card__intro">Eine intensivere Anwendung für ausgewählte Körperbereiche; Wünsche besprechen
              wir vorab.</p>
            <dl>
              <div>
                <dt>Geeignet für</dt>
                <dd>Nach persönlicher Absprache</dd>
              </div>
              <div>
                <dt>Dauer</dt>
                <dd>Nach Absprache</dd>
              </div>
              <div>
                <dt>Preis</dt>
                <dd>Ca. 50–70 €</dd>
              </div>
            </dl><a data-ui="card-link" href="#buchung">Details &amp; Anfrage <span>↗</span></a>
          </div>
        </article>
      </div>
      <p data-ui="fine-print">Die Preise sind vorläufige Richtwerte. Dauer und endgültiger Preis werden vor der Buchung
        abgestimmt.</p>
    </section>
    <section data-ui="about-section section section--dark" id="ueber-mich" aria-labelledby="about-title">
      <div data-ui="about__photo reveal" data-reveal="left"><img src="/media/images/therapist.webp" alt="Die Inhaberin von IMT Balance" width={980} height={1470} loading="lazy" decoding="async" /></div>
      <div data-ui="about__content reveal" data-reveal="right">
        <p data-ui="eyebrow">Persönlich. Achtsam. Individuell.</p>
        <h2 data-ui="gold-shimmer" id="about-title">Schön, dass du da bist.</h2>
        <p>Bei IMT Balance stehst du als Mensch im Mittelpunkt. Vor jeder Massage besprechen wir in Ruhe deine Wünsche,
          die passende Anwendung und die gewünschte Intensität.</p>
        <p>Ich freue mich darauf, dich in meiner Praxis in Hildesheim willkommen zu heißen.</p>
        <div data-ui="credentials">
          <div><span data-ui="credential-icon">✧</span><span><b>Erfahrung</b><small>Informationen folgen</small></span>
          </div>
          <div><span data-ui="credential-icon">◇</span><span><b>Ausbildungen</b><small>Details werden
                ergänzt</small></span></div>
          <div><span data-ui="credential-icon">✳</span><span><b>Zertifikate</b><small>Details werden
                ergänzt</small></span></div>
        </div><a data-ui="button button--outline" href="#kontakt">Kontakt aufnehmen <span>↗</span></a>
      </div>
    </section>
    <section data-ui="section gallery-section" id="praxis" aria-labelledby="gallery-title">
      <div data-ui="section-heading reveal" data-reveal="up">
        <p data-ui="eyebrow eyebrow--dark">Ein Ort zum Ankommen</p>
        <h2 data-ui="gold-shimmer" id="gallery-title">Atmosphäre</h2>
        <p>Ein ruhiger Raum, sanftes Licht und Zeit für dich.</p>
      </div>
      <div data-ui="gallery" aria-label="Einblicke in die Praxis">
        <div data-ui="gallery-track" id="gallery-track" tabIndex={0} aria-label="Bildergalerie. Mit Pfeiltasten oder Wischen wechseln.">
          <button data-ui="gallery-item" type="button" data-full="/media/images/studio-gallery.webp" aria-label="Praxisraum mit Massageliege ansehen"><img src="/media/images/studio-gallery.webp" alt="Ruhiger Praxisraum mit vorbereiteter Massageliege" loading="lazy" decoding="async" /><span>Der
              Praxisraum</span></button>
          <button data-ui="gallery-item" type="button" data-full="/media/images/room-background.webp" aria-label="Details im Praxisraum ansehen"><img src="/media/images/room-background.webp" alt="Sanft beleuchtete Regale, Handtücher und Pflanzen" loading="lazy" decoding="async" /><span>Mit Liebe
              vorbereitet</span></button>
          <button data-ui="gallery-item" type="button" data-full="/media/images/therapist.webp" aria-label="Porträt der Inhaberin ansehen"><img src="/media/images/therapist.webp" alt="Die Inhaberin von IMT Balance im Praxislook" loading="lazy" decoding="async" /><span>Deine
              Ansprechpartnerin</span></button>
        </div>
        <div data-ui="gallery-controls"><button data-ui="round-control" type="button" data-gallery-prev aria-label="Vorheriges Bild">←</button>
          <div data-ui="gallery-dots" aria-hidden="true"><span data-ui="is-active" /><span /><span /></div>
          <button data-ui="round-control" type="button" data-gallery-next aria-label="Nächstes Bild">→</button>
        </div>
      </div>
      <p data-ui="fine-print">Die gezeigten Praxisbilder sind Gestaltungsmotive. Echte Aufnahmen können später eingesetzt
        werden.</p>
    </section>
    <section data-ui="section booking-section" id="preise" aria-labelledby="prices-title">
      <div data-ui="section-heading reveal" data-reveal="up">
        <p data-ui="eyebrow eyebrow--dark">Deine persönliche Auszeit</p>
        <h2 data-ui="gold-shimmer" id="prices-title">Preise &amp; Termin</h2>
        <p>Wähle deine Massage und sende deinen Terminwunsch — die Bestätigung erfolgt persönlich.</p>
      </div>
      <div data-ui="booking-layout" id="buchung">
        <div data-ui="price-panel reveal" data-reveal="left">
          <h3>Preisübersicht</h3>
          <p data-ui="price-range">Ca. <strong>50–70 €</strong></p>
          <p>Der genaue Preis richtet sich nach Massageart und Dauer. Alle Details stimmen wir vorab mit dir ab.</p>
          <ul>
            <li>Klassische Massage <span>ca. 50–70 €</span></li>
            <li>Sportmassage <span>ca. 50–70 €</span></li>
            <li>Chiromassage <span>ca. 50–70 €</span></li>
            <li>Anti-Cellulite-Massage <span>ca. 50–70 €</span></li>
          </ul>
          <p data-ui="fine-print">Vorläufige Richtwerte, keine verbindliche Preisliste.</p>
          <div data-ui="voucher-note"><b>Geschenkgutschein</b><span>Ein Termin als persönliche Aufmerksamkeit zu
              Geburtstag oder Weihnachten.</span><a href="#buchung" data-select-service="Geschenkgutschein">Gutschein
              anfragen ↗</a></div>
        </div>
        <form data-ui="booking-form reveal" data-reveal="right" id="booking-form">
          <h3>Terminwunsch senden</h3>
          <p>Trage deinen Wunschtermin ein. Falls der Zeitpunkt nicht frei ist, schlagen wir dir eine Alternative vor.
          </p>
          <label htmlFor="service">Gewünschte Massage</label><select id="service" name="service" required>
            <option value="">Bitte auswählen</option>
            <option>Klassische Massage</option>
            <option>Sportmassage</option>
            <option>Chiromassage</option>
            <option>Anti-Cellulite-Massage</option>
            <option>Geschenkgutschein</option>
          </select>
          <div data-ui="form-row">
            <div><label htmlFor="visit-date">Wunschdatum</label><input id="visit-date" name="date" type="date" required />
            </div>
            <div><label htmlFor="visit-time">Wunschzeit</label><select id="visit-time" name="time" required>
                <option value="">Zeitfenster</option>
                <option>10:00–12:00</option>
                <option>12:00–14:00</option>
                <option>14:00–16:00</option>
                <option>16:00–18:00</option>
                <option>18:00–21:00</option>
                <option>Flexibel</option>
              </select></div>
          </div>
          <div data-ui="form-row">
            <div><label htmlFor="customer-name">Dein Name</label><input id="customer-name" name="name" autoComplete="name" required /></div>
            <div><label htmlFor="customer-phone">Telefonnummer</label><input id="customer-phone" name="phone" type="tel" autoComplete="tel" required /></div>
          </div>
          <label htmlFor="message">Nachricht <span data-ui="optional">(optional)</span></label><textarea id="message" name="message" rows={3} placeholder="Gibt es etwas, das wir vorab wissen sollten?" defaultValue={""} />
          <label data-ui="consent"><input type="checkbox" name="consent" required /><span>Ich stimme zu, dass meine Angaben
              zur Bearbeitung der Terminanfrage über Telegram geteilt werden.</span></label>
          <button data-ui="button button--gold button--submit" type="submit">Anfrage über Telegram senden
            <span>↗</span></button>
          <p data-ui="form-status" id="form-status" role="status" aria-live="polite">Telegram öffnet sich mit deiner
            vorbereiteten Anfrage. Du kannst sie dort prüfen und senden.</p>
        </form>
      </div>
    </section>
    <section data-ui="first-visit section section--dark" id="faq" aria-labelledby="faq-title">
      <div data-ui="section-heading section-heading--dark reveal" data-reveal="up">
        <p data-ui="eyebrow">Gut zu wissen</p>
        <h2 data-ui="gold-shimmer" id="faq-title">Dein erster Besuch</h2>
        <p>Ein paar Antworten, damit du entspannt ankommen kannst.</p>
      </div>
      <div data-ui="faq-list">
        <details data-ui="faq-item reveal" data-reveal="up">
          <summary>Wie bereite ich mich auf den Termin vor?</summary>
          <p>Komm möglichst ein paar Minuten früher und teile vor Beginn deine Wünsche oder Fragen mit. Besondere
            gesundheitliche Umstände besprich bitte vorab mit der Masseurin.</p>
        </details>
        <details data-ui="faq-item reveal" data-reveal="up">
          <summary>Was ziehe ich an?</summary>
          <p>Du kannst bequeme Kleidung tragen. Für die Massage wird der behandelte Bereich passend vorbereitet und mit
            einem Tuch bedeckt.</p>
        </details>
        <details data-ui="faq-item reveal" data-reveal="up">
          <summary>Welche Massage passt zu mir?</summary>
          <p>Wenn du unsicher bist, schreib kurz, was du dir wünschst. Gemeinsam klären wir vor dem Termin, welche
            Anwendung und Intensität passend sind.</p>
        </details>
        <details data-ui="faq-item reveal" data-reveal="up">
          <summary>Wie kann ich bezahlen?</summary>
          <p>Die verfügbaren Zahlungsmöglichkeiten werden bei der Terminbestätigung mitgeteilt.</p>
        </details>
        <details data-ui="faq-item reveal" data-reveal="up">
          <summary>Wie kann ich einen Termin verschieben?</summary>
          <p>Bitte melde dich so früh wie möglich telefonisch oder über Telegram. Die Absageregeln werden dir bei der
            Buchung mitgeteilt.</p>
        </details>
      </div>
    </section>
    <section data-ui="contact-section section" id="kontakt" aria-labelledby="contact-title">
      <div data-ui="contact-copy reveal" data-reveal="left">
        <p data-ui="eyebrow eyebrow--dark">Wir freuen uns auf deine Nachricht</p>
        <h2 data-ui="gold-shimmer" id="contact-title">Kontakt &amp; Anfahrt</h2>
        <address><span>⌖</span><span><b>IMT Balance</b><br />Hildesheim, Deutschland<br /><small>Die genaue Adresse erhältst
              du bei der Terminbestätigung.</small></span></address>
        <p data-ui="contact-line"><span>◷</span> Termine nach Vereinbarung<br /><span data-ui="contact-indent">Montag–Sonntag
            · 10:00–21:00</span></p><a data-ui="contact-line" href="tel:+491753591969"><span>☎</span> +49 175 359 19
          69</a><a data-ui="button button--gold" href="#buchung">Termin anfragen <span>↗</span></a>
      </div>
      <a data-ui="map-card reveal" data-reveal="right" href="https://maps.google.com/?q=Hildesheim" target="_blank" rel="noopener" aria-label="Hildesheim in Google Maps öffnen">
        <div data-ui="map-grid" aria-hidden="true"><span data-ui="map-road map-road--one" /><span data-ui="map-road map-road--two" /><span data-ui="map-road map-road--three" /><span data-ui="map-park" /><span data-ui="map-pin">⌖</span></div><span data-ui="map-caption">Hildesheim
          <small>Route ansehen ↗</small></span>
      </a>
    </section>
  </main>
  <footer data-ui="site-footer">
    <a data-ui="footer-brand" href="#top"><img src="/media/images/brand-seal.svg" alt="IMT Balance" width={70} height={70} loading="lazy" /><span>Massage · Entspannung · Wohlbefinden</span></a>
    <div data-ui="footer-links"><a href="/impressum">Impressum</a><a href="/datenschutz">Datenschutz</a><a href="https://www.instagram.com/imt.balanse/" target="_blank" rel="noopener">Instagram ↗</a></div>
    <button data-ui="sound-toggle" type="button" id="sound-toggle" aria-pressed="false"><span aria-hidden="true">♫</span><span id="sound-label">Musik einschalten</span></button>
    <audio id="ambient-audio" src="/media/audio/ambient-loop.mp3" loop preload="none" />
    <p data-ui="copyright">© <span id="year" /> IMT Balance · Hildesheim</p>
  </footer>
  <a data-ui="mobile-booking" href="#buchung">Termin anfragen <span>↗</span></a>
  <dialog data-ui="lightbox" id="lightbox" aria-label="Bild groß ansehen"><button data-ui="lightbox-close" type="button" aria-label="Schließen">×</button><img src="" alt="" id="lightbox-image" /></dialog>
  <svg data-ui="flow-line flow-line--footer" viewBox="0 0 1440 100" preserveAspectRatio="none" aria-hidden="true">
    <path data-ui="wave-base" d="M0 44 C190 75 330 5 545 44 S875 86 1090 45 S1270 22 1440 56" fill="none" stroke="url(#goldFlow)" strokeWidth={2} />
    <path data-ui="wave-glint" d="M0 44 C190 75 330 5 545 44 S875 86 1090 45 S1270 22 1440 56" fill="none" stroke="#fff4d2" strokeWidth={3} />
  </svg>
</PageRoot>
  );
}
