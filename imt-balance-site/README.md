# IMT Balance — Website

Responsive German-language landing page for the independent massage practice IMT Balance in Hildesheim. Built with semantic HTML, CSS and vanilla JavaScript; no framework or external font dependency.

## Preview locally

Open `index.html`, or serve the project folder with `python -m http.server 8000` and visit `http://localhost:8000`.

## Included

- Full-height responsive hero with separately animated room, therapist and massage-table layers.
- Massage overview, about section, studio gallery with swipe/drag, auto-advance and lightbox, gift vouchers, price range, appointment request, FAQ, contact and map link.
- Reduced-motion support, responsive mobile booking button, lazy-loaded WebP gallery assets and generated ambient MP3.
- Legal page drafts in `legal/`.

## Before publishing

1. Replace the legal placeholders in `legal/impressum.html` and `legal/datenschutz.html` with the operator's correct details and have the privacy text checked against the real host and data processing.
2. Confirm exact address, service durations, prices, cancellation rules, payment methods, qualifications and certificates. The €50–70 figures and durations are preliminary placeholders.
3. The current appointment form opens Telegram's share dialog with a prepared message. The visitor still chooses the recipient and taps Send; this does not deliver directly to the business account. To route requests to a specific business chat, add a confirmed Telegram username/bot and an appropriate backend or booking integration.
4. The room visuals are generated concept images, not verified photos of the actual premises. Replace them with approved real images before presenting the gallery as documentary photography. Confirm consent to use the owner's portrait.
5. Music is off by default because browsers block audible autoplay. A visitor can turn it on with the sound button; it fades in gently.

## Media and motion

Still images are optimized WebP, not WebM. WebM is a video format; using it for still images would increase complexity and waste bandwidth. Vector decoration is inline SVG/CSS, and the optional ambient loop is MP3. Animations are CSS-based and pause/reduce for visitors who prefer reduced motion.
