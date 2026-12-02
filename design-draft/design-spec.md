# IMT Balance — design and motion specification

## 1. Visual direction

The new direction is **quiet luxury**, not decorative “gold everywhere”. Gold is reserved for interactive focus, section rhythm and brand recognition. The primary visual weight comes from deep black, espresso brown, warm ivory, real fabric texture and controlled negative space.

### Type system

- Display: Cormorant Garamond, 500/600, italic used selectively.
- Interface and body: Manrope, 400/500/600/700.
- Mobile hero: 56–72 px, line-height 0.88–0.94.
- Section titles: 44–56 px mobile, 64–76 px desktop.
- Body copy: 16 px minimum for final production build.
- Labels: 10–12 px with increased tracking, only for short supporting text.

### Color tokens

| Token | Value | Use |
| --- | --- | --- |
| Obsidian | `#08090A` | Main background |
| Soft black | `#0E1011` | Raised surfaces |
| Espresso | `#1A110C` | Warm depth and alternate sections |
| Ivory | `#F6EFE5` | Primary text |
| Muted ivory | `#C9C0B5` | Secondary text |
| Deep gold | `#946528` | Gradient anchor |
| Gold | `#D9AA55` | Borders and focus |
| Champagne | `#FFE4A3` | Highlights and glints |

### Grid and geometry

- 4-column mobile grid, 20 px outer margin, 16 px gutters.
- 12-column desktop grid, maximum content width 1180 px.
- Base spacing scale: 8 px.
- Mobile glass card radius: 24–32 px.
- Minimum control size: 48 × 48 px.
- Strongest blur is limited to overlays and cards; body text never sits directly on an uncontrolled photo.

## 2. Page architecture

1. Fixed header with compact logo, animated halo and menu control.
2. Full-screen hero with a single coherent studio photograph.
3. Massage cards in a horizontal mobile rail and a four-column desktop grid.
4. About section with editorial portrait and qualification placeholders.
5. Three-step appointment ritual.
6. Atmosphere gallery.
7. Single-open FAQ accordion.
8. Booking form with date, time window, mobile number and success state.
9. Stylised location preview and contact options.
10. Footer with legal placeholders and cookie settings.

## 3. Mobile navigation

- Header height: 72 px including safe-area handling.
- Logo diameter: 48 px; it never becomes the dominant object.
- Burger: three lines morph into an X in 360 ms.
- Overlay: fixed to the viewport and independent of document flow.
- Opening the overlay sets `overflow: hidden` on the body, so the content underneath does not move.
- Menu items enter once per opening with a restrained 50 ms stagger.
- Escape closes the menu; selecting an anchor closes it automatically.

## 4. Hero composition

- Minimum height: `100svh` on mobile and desktop.
- Therapist is naturally integrated into the room, not layered as a visible cutout.
- Desktop uses a wide scene with the therapist around 68% of the width.
- Mobile uses a dedicated 9:16 photograph instead of cropping the desktop asset. The therapist, both hands, table and room remain visible together.
- Massage table occupies the lower part of the frame and stays below the therapist’s upper body.
- Left 38% remains dark and calm for the headline.
- On mobile, the image is cropped around the therapist and table while the text sits in the lower readable zone.
- The hero uses a generated project asset without text or logo, allowing responsive composition in CSS.
- On desktop, the full scene is scaled to 96.5% and aligned to the top so the therapist's head remains inside the viewport; the wider text block may intentionally overlap the darker part of the photograph.

## 4.1 Responsive portrait and headings

- The about portrait follows the source image's natural ratio with a compact `4 / 5` card. Fixed minimum heights and internal padding are avoided, and `object-fit: contain` keeps the complete figure visible without a large empty area above it.
- FAQ headings use a 1.08 line height with extra descender padding, preventing letters such as `g` from being clipped by the section boundary.
- Page and section headings are concise, descriptive and location-aware without repeating the same keyword unnaturally.

## 5. Glass card system

- Three depth layers: translucent border, inner highlight and broad ambient shadow.
- One continuous photorealistic panorama is divided into four coordinated background slices. Together the cards reconstruct the full studio still life.
- Background image opacity: 61% idle, 82% hover/focus/touch selection.
- Image zoom: 1.06 idle and 1.105 active, with a restrained 28 px maximum scroll parallax.
- Content uses a dark lower gradient so text contrast remains stable.
- Cards reveal once per page load; the observer un-registers each card after its first reveal.
- A masked conic gradient rotates around the 2 px card edge. It remains subtle at rest and brightens on hover, keyboard focus or touch selection.

## 6. Motion specification

| Element | Trigger | Motion | Duration | Easing / loop |
| --- | --- | --- | --- | --- |
| Logo halo | Page load | Conic gradient rotation | 12 s | Linear infinite |
| Burger | Tap | Lines morph to X | 360 ms | Luxury ease |
| Menu overlay | Tap | Fade + 12 px vertical settle | 420–550 ms | Ease / luxury ease |
| Hero content | Page load | Fade, 38 px rise, blur clear | 720–820 ms | Luxury ease |
| Gold headline | Continuous | Background-position shimmer | 8 s | Linear infinite |
| Section wave | Continuous | Transparent SVG gradients travel in one direction; the impulse dissolves smoothly at both ends with 16 px / 7 px / 2.8 px glow layers | 12 s | Linear infinite |
| Cards | First viewport entry | Fade, 38 px rise or 44 px side entry | 720–820 ms | Luxury ease |
| Card hover/focus/touch | Interaction | 8 px lift, rotating luminous border, stronger glass and 10.5% image scale | 550–1100 ms | Luxury ease / 9 s border loop |
| Image parallax | Scroll | Background displacement clamped to ±28 px | Per animation frame | Speed .018–.035 |
| FAQ plus | Tap | 45° rotation | 380 ms | Luxury ease |
| FAQ answer | Tap | Grid row 0fr → 1fr | 450 ms | Luxury ease |
| FAQ border | Item open | Conic border rotation | 10 s | Linear infinite |
| Form success | Valid submit | Form replaced by confirmation | 420 ms target | Ease-out |
| Audio | 5.5 s after load, with browser-policy fallback | Volume 0 → 0.5 | 3 s | Linear staged fade |

All non-essential transforms and infinite loops are neutralised when `prefers-reduced-motion: reduce` is active.

## 7. Booking behaviour

- Required fields: massage, date, time window, name, mobile number and consent.
- Submit uses native validation first.
- In the prototype, a valid submission resets the fields, hides the form and reveals a success message.
- Production implementation must connect to a real endpoint before claiming that an SMS was sent.
- Do not place a sensitive medical-history field in the public booking form.
- At desktop widths, the form and location panel use a symmetric two-column grid with equal outer height, radius, border treatment and glass depth.
- The phone number and external map action stay inside the location card below the live map instead of floating as unrelated cards.

## 8. Sound behaviour

Modern browsers may block audible autoplay. The prototype therefore:

1. Preloads the supplied music file and attempts playback 5.5 seconds after page load.
2. Starts at volume 0 and fades to 0.5 over approximately 3 seconds.
3. If the browser blocks autoplay, marks the control as waiting and retries after the next user interaction.
4. Keeps one accessible play/pause control in the desktop header and in the fixed lower mobile position.
5. Uses the same audio element for automatic playback and manual control so the state remains synchronized.

## 9. Content and legal safety

- Experience, education and certificates remain clearly labelled placeholders until verified.
- Prices in the concept are provisional ranges and must be confirmed before publication.
- Avoid unverified medical or therapeutic promises. Use neutral wellness language unless a qualified professional has approved the claims.
- Impressum, Datenschutz, cookie categories, exact address and booking consent text need final legal review.
- The embedded OpenStreetMap currently marks Hildesheim Hauptbahnhof as an explicit example location, not the claimed practice address.

## 10. React handoff

The production version should be decomposed into React TypeScript components and Styled Components:

- `Header` / `FullscreenMenu`
- `Hero`
- `SectionWave`
- `ServiceRail` / `ServiceCard`
- `AboutTherapist`
- `AppointmentRitual`
- `AtmosphereGallery`
- `FaqAccordion`
- `BookingForm` / `BookingSuccess`
- `LocationCard`
- `CookieConsent`
- `SoundControl`

Shared animation variants should be implemented as typed helpers. The one-time reveal observer should disconnect each element after the first intersection.
