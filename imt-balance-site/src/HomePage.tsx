import * as S from "./ReferenceLayout.styled";
import { useSiteBehaviour } from './useSiteBehaviour';
export function HomePage() {
  useSiteBehaviour();
  return <S.PageRoot>
    <S.SkipLink href="#main">Direkt zum Inhalt</S.SkipLink>
    <S.SiteHeader id="top">
      <S.Brand href="#top" aria-label="IMT Balance — Startseite">
        <S.BrandOrbit><img src="/media/images/brand-seal.svg" alt="IMT Balance Logo" width={72} height={72} /></S.BrandOrbit>
        <S.BrandWordmark>IMT <span>BALANCE</span></S.BrandWordmark>
      </S.Brand>
      <S.MenuToggle type="button" aria-expanded="false" aria-controls="main-nav" aria-label="Menü öffnen">
        <span /><span /><span />
      </S.MenuToggle>
      <S.MainNav id="main-nav" aria-label="Hauptnavigation">
        <a href="#angebote">Massagen</a><a href="#ueber-mich">Über mich</a><a href="#praxis">Atmosphäre</a>
        <a href="#preise">Preise</a><a href="#faq">FAQ</a><a href="#kontakt">Kontakt</a>
        <S.ButtonButtonSmallButtonOutline href="#buchung">Termin anfragen</S.ButtonButtonSmallButtonOutline>
      </S.MainNav>
      <S.HeaderWave viewBox="0 0 1440 70" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <linearGradient id="headerGoldFlow" x1={0} x2={1}>
            <stop offset={0} stopColor="#b9873d" />
            <stop offset=".48" stopColor="#fff0bd" />
            <stop offset={1} stopColor="#aa7833" />
          </linearGradient>
        </defs>
        <S.WaveBase d="M0 35 C190 55 320 12 510 33 S830 55 1030 35 S1280 16 1440 38" fill="none" stroke="url(#headerGoldFlow)" strokeWidth={2} />
        <S.WaveGlint d="M0 35 C190 55 320 12 510 33 S830 55 1030 35 S1280 16 1440 38" fill="none" stroke="#fff1c8" strokeWidth={3} />
      </S.HeaderWave>
    </S.SiteHeader>
    <main id="main">
      <S.Hero aria-labelledby="hero-title">
        <S.HeroScene aria-hidden="true">
          <S.HeroSceneLayerHeroSceneRoom viewBox="0 0 1672 941" preserveAspectRatio="xMidYMid slice">
            <image href="/media/images/room-background.webp" width={1672} height={941} />
          </S.HeroSceneLayerHeroSceneRoom>
          <S.HeroVeil />
          <S.HeroSceneLayerHeroSceneOwner viewBox="0 0 1086 1448" preserveAspectRatio="xMidYMid meet">
            <defs>
              <clipPath id="heroOwnerCutout" clipPathUnits="userSpaceOnUse">
                <path d="M0 0H1086V980C1045 1000 1005 1012 965 1008C930 1020 902 1087 875 1175H300C235 1172 160 1150 0 1160Z" />
              </clipPath>
            </defs>
            <image href="/media/images/hero-owner-layer.webp" width={1086} height={1448} clipPath="url(#heroOwnerCutout)" />
          </S.HeroSceneLayerHeroSceneOwner>
          <S.HeroSceneLayerHeroSceneTable viewBox="0 0 1754 897" preserveAspectRatio="xMidYMid meet">
            <image href="/media/images/hero-table-layer.webp" width={1754} height={897} />
          </S.HeroSceneLayerHeroSceneTable>
        </S.HeroScene>
        <S.HeroContent>
          <S.Eyebrow>IMT BALANCE · HILDESHEIM</S.Eyebrow>
          <S.GoldShimmer id="hero-title">Zeit für dich</S.GoldShimmer>
          <S.HeroOrnament aria-hidden="true"><span /><svg viewBox="0 0 48 36">
            <path d="M24 31C15 26 10 18 10 8c8 2 13 7 14 15C25 14 30 9 38 7c0 11-5 19-14 24Zm0-1V12M17 20l7 6m8-8-8 9" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg><span /></S.HeroOrnament>
          <S.HeroLead>Massage, Entspannung &amp; Wohlbefinden in Hildesheim</S.HeroLead>
          <S.HeroCopy>Deine persönliche Auszeit vom Alltag — mit wohltuenden Massagen für Körper, Geist und
            Seele.</S.HeroCopy>
          <S.HeroActions>
            <S.ButtonButtonGold href="#buchung"><S.IconCalendar viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <rect x="3.5" y={5} width={17} height={16} rx={2} stroke="currentColor" strokeWidth="1.6" />
              <path d="M7.5 3.5v3M16.5 3.5v3M4 9.5h16M8 13h2m4 0h2M8 17h2m4 0h2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            </S.IconCalendar> Termin anfragen <span aria-hidden="true">↗</span></S.ButtonButtonGold>
            <S.TextLink href="#angebote">Massagen entdecken <span aria-hidden="true">↓</span></S.TextLink>
          </S.HeroActions>
        </S.HeroContent>
        <S.HeroScrollNote aria-hidden="true"><span /> Entdecke IMT Balance</S.HeroScrollNote>
        <S.FlowLineFlowLineHero viewBox="0 0 1440 100" preserveAspectRatio="none" aria-hidden="true">
          <defs>
            <linearGradient id="goldFlow" x1={0} x2={1}>
              <stop offset={0} stopColor="#8d662d" />
              <stop offset=".45" stopColor="#fff0c4" />
              <stop offset={1} stopColor="#a97833" />
            </linearGradient>
          </defs>
          <S.WaveBase d="M0 50 C220 8 360 95 560 54 S900 5 1080 48 S1280 86 1440 34" fill="none" stroke="url(#goldFlow)" strokeWidth={2} />\n
          <S.WaveGlint d="M0 50 C220 8 360 95 560 54 S900 5 1080 48 S1280 86 1440 34" fill="none" stroke="#fff4d2" strokeWidth={3} />
        </S.FlowLineFlowLineHero>
      </S.Hero>
      <S.SectionServicesSection id="angebote" aria-labelledby="services-title">
        <S.SectionHeadingReveal data-reveal="up">
          <S.EyebrowEyebrowDark>Finde deine Auszeit</S.EyebrowEyebrowDark>
          <S.GoldShimmerH2 id="services-title">Massagen</S.GoldShimmerH2>
          <p>Jede Anwendung beginnt mit einem kurzen Gespräch — damit wir gemeinsam die passende Massage finden.</p>
        </S.SectionHeadingReveal>
        <S.ServiceGrid>
          <S.ServiceCard data-reveal="up"><S.ServiceCardNumber>01</S.ServiceCardNumber><S.ServiceCardImage src="/media/images/service-classic.svg" alt="Ruhe und Erholung in warmem Behandlungsraum" loading="lazy" decoding="async" />
            <S.ServiceCardBody><S.ServiceCardIcon aria-hidden="true">✧</S.ServiceCardIcon>
              <h3>Klassische Massage</h3>
              <S.ServiceCardIntro>Ruhige, fließende Massagegriffe für eine bewusste Pause vom Alltag.</S.ServiceCardIntro>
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
              </dl><S.CardLink href="#buchung">Details &amp; Anfrage <span>↗</span></S.CardLink>
            </S.ServiceCardBody>
          </S.ServiceCard>
          <S.ServiceCard data-reveal="up"><S.ServiceCardNumber>02</S.ServiceCardNumber><S.ServiceCardImage src="/media/images/service-sport.svg" alt="Handtücher und Massageöl für die Sportmassage" loading="lazy" decoding="async" />
            <S.ServiceCardBody><S.ServiceCardIcon aria-hidden="true">⌁</S.ServiceCardIcon>
              <h3>Sportmassage</h3>
              <S.ServiceCardIntro>Eine gezieltere, kräftigere Massage — die Intensität stimmen wir vorher ab.
              </S.ServiceCardIntro>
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
              </dl><S.CardLink href="#buchung">Details &amp; Anfrage <span>↗</span></S.CardLink>
            </S.ServiceCardBody>
          </S.ServiceCard>
          <S.ServiceCard data-reveal="up"><S.ServiceCardNumber>03</S.ServiceCardNumber><S.ServiceCardImage src="/media/images/service-chiro.svg" alt="Warme Steine und weiches Tuch im Massageraum" loading="lazy" decoding="async" />
            <S.ServiceCardBody><S.ServiceCardIcon aria-hidden="true">❋</S.ServiceCardIcon>
              <h3>Chiromassage</h3>
              <S.ServiceCardIntro>Eine manuelle Anwendung mit sanften, individuell abgestimmten Griffen.</S.ServiceCardIntro>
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
              </dl><S.CardLink href="#buchung">Details &amp; Anfrage <span>↗</span></S.CardLink>
            </S.ServiceCardBody>
          </S.ServiceCard>
          <S.ServiceCard data-reveal="up"><S.ServiceCardNumber>04</S.ServiceCardNumber><S.ServiceCardImage src="/media/images/service-anticellulite.svg" alt="Massageöl und Kerzenlicht für eine Massage" loading="lazy" decoding="async" />
            <S.ServiceCardBody><S.ServiceCardIcon aria-hidden="true">◌</S.ServiceCardIcon>
              <h3>Anti-Cellulite-Massage</h3>
              <S.ServiceCardIntro>Eine intensivere Anwendung für ausgewählte Körperbereiche; Wünsche besprechen
                wir vorab.</S.ServiceCardIntro>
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
              </dl><S.CardLink href="#buchung">Details &amp; Anfrage <span>↗</span></S.CardLink>
            </S.ServiceCardBody>
          </S.ServiceCard>
        </S.ServiceGrid>
        <S.FinePrint>Die Preise sind vorläufige Richtwerte. Dauer und endgültiger Preis werden vor der Buchung
          abgestimmt.</S.FinePrint>
      </S.SectionServicesSection>
      <S.AboutSection id="ueber-mich" aria-labelledby="about-title">
        <S.AboutPhoto data-reveal="left"><img src="/media/images/therapist.webp" alt="Die Inhaberin von IMT Balance" width={980} height={1470} loading="lazy" decoding="async" /></S.AboutPhoto>
        <S.AboutContent data-reveal="right">
          <S.Eyebrow>Persönlich. Achtsam. Individuell.</S.Eyebrow>
          <S.GoldShimmerH2 id="about-title">Schön, dass du da bist.</S.GoldShimmerH2>
          <p>Bei IMT Balance stehst du als Mensch im Mittelpunkt. Vor jeder Massage besprechen wir in Ruhe deine Wünsche,
            die passende Anwendung und die gewünschte Intensität.</p>
          <p>Ich freue mich darauf, dich in meiner Praxis in Hildesheim willkommen zu heißen.</p>
          <S.Credentials>
            <div><S.CredentialIcon>✧</S.CredentialIcon><span><b>Erfahrung</b><small>Informationen folgen</small></span>
            </div>
            <div><S.CredentialIcon>◇</S.CredentialIcon><span><b>Ausbildungen</b><small>Details werden
              ergänzt</small></span></div>
            <div><S.CredentialIcon>✳</S.CredentialIcon><span><b>Zertifikate</b><small>Details werden
              ergänzt</small></span></div>
          </S.Credentials><S.ButtonButtonOutline href="#kontakt">Kontakt aufnehmen <span>↗</span></S.ButtonButtonOutline>
        </S.AboutContent>
      </S.AboutSection>
      <S.SectionGallerySection id="praxis" aria-labelledby="gallery-title">
        <S.SectionHeadingReveal data-reveal="up">
          <S.EyebrowEyebrowDark>Ein Ort zum Ankommen</S.EyebrowEyebrowDark>
          <S.GoldShimmerH2 id="gallery-title">Atmosphäre</S.GoldShimmerH2>
          <p>Ein ruhiger Raum, sanftes Licht und Zeit für dich.</p>
        </S.SectionHeadingReveal>
        <S.Gallery aria-label="Einblicke in die Praxis">
          <S.GalleryTrack id="gallery-track" tabIndex={0} aria-label="Bildergalerie. Mit Pfeiltasten oder Wischen wechseln.">
            <S.GalleryItem type="button" data-full="/media/images/studio-gallery.webp" aria-label="Praxisraum mit Massageliege ansehen"><img src="/media/images/studio-gallery.webp" alt="Ruhiger Praxisraum mit vorbereiteter Massageliege" loading="lazy" decoding="async" /><span>Der
              Praxisraum</span></S.GalleryItem>
            <S.GalleryItem type="button" data-full="/media/images/room-background.webp" aria-label="Details im Praxisraum ansehen"><img src="/media/images/room-background.webp" alt="Sanft beleuchtete Regale, Handtücher und Pflanzen" loading="lazy" decoding="async" /><span>Mit Liebe
              vorbereitet</span></S.GalleryItem>
            <S.GalleryItem type="button" data-full="/media/images/therapist.webp" aria-label="Porträt der Inhaberin ansehen"><img src="/media/images/therapist.webp" alt="Die Inhaberin von IMT Balance im Praxislook" loading="lazy" decoding="async" /><span>Deine
              Ansprechpartnerin</span></S.GalleryItem>
          </S.GalleryTrack>
          <S.GalleryControls><S.RoundControl type="button" data-gallery-prev aria-label="Vorheriges Bild">←</S.RoundControl>
            <S.GalleryDots aria-hidden="true"><S.IsActive /><span /><span /></S.GalleryDots>
            <S.RoundControl type="button" data-gallery-next aria-label="Nächstes Bild">→</S.RoundControl>
          </S.GalleryControls>
        </S.Gallery>
        <S.FinePrint>Die gezeigten Praxisbilder sind Gestaltungsmotive. Echte Aufnahmen können später eingesetzt
          werden.</S.FinePrint>
      </S.SectionGallerySection>
      <S.SectionBookingSection id="preise" aria-labelledby="prices-title">
        <S.SectionHeadingReveal data-reveal="up">
          <S.EyebrowEyebrowDark>Deine persönliche Auszeit</S.EyebrowEyebrowDark>
          <S.GoldShimmerH2 id="prices-title">Preise &amp; Termin</S.GoldShimmerH2>
          <p>Wähle deine Massage und sende deinen Terminwunsch — die Bestätigung erfolgt persönlich.</p>
        </S.SectionHeadingReveal>
        <S.BookingLayout id="buchung">
          <S.PricePanel data-reveal="left">
            <h3>Preisübersicht</h3>
            <S.PriceRange>Ca. <strong>50–70 €</strong></S.PriceRange>
            <p>Der genaue Preis richtet sich nach Massageart und Dauer. Alle Details stimmen wir vorab mit dir ab.</p>
            <ul>
              <li>Klassische Massage <span>ca. 50–70 €</span></li>
              <li>Sportmassage <span>ca. 50–70 €</span></li>
              <li>Chiromassage <span>ca. 50–70 €</span></li>
              <li>Anti-Cellulite-Massage <span>ca. 50–70 €</span></li>
            </ul>
            <S.FinePrint>Vorläufige Richtwerte, keine verbindliche Preisliste.</S.FinePrint>
            <S.VoucherNote><b>Geschenkgutschein</b><span>Ein Termin als persönliche Aufmerksamkeit zu
              Geburtstag oder Weihnachten.</span><a href="#buchung" data-select-service="Geschenkgutschein">Gutschein
                anfragen ↗</a></S.VoucherNote>
          </S.PricePanel>
          <S.BookingForm data-reveal="right" id="booking-form">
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
            <S.FormRow>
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
            </S.FormRow>
            <S.FormRow>
              <div><label htmlFor="customer-name">Dein Name</label><input id="customer-name" name="name" autoComplete="name" required /></div>
              <div><label htmlFor="customer-phone">Telefonnummer</label><input id="customer-phone" name="phone" type="tel" autoComplete="tel" required /></div>
            </S.FormRow>
            <label htmlFor="message">Nachricht <S.Optional>(optional)</S.Optional></label><textarea id="message" name="message" rows={3} placeholder="Gibt es etwas, das wir vorab wissen sollten?" defaultValue={""} />
            <S.Consent><input type="checkbox" name="consent" required /><span>Ich stimme zu, dass meine Angaben
              zur Bearbeitung der Terminanfrage über Telegram geteilt werden.</span></S.Consent>
            <S.ButtonButtonGoldButtonSubmit type="submit">Anfrage über Telegram senden
              <span>↗</span></S.ButtonButtonGoldButtonSubmit>
            <S.FormStatus id="form-status" role="status" aria-live="polite">Telegram öffnet sich mit deiner
              vorbereiteten Anfrage. Du kannst sie dort prüfen und senden.</S.FormStatus>
          </S.BookingForm>
        </S.BookingLayout>
      </S.SectionBookingSection>
      <S.FirstVisit id="faq" aria-labelledby="faq-title">
        <S.SectionHeadingSectionHeadingDarkReveal data-reveal="up">
          <S.Eyebrow>Gut zu wissen</S.Eyebrow>
          <S.GoldShimmerH2 id="faq-title">Dein erster Besuch</S.GoldShimmerH2>
          <p>Ein paar Antworten, damit du entspannt ankommen kannst.</p>
        </S.SectionHeadingSectionHeadingDarkReveal>
        <S.FaqList>
          <S.FaqItem data-reveal="up">
            <summary>Wie bereite ich mich auf den Termin vor?</summary>
            <p>Komm möglichst ein paar Minuten früher und teile vor Beginn deine Wünsche oder Fragen mit. Besondere
              gesundheitliche Umstände besprich bitte vorab mit der Masseurin.</p>
          </S.FaqItem>
          <S.FaqItem data-reveal="up">
            <summary>Was ziehe ich an?</summary>
            <p>Du kannst bequeme Kleidung tragen. Für die Massage wird der behandelte Bereich passend vorbereitet und mit
              einem Tuch bedeckt.</p>
          </S.FaqItem>
          <S.FaqItem data-reveal="up">
            <summary>Welche Massage passt zu mir?</summary>
            <p>Wenn du unsicher bist, schreib kurz, was du dir wünschst. Gemeinsam klären wir vor dem Termin, welche
              Anwendung und Intensität passend sind.</p>
          </S.FaqItem>
          <S.FaqItem data-reveal="up">
            <summary>Wie kann ich bezahlen?</summary>
            <p>Die verfügbaren Zahlungsmöglichkeiten werden bei der Terminbestätigung mitgeteilt.</p>
          </S.FaqItem>
          <S.FaqItem data-reveal="up">
            <summary>Wie kann ich einen Termin verschieben?</summary>
            <p>Bitte melde dich so früh wie möglich telefonisch oder über Telegram. Die Absageregeln werden dir bei der
              Buchung mitgeteilt.</p>
          </S.FaqItem>
        </S.FaqList>
      </S.FirstVisit>
      <S.ContactSection id="kontakt" aria-labelledby="contact-title">
        <S.ContactCopy data-reveal="left">
          <S.EyebrowEyebrowDark>Wir freuen uns auf deine Nachricht</S.EyebrowEyebrowDark>
          <S.GoldShimmerH2 id="contact-title">Kontakt &amp; Anfahrt</S.GoldShimmerH2>
          <address><span>⌖</span><span><b>IMT Balance</b><br />Hildesheim, Deutschland<br /><small>Die genaue Adresse erhältst
            du bei der Terminbestätigung.</small></span></address>
          <S.ContactLine><span>◷</span> Termine nach Vereinbarung<br /><S.ContactIndent>Montag–Sonntag
            · 10:00–21:00</S.ContactIndent></S.ContactLine><S.ContactLineA href="tel:+491753591969"><span>☎</span> +49 175 359 19
              69</S.ContactLineA><S.ButtonButtonGold href="#buchung">Termin anfragen <span>↗</span></S.ButtonButtonGold>
        </S.ContactCopy>
        <S.MapCard data-reveal="right" href="https://maps.google.com/?q=Hildesheim" target="_blank" rel="noopener" aria-label="Hildesheim in Google Maps öffnen">
          <S.MapGrid aria-hidden="true"><S.MapRoadMapRoadOne /><S.MapRoadMapRoadTwo /><S.MapRoadMapRoadThree /><S.MapPark /><S.MapPin>⌖</S.MapPin></S.MapGrid><S.MapCaption>Hildesheim
            <small>Route ansehen ↗</small></S.MapCaption>
        </S.MapCard>
      </S.ContactSection>
    </main>
    <S.SiteFooter>
      <S.FooterBrand href="#top"><img src="/media/images/brand-seal.svg" alt="IMT Balance" width={70} height={70} loading="lazy" /><span>Massage · Entspannung · Wohlbefinden</span></S.FooterBrand>
      <S.FooterLinks><a href="/impressum">Impressum</a><a href="/datenschutz">Datenschutz</a><a href="https://www.instagram.com/imt.balanse/" target="_blank" rel="noopener">Instagram ↗</a></S.FooterLinks>
      <S.SoundToggle type="button" id="sound-toggle" aria-pressed="false"><span aria-hidden="true">♫</span><span id="sound-label">Musik einschalten</span></S.SoundToggle>
      <audio id="ambient-audio" src="/media/audio/ambient-loop.mp3" loop preload="none" />
      <S.Copyright>© <span id="year" /> IMT Balance · Hildesheim</S.Copyright>
    </S.SiteFooter>
    <S.MobileBooking href="#buchung">Termin anfragen <span>↗</span></S.MobileBooking>
    <S.Lightbox id="lightbox" aria-label="Bild groß ansehen"><S.LightboxClose type="button" aria-label="Schließen">×</S.LightboxClose><img src="" alt="" id="lightbox-image" /></S.Lightbox>
    <S.FlowLineFlowLineFooter viewBox="0 0 1440 100" preserveAspectRatio="none" aria-hidden="true">
      <S.WaveBase d="M0 44 C190 75 330 5 545 44 S875 86 1090 45 S1270 22 1440 56" fill="none" stroke="url(#goldFlow)" strokeWidth={2} />
      <S.WaveGlint d="M0 44 C190 75 330 5 545 44 S875 86 1090 45 S1270 22 1440 56" fill="none" stroke="#fff4d2" strokeWidth={3} />
    </S.FlowLineFlowLineFooter>
  </S.PageRoot>;
}
