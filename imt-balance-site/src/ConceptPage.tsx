import { DeveloperCredit } from './DeveloperCredit';
import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from 'react';
import { createGlobalStyle } from 'styled-components';

import { BookingForm } from './BookingForm';
import { instagramProfile, serviceGroups, services, whatsapp } from './bookingMessage';

const studioImage = (name: string) => `${import.meta.env.BASE_URL}media/images/studio-${name}.webp`;

const asset0 = studioImage('hero');
const asset1 = studioImage('hero-mobile');
const asset2 = new URL('../../design-draft/assets/lass-den-alltag-einfach-ziehen.mp3', import.meta.url).href;
const asset3 = new URL('../../design-draft/assets/services-panorama-v1.png', import.meta.url).href;
const asset4 = studioImage('room');
const asset5 = studioImage('table');

const ConceptStyle = createGlobalStyle`
:root {
      color-scheme: dark;
      --ink: #08090a;
      --ink-soft: #0e1011;
      --espresso: #1a110c;
      --espresso-2: #2a1b12;
      --ivory: #f6efe5;
      --ivory-muted: #c9c0b5;
      --gold-deep: #946528;
      --gold: #d9aa55;
      --champagne: #ffe4a3;
      --line: rgba(235, 187, 94, .35);
      --glass: rgba(19, 15, 13, .66);
      --glass-light: rgba(255, 242, 216, .09);
      --serif: "Cormorant Garamond", Georgia, serif;
      --sans: "Manrope", system-ui, sans-serif;
      --ease-lux: cubic-bezier(.16, .78, .22, 1);
      --safe-x: max(20px, env(safe-area-inset-left));
    }

    * { box-sizing: border-box; }
    html {
      scroll-behavior: smooth;
      scroll-padding-top: calc(86px + env(safe-area-inset-top, 0px));
      background: var(--ink);
      -webkit-text-size-adjust: 100%;
      text-size-adjust: 100%;
      overflow-x: hidden;
    }
    #root, main { width: 100%; max-width: 100%; min-width: 0; }
    @supports (overflow: clip) { html { overflow-x: clip; } }
    body {
      margin: 0;
      min-width: 0;
      max-width: 100%;
      overflow-x: hidden;
      background:
        radial-gradient(circle at 75% 4%, rgba(154, 96, 29, .13), transparent 28rem),
        linear-gradient(180deg, #090a0b, #0d0b09 40%, #08090a);
      color: var(--ivory);
      font: 400 16px/1.65 var(--sans);
    }
    body[data-menu-open="true"] { overflow: hidden; }
    button, input, select, textarea { font: inherit; }
    button, a { -webkit-tap-highlight-color: transparent; }
    a { color: inherit; }
    img { display: block; max-width: 100%; }
    button { color: inherit; }
    :focus-visible { outline: 2px solid var(--champagne); outline-offset: 4px; }
    .skip { position: fixed; left: 12px; top: -80px; z-index: 999; padding: 10px 16px; background: var(--ivory); color: var(--ink); border-radius: 999px; }
    .skip:focus { top: 12px; }

    .header {
      position: fixed;
      inset: 0 0 auto;
      z-index: 100;
      height: calc(104px + env(safe-area-inset-top, 0px));
      padding: calc(32px + env(safe-area-inset-top, 0px)) max(20px, env(safe-area-inset-right, 0px)) 0 max(20px, env(safe-area-inset-left, 0px));
      display: flex;
      align-items: center;
      justify-content: space-between;
      background: linear-gradient(180deg, rgba(6,7,8,.95), rgba(6,7,8,.72), transparent);
      transition: background .3s ease;
    }
    .offer-bar { position: absolute; inset: env(safe-area-inset-top, 0px) 0 auto; height: 32px; display: grid; place-items: center; background: var(--champagne); color: #20170d; font-size: 13px; font-weight: 700; }
    #massagen, #ueber, #atmosphaere, #faq, #termin { scroll-margin-top: calc(118px + env(safe-area-inset-top, 0px)); }
    .header[data-scrolled="true"] { background: rgba(8,9,10,.94); -webkit-backdrop-filter: blur(14px); backdrop-filter: blur(14px); }
    .brand { display: inline-flex; align-items: center; gap: 10px; text-decoration: none; position: relative; z-index: 2; min-width: 0; }
    .brand-mark {
      --brand-size: 48px;
      display: block;
      width: var(--brand-size);
      height: var(--brand-size);
      min-width: var(--brand-size);
      min-height: var(--brand-size);
      flex: 0 0 var(--brand-size);
      aspect-ratio: 1 / 1;
      border-radius: 50%;
      padding: 3px;
      position: relative;
      background: #070808;
      box-shadow: 0 0 18px rgba(234, 178, 76, .25);
    }
    .brand-mark::before {
      content: "";
      position: absolute;
      inset: -3px;
      border-radius: inherit;
      background: conic-gradient(from 0deg, transparent 0 20%, var(--champagne), var(--gold-deep), transparent 65% 100%);
      z-index: -1;
      animation: orbit 12s linear infinite;
      filter: blur(.3px) drop-shadow(0 0 7px rgba(255, 199, 87, .7));
    }
    .brand-mark img { display: block; width: 100%; height: 100%; aspect-ratio: 1 / 1; object-fit: contain; border-radius: 50%; }
    .brand-copy { display: grid; line-height: 1; letter-spacing: .14em; font-family: var(--serif); color: var(--champagne); }
    .brand-copy small { margin-top: 5px; font: 600 8px/1 var(--sans); letter-spacing: .23em; color: var(--ivory-muted); }
    .header-actions { display: flex; align-items: center; gap: 12px; flex-shrink: 0; }
    .menu-button {
      position: relative;
      z-index: 102;
      width: 48px;
      height: 48px;
      display: grid;
      place-items: center;
      border: 1px solid rgba(234, 186, 91, .55);
      border-radius: 50%;
      background: rgba(15, 13, 11, .72);
      backdrop-filter: blur(14px);
      cursor: pointer;
      box-shadow: inset 0 0 0 1px rgba(255,255,255,.03), 0 0 24px rgba(210, 146, 44, .1);
    }
    .menu-button span { position: absolute; width: 20px; height: 1px; border-radius: 2px; background: linear-gradient(90deg, var(--gold), var(--champagne)); transition: transform .36s var(--ease-lux), opacity .2s ease, top .36s var(--ease-lux); }
    .menu-button span:nth-child(1) { top: 17px; }
    .menu-button span:nth-child(2) { top: 23px; width: 15px; right: 13px; }
    .menu-button span:nth-child(3) { top: 29px; }
    body[data-menu-open="true"] .menu-button span:nth-child(1) { top: 23px; transform: rotate(45deg); }
    body[data-menu-open="true"] .menu-button span:nth-child(2) { opacity: 0; transform: translateX(8px); }
    body[data-menu-open="true"] .menu-button span:nth-child(3) { top: 23px; transform: rotate(-45deg); }

    .menu-overlay {
      position: fixed;
      inset: 0;
      z-index: 99;
      display: grid;
      grid-template-rows: 1fr auto;
      padding: calc(116px + env(safe-area-inset-top, 0px)) 24px max(26px, env(safe-area-inset-bottom));
      background:
        radial-gradient(circle at 80% 18%, rgba(191, 126, 37, .22), transparent 22rem),
        linear-gradient(150deg, rgba(9,10,11,.99), rgba(26,17,12,.98));
      visibility: hidden;
      opacity: 0;
      transform: translateY(-12px);
      transition: opacity .42s ease, transform .55s var(--ease-lux), visibility 0s .55s;
    }
    body[data-menu-open="true"] .menu-overlay { visibility: visible; opacity: 1; transform: none; transition-delay: 0s; }
    .menu-nav { display: grid; align-content: center; gap: 2px; }
    .menu-nav a { position: relative; padding: 12px 0; overflow: hidden; text-decoration: none; font: 500 clamp(40px, 12vw, 64px)/1 var(--serif); letter-spacing: -.025em; color: var(--ivory); transform: translateY(28px); opacity: 0; transition: transform .55s var(--ease-lux), opacity .42s ease, color .25s ease; }
    .menu-nav a span { font: 600 10px/1 var(--sans); color: var(--gold); letter-spacing: .18em; vertical-align: top; margin-right: 12px; }
    .menu-nav a:hover { color: var(--champagne); }
    body[data-menu-open="true"] .menu-nav a { transform: none; opacity: 1; }
    body[data-menu-open="true"] .menu-nav a:nth-child(2) { transition-delay: .05s; }
    body[data-menu-open="true"] .menu-nav a:nth-child(3) { transition-delay: .1s; }
    body[data-menu-open="true"] .menu-nav a:nth-child(4) { transition-delay: .15s; }
    body[data-menu-open="true"] .menu-nav a:nth-child(5) { transition-delay: .2s; }
    .menu-meta { border-top: 1px solid var(--line); padding-top: 20px; display: flex; justify-content: space-between; gap: 16px; color: var(--ivory-muted); font-size: 12px; }

    .hero {
      min-height: 100vh;
      min-height: 100svh;
      position: relative;
      display: grid;
      grid-template-columns: minmax(0,1fr);
      align-items: end;
      isolation: isolate;
      overflow: hidden;
      overflow: clip;
      padding: calc(118px + env(safe-area-inset-top, 0px)) var(--safe-x) 94px;
    }
    .hero-photo { --parallax-y: 0px; position: absolute; inset: 0; z-index: -3; }
    .hero-photo picture, .hero-photo img { display: block; width: 100%; height: 100%; }
    .hero-photo img { object-fit: cover; object-position: center center; }
    .hero-photo::after { content: ""; position: absolute; inset: 0; background: linear-gradient(180deg, rgba(5,6,6,.22), rgba(5,6,6,.05) 34%, rgba(5,6,6,.3) 58%, rgba(5,6,6,.96) 100%), linear-gradient(90deg, rgba(5,6,6,.9), rgba(5,6,6,.16) 82%); }
    .hero-content { width: 100%; min-width: 0; max-width: 570px; position: relative; }
    .eyebrow { display: flex; align-items: center; gap: 10px; margin: 0 0 14px; color: var(--champagne); font: 700 10px/1.3 var(--sans); letter-spacing: .23em; text-transform: uppercase; }
    .eyebrow::before { content: ""; width: 28px; height: 1px; background: linear-gradient(90deg, var(--gold), transparent); box-shadow: 0 0 8px var(--gold); }
    h1, h2, h3, p { margin-top: 0; }
    h1 { margin-bottom: 14px; max-width: 8ch; font: italic 500 clamp(56px, 17vw, 92px)/.87 var(--serif); letter-spacing: -.055em; text-wrap: balance; }
    .gold-text { color: transparent; background: linear-gradient(110deg, #a8702d 0%, #ffe6a3 30%, #c58b36 57%, #fff0bc 76%, #a66c27 100%); background-size: 220% 100%; background-clip: text; -webkit-background-clip: text; animation: shimmer 8s linear infinite; }
    .hero-lead { max-width: 26ch; margin-bottom: 10px; font: italic 500 22px/1.22 var(--serif); color: #fffaf1; }
    .hero-copy { max-width: 34ch; color: var(--ivory-muted); font-size: 14px; }
    .actions { display: flex; align-items: center; flex-wrap: wrap; gap: 14px; margin-top: 24px; }
    .button-primary, .button-secondary {
      min-height: 52px;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 11px;
      padding: 0 22px;
      border-radius: 999px;
      text-decoration: none;
      text-transform: uppercase;
      letter-spacing: .08em;
      font-size: 11px;
      font-weight: 700;
      transition: transform .35s var(--ease-lux), box-shadow .35s ease, background .35s ease;
    }
    .button-primary { border: 1px solid #e8b755; color: #130f0a; background: linear-gradient(110deg, #b47a2c, #f3cf83, #b4772a); background-size: 180% 100%; box-shadow: 0 10px 32px rgba(185, 122, 34, .18), inset 0 1px rgba(255,255,255,.55); }
    .button-primary:hover { transform: translateY(-2px); background-position: 100% 0; box-shadow: 0 14px 40px rgba(209, 147, 48, .3); }
    .button-secondary { border: 1px solid rgba(232,183,85,.42); color: var(--ivory); background: rgba(10,9,8,.4); backdrop-filter: blur(10px); }
    .wave { position: absolute; z-index: 5; left: 0; bottom: -1px; width: 100%; height: 76px; overflow: hidden; pointer-events: none; }
    .wave-header { bottom: -11px; height: 22px; }
    .wave-halo { stroke: #b57c30; stroke-width: 7; opacity: .16; }
    .wave-base { stroke: #b98d45; stroke-width: 1.35; opacity: .85; }
    .wave-impulse-soft { stroke-width: 13; opacity: .42; }
    .wave-impulse-mid { stroke-width: 5; opacity: .28; }
    .wave-impulse-core { stroke-width: 1.8; opacity: 1; }
    .wave-header .wave-base { stroke-width: 1; }
    .wave-header .wave-impulse-core { stroke-width: 1.5; }

    .section { position: relative; padding: 86px 20px; overflow: hidden; overflow: clip; }
    .section-inner { width: 100%; max-width: 1180px; min-width: 0; margin: 0 auto; }
    .section-head { margin-bottom: 34px; }
    .section-kicker { color: var(--gold); font: 700 10px/1.4 var(--sans); letter-spacing: .22em; text-transform: uppercase; }
    h2 { margin-bottom: 12px; font: 500 clamp(44px, 13vw, 76px)/.95 var(--serif); letter-spacing: -.04em; }
    .section-head > p { max-width: 52ch; color: var(--ivory-muted); font-size: 14px; }

    .services { background: linear-gradient(180deg, #0b0c0d, #160f0b 55%, #090a0b); }
    #massagen .section-head h2 { line-height: 1.12; padding-block: .04em .14em; }
    .service-viewport { overflow: clip; touch-action: pan-y pinch-zoom; }
    .service-track { display: grid; grid-auto-flow: column; grid-auto-columns: 100%; padding-block: 10px 24px; }
    .service-controls { display: flex; align-items: center; justify-content: center; gap: 12px; }
    .service-controls button { min-width: 44px; min-height: 44px; padding: 6px 12px; border: 1px solid var(--line); border-radius: 999px; background: var(--ink); color: var(--champagne); cursor: pointer; }
    .service-controls button:disabled { opacity: .4; cursor: default; }
    @media (max-width: 979px) {
      .service-track { transform: translateX(calc(var(--slide-offset) + var(--drag-offset))); transition: transform 1.1s var(--ease-lux); }
      .service-track[data-dragging="true"] { transition: none; user-select: none; }
      .service-track .glass-card { margin-inline: 8px; }
    }
    @media (prefers-reduced-motion: reduce) { .service-track { transition: none; } }
    .glass-card {
      position: relative;
      min-height: 490px;
      overflow: hidden;
      isolation: isolate;
      border: 0;
      border-radius: 28px;
      background: linear-gradient(155deg, rgba(255,255,255,.14), rgba(255,255,255,.035) 25%, rgba(13,10,9,.86) 68%);
      box-shadow: inset 0 1px 0 rgba(255,255,255,.3), inset 0 0 0 7px rgba(255,255,255,.018), inset 0 -28px 48px rgba(0,0,0,.36), 0 25px 74px rgba(0,0,0,.33), 0 0 0 6px rgba(255,255,255,.012);
      backdrop-filter: blur(22px) saturate(118%);
      cursor: pointer;
      transition: transform .55s var(--ease-lux), box-shadow .5s ease;
    }
    .glass-card::before { content: ""; position: absolute; z-index: 4; inset: 0; border-radius: inherit; padding: 2px; background: conic-gradient(from 0deg, transparent 0 35%, rgba(255,226,161,.18) 41%, #fff5d5 47%, #d89c42 53%, transparent 62% 100%); opacity: .42; filter: drop-shadow(0 0 7px rgba(255,215,132,.34)); animation: cardBorderOrbit 9s linear infinite; pointer-events: none; -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0); -webkit-mask-composite: xor; mask-composite: exclude; }
    .glass-card:is(:hover, :focus-visible, [data-active="true"]) { transform: translateY(-8px); box-shadow: inset 0 1px rgba(255,255,255,.38), inset 0 0 0 8px rgba(255,255,255,.025), 0 34px 86px rgba(0,0,0,.42), 0 0 38px rgba(224,158,53,.28); }
    .glass-card:is(:hover, :focus-visible, [data-active="true"])::before { opacity: 1; filter: drop-shadow(0 0 5px #fff1c7) drop-shadow(0 0 15px rgba(255,190,80,.92)) drop-shadow(0 0 29px rgba(210,128,30,.7)); }
    .service-image { --parallax-y: 0px; position: absolute; z-index: 0; inset: -34px -18px; background-image: url('${asset3}'); background-repeat: no-repeat; background-size: 400% 100%; background-position: var(--slice-x, 0%) calc(50% + var(--parallax-y)); opacity: .61; filter: saturate(.76) contrast(1.06) brightness(.76); transform: scale(1.06); transition: transform 1.1s var(--ease-lux), opacity .55s ease, filter .55s ease; will-change: background-position; }
    .glass-card:is(:hover, :focus-visible, [data-active="true"]) .service-image { transform: scale(1.105); opacity: .82; filter: saturate(.88) contrast(1.07) brightness(.86); }
    .glass-card::after { content: ""; position: absolute; z-index: 0; inset: 0; background: linear-gradient(180deg, rgba(8,8,7,.04), rgba(8,8,7,.23) 34%, rgba(8,8,7,.95) 72%, rgba(5,5,5,.99)); pointer-events: none; }
    .service-content { position: absolute; z-index: 2; inset: auto 0 0; padding: 26px; }
    .service-content h3 { margin-bottom: 8px; font: 500 30px/1 var(--serif); }
    .service-content:has(.service-prices) { background: linear-gradient(transparent, rgba(5,5,5,.9) 22%); padding-top: 40px; }
    .service-prices { margin: 14px 0 0; }
    .service-prices > div { padding: 8px 0; border-top: 1px solid rgba(230,189,111,.25); }
    .service-prices dt { font-size: 14px; }
    .service-prices dd { margin: 3px 0 0; color: var(--champagne); font-size: 13px; }
    .loyalty-note { text-align: center; color: var(--champagne); }

    .about { background: #090a0b; }
    .about-grid { display: grid; gap: 28px; }
    .portrait-card { min-height: 0; aspect-ratio: 4 / 5; position: relative; overflow: hidden; border-radius: 32px 32px 96px 32px; border: 1px solid rgba(235,187,94,.32); background: var(--espresso); }
    .portrait-card img { width: 100%; height: 100%; position: absolute; inset: 0; object-fit: contain; object-position: center center; filter: saturate(.88) contrast(1.02) drop-shadow(0 18px 30px rgba(0,0,0,.4)); }
    .portrait-card::after { content: ""; position: absolute; inset: 0; background: linear-gradient(180deg, transparent 45%, rgba(7,8,8,.9)); }
    .portrait-caption { position: absolute; z-index: 2; left: 22px; right: 22px; bottom: 20px; display: flex; justify-content: space-between; align-items: end; gap: 12px; }
    .portrait-caption strong { font: 500 28px/1 var(--serif); }
    .portrait-caption span { color: var(--champagne); font-size: 10px; letter-spacing: .12em; text-transform: uppercase; }
    .about-copy > p { color: var(--ivory-muted); }
    .credentials { display: grid; gap: 10px; margin: 26px 0; }
    .credential { display: grid; grid-template-columns: 42px 1fr auto; align-items: center; gap: 12px; min-height: 68px; padding: 10px 14px; border: 1px solid rgba(235,187,94,.2); border-radius: 18px; background: rgba(255,255,255,.035); }
    .credential i { width: 40px; height: 40px; display: grid; place-items: center; border-radius: 50%; background: rgba(216,170,85,.1); color: var(--champagne); font-style: normal; }
    .credential b { display: block; font-size: 13px; }
    .credential small { color: var(--ivory-muted); }
    .credential em { color: var(--gold); font: 500 26px/1 var(--serif); }

    .ritual { background: radial-gradient(circle at 0 40%, rgba(151,93,27,.18), transparent 30rem), #110d0b; }
    .ritual-grid { display: grid; gap: 16px; }
    .ritual-visual { position: relative; min-height: 0; aspect-ratio: 16 / 10; border-radius: 32px; overflow: hidden; border: 1px solid rgba(235,187,94,.25); background: #17110e; }
    .ritual-visual img { width: 100%; height: 100%; object-fit: cover; object-position: center; opacity: .88; filter: saturate(.82) contrast(1.02); }
    .ritual-visual::after { content: ""; position: absolute; inset: 0; background: linear-gradient(180deg, transparent 48%, rgba(9,8,8,.88)); }
    .ritual-note { position: absolute; z-index: 2; left: 20px; right: 20px; bottom: 18px; color: var(--ivory-muted); font-size: 12px; }
    .steps { display: grid; gap: 12px; }
    .step { padding: 20px; border: 1px solid rgba(235,187,94,.2); border-radius: 22px; background: rgba(255,255,255,.035); }
    .step strong { display: flex; gap: 12px; align-items: center; margin-bottom: 6px; font-family: var(--serif); font-size: 23px; font-weight: 500; }
    .step strong span { color: var(--gold); font: 700 10px/1 var(--sans); }
    .step p { margin: 0; color: var(--ivory-muted); font-size: 13px; }

    .gallery { background: #090a0b; }
    .gallery-grid { display: grid; grid-template-columns: 1fr 1fr; grid-auto-rows: 190px; gap: 10px; }
    .gallery-grid figure { margin: 0; position: relative; overflow: hidden; border-radius: 22px; border: 1px solid rgba(235,187,94,.18); }
    .gallery-grid figure:first-child { grid-column: 1 / -1; grid-row: span 2; }
    .gallery-grid img { --parallax-y: 0px; width: 100%; height: calc(100% + 54px); margin-top: -27px; object-fit: cover; filter: saturate(.82); transform: translate3d(0, var(--parallax-y), 0) scale(1.04); transition: transform 1s var(--ease-lux); will-change: transform; }
    .gallery-grid figure:hover img { transform: translate3d(0, var(--parallax-y), 0) scale(1.09); }
    .gallery-grid figcaption { position: absolute; inset: auto 12px 12px; font-size: 10px; letter-spacing: .12em; text-transform: uppercase; text-shadow: 0 2px 12px #000; }

    .faq { background: linear-gradient(180deg, #12100e, #08090a); }
    #faq .section-head h2 { line-height: 1.08; padding-block: .04em .12em; overflow: visible; }
    .faq-list { display: grid; gap: 10px; }
    .faq-item { position: relative; border-radius: 22px; padding: 1px; overflow: hidden; background: rgba(235,187,94,.24); }
    .faq-item::before { content: ""; position: absolute; inset: -80%; background: conic-gradient(transparent 0 40%, var(--champagne) 48%, var(--gold) 53%, transparent 62%); opacity: 0; animation: orbit 10s linear infinite; }
    .faq-item[data-open="true"]::before { opacity: 1; }
    .faq-shell { position: relative; border-radius: 21px; background: rgba(18,16,14,.9); backdrop-filter: blur(14px); }
    .faq-question { width: 100%; min-height: 72px; border: 0; padding: 16px 18px; display: grid; grid-template-columns: 1fr 36px; gap: 16px; align-items: center; text-align: left; background: transparent; cursor: pointer; }
    .faq-question span:first-child { font: 500 20px/1.15 var(--serif); }
    .plus { width: 34px; height: 34px; padding: 0; display: flex; align-items: center; justify-content: center; justify-self: center; align-self: center; flex-shrink: 0; border-radius: 50%; border: 1px solid rgba(235,187,94,.4); color: var(--champagne); line-height: 0; transition: background .3s ease; }
    .plus svg { display: block; width: 16px; height: 16px; flex: 0 0 16px; transform-origin: 50% 50%; transition: transform .38s var(--ease-lux); }
    .faq-item[data-open="true"] .plus { background: rgba(217,170,85,.12); }
    .faq-item[data-open="true"] .plus svg { transform: rotate(45deg); }
    .faq-answer { display: grid; grid-template-rows: 0fr; transition: grid-template-rows .45s var(--ease-lux); }
    .faq-item[data-open="true"] .faq-answer { grid-template-rows: 1fr; }
    .faq-answer > div { overflow: hidden; }
    .faq-answer p { margin: 0; padding: 0 18px 20px; color: var(--ivory-muted); font-size: 13px; }

    .booking { background: radial-gradient(circle at 100% 0, rgba(197,134,39,.2), transparent 28rem), #0a0a0a; }
    .booking-grid { display: grid; gap: 16px; }
    .booking-card { padding: 22px; border: 1px solid rgba(235,187,94,.27); border-radius: 28px; background: linear-gradient(150deg, rgba(255,255,255,.08), rgba(255,255,255,.025)); backdrop-filter: blur(18px); box-shadow: inset 0 1px rgba(255,255,255,.12), 0 24px 70px rgba(0,0,0,.3); }
    .booking-card h3 { font: 500 30px/1 var(--serif); }
    .form-grid { display: grid; gap: 14px; }
    .field { display: grid; gap: 6px; }
    .field label { color: var(--ivory-muted); font-size: 10px; letter-spacing: .09em; text-transform: uppercase; }
    .field input, .field select, .field textarea { width: 100%; min-height: 50px; border: 1px solid rgba(235,187,94,.25); border-radius: 15px; padding: 12px 14px; color: var(--ivory); background: rgba(5,6,6,.45); }
    .field textarea { min-height: 100px; resize: vertical; }
    .consent { display: flex; gap: 10px; color: var(--ivory-muted); font-size: 11px; }
    .consent input { accent-color: var(--gold); }
    .submit { width: 100%; border: 0; cursor: pointer; }
    .form-grid p { margin: 0; color: var(--ivory-muted); font-size: 13px; }
    .facade-gallery { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 10px; margin-top: 10px; }
    .facade-gallery figure { margin: 0; overflow: hidden; border-radius: 18px; }
    .facade-gallery img { display: block; width: 100%; aspect-ratio: 3 / 4; object-fit: cover; }
    .entrance-details p { margin: 6px 0 14px; color: var(--ivory-muted); font-size: 14px; }
    .contact-card { display: grid; gap: 16px; }
    .map { min-height: 320px; position: relative; overflow: hidden; border-radius: 28px; border: 1px solid rgba(235,187,94,.35); background: #d9d1c1; color: #2c231a; box-shadow: inset 0 1px rgba(255,255,255,.35), 0 20px 60px rgba(0,0,0,.25); }
    .map iframe { position: absolute; inset: 0; width: 100%; height: 100%; border: 0; filter: sepia(.18) saturate(.78) contrast(.96); }
    .map img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: center 45%; }
    .map-toggle { position: absolute; bottom: 14px; left: 14px; cursor: pointer; }
    .contact-details { display: grid; gap: 10px; }
    .contact-details a { min-height: 60px; padding: 14px 16px; display: flex; align-items: center; justify-content: space-between; border: 1px solid rgba(235,187,94,.2); border-radius: 18px; text-decoration: none; background: rgba(255,255,255,.03); }
    .contact-details small { color: var(--ivory-muted); }

    footer { padding: 34px 20px 100px; border-top: 1px solid rgba(235,187,94,.18); color: var(--ivory-muted); font-size: 12px; }
    .footer-inner { width: min(1180px, 100%); margin: auto; display: grid; gap: 22px; }
    .footer-links { display: flex; flex-wrap: wrap; gap: 18px; }

    .sound-toggle { position: fixed; z-index: 102; right: max(16px, env(safe-area-inset-right, 0px)); bottom: max(16px, env(safe-area-inset-bottom, 0px)); width: 48px; height: 48px; display: grid; place-items: center; padding: 0; line-height: 1; overflow: hidden; border: 1px solid rgba(235,187,94,.42); border-radius: 50%; background: rgba(8,9,10,.78); color: var(--champagne); -webkit-backdrop-filter: blur(16px); backdrop-filter: blur(16px); cursor: pointer; box-shadow: 0 0 24px rgba(209,147,48,.12); transition: border-color .3s ease, box-shadow .3s ease, transform .3s var(--ease-lux); }
    .sound-toggle:hover { transform: translateY(-2px); border-color: rgba(255,228,163,.78); }
    .sound-toggle::after { content: ""; position: absolute; width: 1px; height: 23px; border-radius: 99px; background: var(--champagne); box-shadow: 0 0 7px rgba(255,218,139,.6); transform: rotate(-42deg) scaleY(1); transition: transform .32s var(--ease-lux), opacity .25s ease; }
    .sound-toggle[aria-pressed="true"] { border-color: rgba(255,228,163,.78); box-shadow: 0 0 16px rgba(255,214,124,.28), inset 0 0 16px rgba(210,146,44,.1); }
    .sound-toggle[aria-pressed="true"]::after { opacity: 0; transform: rotate(-42deg) scaleY(0); }
    .sound-toggle[data-blocked="true"] { animation: soundPrompt 1.8s ease-in-out infinite; }
    .cookie { position: fixed; z-index: 120; left: 12px; right: 12px; bottom: max(12px, env(safe-area-inset-bottom)); padding: 16px; border: 1px solid rgba(235,187,94,.4); border-radius: 22px; background: rgba(15,13,11,.94); backdrop-filter: blur(20px); box-shadow: 0 24px 80px #0008; transition: transform .45s var(--ease-lux), opacity .35s ease; }
    .cookie[data-hidden="true"] { transform: translateY(120%); opacity: 0; pointer-events: none; }
    .cookie p { margin-bottom: 12px; color: var(--ivory-muted); font-size: 11px; }
    .cookie-actions { display: flex; gap: 8px; }
    .cookie button { flex: 1; min-height: 44px; border-radius: 999px; border: 1px solid rgba(235,187,94,.4); background: transparent; cursor: pointer; font-size: 11px; }
    .cookie button:first-child { background: linear-gradient(110deg, #b47a2c, #efca7e); color: #14100b; border: 0; font-weight: 700; }

    [data-reveal] { opacity: 0; transform: translate3d(0,38px,0); filter: blur(8px); transition: opacity .72s ease, transform .82s var(--ease-lux), filter .68s ease; }
    [data-reveal="left"] { transform: translate3d(-44px,18px,0); }
    [data-reveal="right"] { transform: translate3d(44px,18px,0); }
    [data-reveal].is-visible { opacity: 1; transform: none; filter: none; }

    @keyframes orbit { to { transform: rotate(1turn); } }
    @keyframes shimmer { to { background-position: -220% 0; } }
    @keyframes cardBorderOrbit { to { transform: rotate(1turn); } }
    @keyframes soundPrompt { 50% { box-shadow: 0 0 28px rgba(255,201,97,.42); } }

    @media (min-width: 720px) {
      .hero { padding-inline: 8vw; }
      .section { padding: 120px 6vw; }
      .about-grid, .booking-grid, .contact-card { grid-template-columns: 1fr 1fr; align-items: center; }
      .ritual-grid { grid-template-columns: 1.1fr .9fr; }
      .ritual-visual { min-height: 410px; aspect-ratio: auto; }
      .gallery-grid { grid-template-columns: 1.4fr 1fr 1fr; grid-auto-rows: 230px; }
      .gallery-grid figure:first-child { grid-column: auto; grid-row: span 2; }
      .form-grid { grid-template-columns: 1fr 1fr; }
      .field-wide, .consent, .submit { grid-column: 1 / -1; }
    }

    @media (min-width: 980px) {
      .header { height: calc(118px + env(safe-area-inset-top, 0px)); padding-inline: 5vw; }
      .brand-mark { --brand-size: 58px; }
      .menu-button { display: none; }
      .desktop-nav { display: flex !important; align-items: center; gap: clamp(20px, 2.8vw, 46px); }
      .desktop-nav a { color: var(--ivory-muted); text-decoration: none; font: 500 14px/1 var(--sans); transition: color .25s ease; }
      .desktop-nav a:hover { color: var(--champagne); }
      .desktop-nav .button-secondary { min-height: 44px; color: var(--champagne); }
      .hero { min-height: 100svh; align-items: center; padding: 150px 7vw 110px; }
      .hero-photo { inset: 0; background: #070808; transform: none; }
      .hero-photo picture { display: block; }
      .hero-photo img { object-fit: contain; object-position: center top; transform: scale(.965); transform-origin: center top; }
      .hero-photo::after { background: linear-gradient(90deg, rgba(4,5,5,.9) 0%, rgba(4,5,5,.57) 29%, transparent 58%), linear-gradient(180deg, rgba(4,5,5,.1), rgba(4,5,5,.16) 75%, rgba(4,5,5,.82)); }
      .hero-content { max-width: 720px; margin-top: 6vh; margin-left: clamp(0px, 1.6vw, 28px); }
      h1 { max-width: 10ch; font-size: clamp(84px, 6.4vw, 122px); }
      .hero-lead { max-width: 31ch; font-size: 25px; }
      .hero-copy { max-width: 40ch; font-size: 17px; }
      .service-viewport { overflow: visible; touch-action: auto; }
      .service-track { grid-auto-flow: initial; grid-template-columns: repeat(4, minmax(0,1fr)); gap: 16px; }
      .service-controls { display: none; }
      .service-content { padding-inline: clamp(14px, 1.6vw, 26px); }
      .glass-card { min-height: 520px; }
      .about-grid { grid-template-columns: .82fr 1.18fr; gap: 7vw; }
      .faq-list { width: min(820px, 100%); margin: 0 auto; }
      .booking-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); align-items: stretch; gap: 28px; }
      .booking-card, .contact-card { min-height: 560px; height: 100%; }
      .contact-card { grid-template-columns: 1fr; grid-template-rows: minmax(0, 1fr) auto; align-items: stretch; gap: 14px; padding: 22px; border: 1px solid rgba(235,187,94,.27); border-radius: 28px; background: linear-gradient(150deg, rgba(255,255,255,.08), rgba(255,255,255,.025)); backdrop-filter: blur(18px); box-shadow: inset 0 1px rgba(255,255,255,.12), 0 24px 70px rgba(0,0,0,.3); }
      .contact-card .map { min-height: 320px; height: 100%; border-radius: 20px; box-shadow: inset 0 1px rgba(255,255,255,.35); }
      .contact-details { grid-template-columns: repeat(2, minmax(0, 1fr)); }
      .contact-details a { min-height: 84px; }
      .footer-inner { grid-template-columns: 1fr auto; align-items: center; }
    }
    .desktop-nav { display: none; }

    /* Intrinsic sizing fixes: grid tracks must be able to shrink below long German words and native form controls. */
    .about-grid, .booking-grid, .contact-card, .ritual-grid, .form-grid, .credentials, .steps, .faq-list, .footer-inner { min-width: 0; }
    .about-grid > *, .booking-grid > *, .contact-card > *, .ritual-grid > *, .form-grid > *, .credential > *, .gallery-grid > *, .faq-question > * { min-width: 0; }
    .about-grid, .booking-grid, .contact-card, .ritual-grid, .form-grid, .credentials, .steps, .faq-list, .footer-inner { grid-template-columns: minmax(0,1fr); }
    .credential { grid-template-columns: 42px minmax(0,1fr) auto; }
    .faq-question { grid-template-columns: minmax(0,1fr) 36px; }
    h1, h2, h3, .credential span, .contact-details a span, .faq-question span:first-child { overflow-wrap: break-word; overflow-wrap: anywhere; word-break: normal; }
    h2 { -webkit-hyphens: auto; hyphens: auto; }
    .field input, .field select, .field textarea { min-width: 0; max-width: 100%; }
    .service-track { min-width: 0; max-width: 100%; }
    .gallery-grid { grid-template-columns: repeat(2,minmax(0,1fr)); }
    .button-primary, .button-secondary { max-width: 100%; text-align: center; white-space: normal; }
    .menu-button { flex: 0 0 48px; }
    @media (max-width: 719px) {
      h2 { font-size: clamp(38px, 11vw, 62px); line-height: 1.04; }
      .about-copy h2 { font-size: clamp(34px, 10.5vw, 56px); }
      .portrait-card { margin: 0; }
      .credential { padding-inline: 12px; gap: 10px; }
      .brand-copy { font-size: clamp(13px, 4vw, 16px); }
      .brand-copy small { letter-spacing: .15em; }
      [data-reveal="left"]:not(.is-visible), [data-reveal="right"]:not(.is-visible) { transform: translate3d(0,24px,0); }
      .field input, .field select, .field textarea { font-size: 16px; }
      .field input[type="date"] { -webkit-appearance: none; appearance: none; }
      .cookie-actions { flex-wrap: wrap; }
      .cookie button { flex-basis: 110px; }
    }
    @media (min-width: 720px) {
      .about-grid, .booking-grid, .contact-card, .form-grid { grid-template-columns: repeat(2,minmax(0,1fr)); }
      .ritual-grid { grid-template-columns: minmax(0,1.1fr) minmax(0,.9fr); }
      .gallery-grid { grid-template-columns: minmax(0,1.4fr) repeat(2,minmax(0,1fr)); }
    }
    @media (min-width: 980px) {
      .about-grid { grid-template-columns: minmax(0,.82fr) minmax(0,1.18fr); }
      .contact-card { grid-template-columns: minmax(0,1fr); }
      .footer-inner { grid-template-columns: minmax(0,1fr) auto; }
    }

    @media (prefers-reduced-motion: reduce) {
      *, *::before, *::after { scroll-behavior: auto !important; animation-duration: .001ms !important; animation-iteration-count: 1 !important; transition-duration: .001ms !important; }
      [data-reveal] { opacity: 1; transform: none; filter: none; }
      .wave-impulse-soft, .wave-impulse-mid, .wave-impulse-core { opacity: 0; }
    }
`;

function Header() {
  return (
    <header className="header">
    <a className="offer-bar" href="#termin">15 % Rabatt auf die erste Massage</a>
    <a className="brand" href="#top" aria-label="IMT Balance Startseite">
      <span className="brand-mark"><img src="/media/images/brand-seal.svg" alt="" /></span>
      <span className="brand-copy">IMT BALANCE<small>MASSAGE · HILDESHEIM</small></span>
    </a>
    <div className="header-actions">
      <nav className="desktop-nav" aria-label="Hauptnavigation">
        <a href="#massagen">Massagen</a><a href="#ueber">Über mich</a><a href="#atmosphaere">Atmosphäre</a><a href="#faq">FAQ</a><a className="button-secondary" href="#termin">Termin anfragen</a>
      </nav>
      <button className="menu-button" type="button" aria-label="Menü öffnen" aria-expanded="false" aria-controls="menu"><span></span><span></span><span></span></button>
    </div>
    <SectionWave id="header" d="M0 45 H1440" header />
  </header>
  );
}

function FullscreenMenu() {
  return (
    <div className="menu-overlay" id="menu" aria-hidden="true" inert>
    <nav className="menu-nav" aria-label="Mobile Navigation">
      <a href="#massagen"><span>01</span>Massagen</a>
      <a href="#ueber"><span>02</span>Über mich</a>
      <a href="#atmosphaere"><span>03</span>Atmosphäre</a>
      <a href="#faq"><span>04</span>FAQ</a>
      <a href="#termin"><span>05</span>Termin</a>
    </nav>
    <div className="menu-meta"><span>Hildesheim</span><span>Mo–So · 10–21 Uhr</span></div>
  </div>
  );
}

function SectionWave({ id, d, header = false }: { id: string; d: string; header?: boolean }) {
  const pulse = 'wave-pulse-' + id;
  const glow = 'wave-glow-' + id;
  return (
    <svg className={header ? 'wave wave-header' : 'wave'} viewBox="0 0 1440 90" preserveAspectRatio="none" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={pulse} data-wave-gradient="" gradientUnits="userSpaceOnUse" x1="-560" y1="0" x2="0" y2="0" spreadMethod="pad">
          <stop offset="0" stopColor="#d88720" stopOpacity="0" />
          <stop offset=".14" stopColor="#d88720" stopOpacity=".025" />
          <stop offset=".30" stopColor="#e9a43e" stopOpacity=".18" />
          <stop offset=".43" stopColor="#ffd98c" stopOpacity=".67" />
          <stop offset=".50" stopColor="#fff5d5" stopOpacity="1" />
          <stop offset=".57" stopColor="#ffd98c" stopOpacity=".67" />
          <stop offset=".70" stopColor="#e9a43e" stopOpacity=".18" />
          <stop offset=".86" stopColor="#d88720" stopOpacity=".025" />
          <stop offset="1" stopColor="#d88720" stopOpacity="0" />
        </linearGradient>
        <filter id={glow} filterUnits="userSpaceOnUse" x="-80" y="-80" width="1600" height="250" colorInterpolationFilters="sRGB">
          <feGaussianBlur stdDeviation="7" />
        </filter>
      </defs>
      <path className="wave-halo" d={d} fill="none" vectorEffect="non-scaling-stroke" filter={'url(#' + glow + ')'} />
      <path className="wave-base" d={d} fill="none" vectorEffect="non-scaling-stroke" />
      <path className="wave-impulse-soft" d={d} fill="none" vectorEffect="non-scaling-stroke" stroke={'url(#' + pulse + ')'} filter={'url(#' + glow + ')'} />
      <path className="wave-impulse-mid" d={d} fill="none" vectorEffect="non-scaling-stroke" stroke={'url(#' + pulse + ')'} filter={'url(#' + glow + ')'} />
      <path className="wave-impulse-core" d={d} fill="none" vectorEffect="non-scaling-stroke" stroke={'url(#' + pulse + ')'} />
    </svg>
  );
}

function Hero() {
  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <div className="hero-photo" data-parallax="" data-parallax-speed=".018"><picture><source media="(max-width: 720px)" srcSet={asset1}/><img src={asset0} alt="Therapeutin vollständig sichtbar an einer vorbereiteten Massageliege in einem warm beleuchteten Studio" /></picture></div>
      <div className="hero-content" data-reveal="">
        <p className="eyebrow">IMT Balance · Massage in Hildesheim</p>
        <h1 className="gold-text" id="hero-title">Zeit für dich.</h1>
        <p className="hero-lead">Ein ruhiger Ort für Massage, Regeneration und neues Wohlbefinden.</p>
        <p className="hero-copy">Persönlich abgestimmte Anwendungen in einer Atmosphäre, in der du ankommen und loslassen kannst.</p>
        <div className="actions"><a className="button-primary" href="#termin">Termin anfragen <span>↗</span></a><a className="button-secondary" href="#massagen">Massagen entdecken</a></div>
      </div>
      <SectionWave id="hero" d="M0 42C180 8 330 78 520 45S850 12 1035 48s250 18 405-7" />
    </section>
  );
}

const lastService = serviceGroups.length - 1;

function ServiceRail() {
  const viewport = useRef<HTMLDivElement>(null);
  const pointer = useRef<{ id: number; x: number } | null>(null);
  const direction = useRef(1);
  const [slide, setSlide] = useState(0);
  const [drag, setDrag] = useState<number | null>(null);
  const [paused, setPaused] = useState(false);
  const [mobile, setMobile] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const mobileQuery = window.matchMedia('(max-width: 979px)');
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => {
      setMobile(mobileQuery.matches);
      setReducedMotion(motionQuery.matches);
    };
    update();
    mobileQuery.addEventListener('change', update);
    motionQuery.addEventListener('change', update);
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    observer.observe(viewport.current!);
    return () => {
      mobileQuery.removeEventListener('change', update);
      motionQuery.removeEventListener('change', update);
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!mobile || reducedMotion || !visible || paused || drag !== null) return;
    const timeout = window.setTimeout(() => {
      if (slide === 0) direction.current = 1;
      if (slide === lastService) direction.current = -1;
      setSlide(slide + direction.current);
    }, 6500);
    return () => window.clearTimeout(timeout);
  }, [mobile, reducedMotion, visible, paused, drag, slide]);

  function beginDrag(event: PointerEvent<HTMLDivElement>) {
    if (!mobile || !event.isPrimary || event.button !== 0) return;
    pointer.current = { id: event.pointerId, x: event.clientX };
    event.currentTarget.setPointerCapture(event.pointerId);
    setDrag(0);
  }

  function moveDrag(event: PointerEvent<HTMLDivElement>) {
    if (pointer.current?.id !== event.pointerId) return;
    const offset = event.clientX - pointer.current.x;
    const atEdge = (slide === 0 && offset > 0) || (slide === lastService && offset < 0);
    const width = event.currentTarget.clientWidth;
    setDrag(atEdge ? offset * .2 : Math.max(-width, Math.min(width, offset)));
  }

  function endDrag(event: PointerEvent<HTMLDivElement>) {
    if (pointer.current?.id !== event.pointerId) return;
    const offset = event.clientX - pointer.current.x;
    pointer.current = null;
    setDrag(null);
    if (event.type === 'pointerup' && Math.abs(offset) >= 48) {
      setSlide(Math.max(0, Math.min(lastService, slide + (offset < 0 ? 1 : -1))));
    }
  }

  return (
    <section className="section services" id="massagen">
      <div className="section-inner">
        <header className="section-head" data-reveal=""><h2 className="gold-text">Massagen &amp; Preise</h2></header>
        <div className="service-viewport" ref={viewport} onPointerDown={beginDrag}
          onPointerMove={moveDrag} onPointerUp={endDrag} onPointerCancel={endDrag} onLostPointerCapture={endDrag}>
          <div className="service-track" id="service-slides" data-dragging={drag !== null}
            style={{ '--slide-offset': `${slide * -100}%`, '--drag-offset': `${drag ?? 0}px` } as CSSProperties}>
          {serviceGroups.map((group, index) => (
            <article key={group.title} className="glass-card" inert={mobile && slide !== index} tabIndex={mobile ? undefined : 0} data-active="false">
              <div className="service-image" data-parallax="" data-parallax-speed=".03" style={{ '--slice-x': `${index * 100 / 3}%` } as CSSProperties} aria-hidden="true" />
              <div className="service-content">
                <h3>{group.title.replace('körpermassagen', 'körper\u00admassagen')}</h3>
                <dl className="service-prices">
                  {group.ids.map(id => {
                    const service = services[id];
                    return <div key={id}><dt>{service.de}</dt><dd>{service.minutes} Min. · {service.price} €</dd></div>;
                  })}
                </dl>
              </div>
            </article>
          ))}
          </div>
        </div>
        <div className="service-controls">
          <button type="button" aria-label="Vorherige Karte" aria-controls="service-slides" disabled={slide === 0} onClick={() => setSlide(slide - 1)}>‹</button>
          <span aria-label={`Karte ${slide + 1} von ${serviceGroups.length}`}>{slide + 1} / {serviceGroups.length}</span>
          <button type="button" aria-label="Nächste Karte" aria-controls="service-slides" disabled={slide === lastService} onClick={() => setSlide(slide + 1)}>›</button>
          {!reducedMotion && <button type="button" onClick={() => setPaused(!paused)}>{paused ? 'Abspielen' : 'Pause'}</button>}
        </div>
        <p className="loyalty-note"><strong>Treuebonus</strong> · Jede 10. Massage ist gratis. Der Bonus gilt für alle Massagearten.</p>
      </div>
      <SectionWave id="services" d="M0 52C230 5 390 88 590 48s320-30 490 5 235 16 360-8" />
    </section>
  );
}

function AboutTherapist() {
  return (
    <section className="section about" id="ueber">
      <div className="section-inner about-grid">
        <figure className="portrait-card" data-reveal="left"><img src={studioImage('portrait')} alt="Inhaberin von IMT Balance an der Massageliege" loading="lazy" decoding="async"/><figcaption className="portrait-caption"><strong>Persönlich für dich da.</strong><span>IMT Balance</span></figcaption></figure>
        <div className="about-copy" data-reveal="right"><p className="section-kicker">Über mich</p><h2 className="gold-text">Persönliche Massage&shy;begleitung in Hildesheim</h2><p>Jede Massage beginnt mit einem kurzen Gespräch. So entsteht eine Anwendung, die sich an deinen Wünschen, deiner bevorzugten Intensität und deinem persönlichen Wohlbefinden orientiert.</p><div className="credentials"><div className="credential"><i>✦</i><span><b>Persönlicher Ansatz</b><small>Zeit für ein ruhiges Vorgespräch</small></span><em>01</em></div><div className="credential"><i>◇</i><span><b>Ausbildungen</b><small>Platzhalter — später ergänzen</small></span><em>02</em></div><div className="credential"><i>✧</i><span><b>Zertifikate</b><small>Platzhalter — später ergänzen</small></span><em>03</em></div></div><a className="button-secondary" href="#termin">Kennenlernen &amp; anfragen</a></div>
      </div>
    </section>
  );
}

function AppointmentRitual() {
  return (
    <section className="section ritual">
      <div className="section-inner"><header className="section-head" data-reveal=""><p className="section-kicker">Dein Termin</p><h2 className="gold-text">So beginnt deine Auszeit.</h2></header><div className="ritual-grid"><div className="ritual-visual" data-reveal="left"><img src={asset5} alt="Vorbereitete Massageliege mit Handtüchern und warmem Licht" loading="lazy" decoding="async"/><p className="ritual-note">Eine ruhige, vorbereitete Atmosphäre — die Anwendung und Intensität werden vorher gemeinsam abgestimmt.</p></div><div className="steps"><article className="step" data-reveal="right"><strong><span>01</span>Ankommen</strong><p>Ein ruhiger Moment, um Wünsche und Intensität zu besprechen.</p></article><article className="step" data-reveal="right"><strong><span>02</span>Abstimmen</strong><p>Wir wählen gemeinsam eine passende Anwendung und Dauer.</p></article><article className="step" data-reveal="right"><strong><span>03</span>Loslassen</strong><p>Warme Atmosphäre, sanfte Übergänge und Zeit nur für dich.</p></article></div></div></div>
    </section>
  );
}

function AtmosphereGallery() {
  return (
    <section className="section gallery" id="atmosphaere">
      <div className="section-inner">
        <header className="section-head" data-reveal=""><p className="section-kicker">Ein Ort zum Ankommen</p><h2 className="gold-text">Massagestudio in Hildesheim</h2><p>Warme Materialien, gedämpftes Licht und bewusst ausgewählte Details.</p></header>
        <div className="gallery-grid">
          <figure data-reveal="left"><img data-parallax="" data-parallax-speed=".018" src={asset4} alt="Massageraum mit Liege, Sessel und blauem Licht" loading="lazy" decoding="async" /><figcaption>Der Praxisraum</figcaption></figure>
          <figure data-reveal=""><img data-parallax="" data-parallax-speed=".02" src={asset5} alt="Vorbereitete Massageliege mit Handtüchern" loading="lazy" decoding="async" /><figcaption>Bereit zum Entspannen</figcaption></figure>
          <figure data-reveal="right"><img data-parallax="" data-parallax-speed=".018" src={studioImage('details')} alt="Regal mit Handtüchern, Pflanzen und warmem Licht" loading="lazy" decoding="async" /><figcaption>Warme Details</figcaption></figure>
        </div>
        <div className="facade-gallery" data-reveal="">
          <figure><img src={studioImage('street')} alt="Straßenansicht am Schaufenster von IMT Balance" loading="lazy" decoding="async" /></figure>
          <figure><img src={studioImage('front')} alt="Schaufenster von IMT Balance an der Heinrichstraße" loading="lazy" decoding="async" /></figure>
          <figure><img src={studioImage('sign')} alt="Goldener IMT-Balance-Schriftzug im Schaufenster" loading="lazy" decoding="async" /></figure>
        </div>
      </div>
    </section>
  );
}

function FaqAccordion() {
  return (
    <section className="section faq" id="faq">
      <div className="section-inner"><header className="section-head" data-reveal=""><p className="section-kicker">Gut vorbereitet</p><h2 className="gold-text">Häufige Fragen zur Massage</h2></header><div className="faq-list" data-reveal="">
        <article className="faq-item" data-open="true"><div className="faq-shell"><button className="faq-question" type="button" aria-expanded="true"><span>Wie bereite ich mich auf den Termin vor?</span><span className="plus" aria-hidden="true"><svg viewBox="0 0 20 20" fill="none" focusable="false"><path d="M4 10H16M10 4V16" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg></span></button><div className="faq-answer"><div><p>Komm am besten ein paar Minuten früher und trage bequeme Kleidung. Alles Weitere besprechen wir vor Ort in Ruhe.</p></div></div></div></article>
        <article className="faq-item" data-open="false"><div className="faq-shell"><button className="faq-question" type="button" aria-expanded="false"><span>Welche Massage passt zu mir?</span><span className="plus" aria-hidden="true"><svg viewBox="0 0 20 20" fill="none" focusable="false"><path d="M4 10H16M10 4V16" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg></span></button><div className="faq-answer"><div><p>Das klären wir gemeinsam in einem kurzen Vorgespräch. Deine Wünsche und die gewünschte Intensität stehen dabei im Mittelpunkt.</p></div></div></div></article>
        <article className="faq-item" data-open="false"><div className="faq-shell"><button className="faq-question" type="button" aria-expanded="false"><span>Wie kann ich bezahlen?</span><span className="plus" aria-hidden="true"><svg viewBox="0 0 20 20" fill="none" focusable="false"><path d="M4 10H16M10 4V16" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg></span></button><div className="faq-answer"><div><p>Die verfügbaren Zahlungsarten werden vor der verbindlichen Terminbestätigung transparent mitgeteilt.</p></div></div></div></article>
        <article className="faq-item" data-open="false"><div className="faq-shell"><button className="faq-question" type="button" aria-expanded="false"><span>Kann ich meinen Termin verschieben?</span><span className="plus" aria-hidden="true"><svg viewBox="0 0 20 20" fill="none" focusable="false"><path d="M4 10H16M10 4V16" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg></span></button><div className="faq-answer"><div><p>Ja. Melde dich bitte möglichst frühzeitig, damit wir gemeinsam einen neuen Termin finden können.</p></div></div></div></article>
      </div></div>
    </section>
  );
}

function BookingSection() {
  const [mapVisible, setMapVisible] = useState(false);
  return (
    <section className="section booking" id="termin">
      <div className="section-inner">
        <header className="section-head" data-reveal="">
          <p className="section-kicker">Unverbindliche Anfrage</p><h2 className="gold-text">Dein Wunschtermin.</h2>
          <p>Wähle Datum, Zeitfenster und Kontaktweg. Das Studio bestätigt deinen Termin persönlich.</p>
        </header>
        <div className="booking-grid">
          <div className="booking-card" data-reveal="left"><BookingForm /></div>
          <div className="contact-card" data-reveal="right">
            <div className="map">
              {mapVisible
                ? <iframe title="OpenStreetMap: Eingang an der Heinrichstraße" src="https://www.openstreetmap.org/export/embed.html?bbox=9.955770%2C52.161845%2C9.958770%2C52.163445&amp;layer=mapnik&amp;marker=52.162645%2C9.957270" />
                : <><img src={studioImage('front')} alt="IMT Balance von der Heinrichstraße aus gesehen" loading="lazy" decoding="async" /><button className="button-primary map-toggle" onClick={() => setMapVisible(true)} type="button">Karte laden</button></>}
            </div>
            <div className="entrance-details">
              <strong>Heinrichstraße 26, 31137 Hildesheim</strong>
              <p>Der Eingang liegt direkt an der Heinrichstraße auf der Straßenseite. Orientiere dich am Schaufenster mit dem goldenen IMT-Balance-Schriftzug.</p>
              <div className="contact-details">
                <a href="https://www.google.com/maps/dir/?api=1&amp;destination=52.162645%2C9.95727&amp;travelmode=walking" target="_blank" rel="noreferrer">Fußweg zum Eingang ↗</a>
                <a href="https://maps.app.goo.gl/YARCU6H6Zx7amFeE9" target="_blank" rel="noreferrer">Eingang in Street View ↗</a>
                <a href="https://maps.app.goo.gl/z3KP3i9Vg2FQBB1X9" target="_blank" rel="noreferrer">Eingang auf Google Maps ↗</a>
                <a href={whatsapp} target="_blank" rel="noreferrer">WhatsApp · 0175 3591969 ↗</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer><div className="footer-inner"><div><b>IMT Balance · Hildesheim</b><br/>Massage · Entspannung · Wohlbefinden</div><nav className="footer-links"><a href="/impressum">Impressum</a><a href="/datenschutz">Datenschutz</a><a href={instagramProfile} target="_blank" rel="noreferrer">Instagram ↗</a><a href="#cookie-settings" data-cookie-open="">Cookie-Einstellungen</a></nav></div><DeveloperCredit /></footer>
  );
}

function AudioAndCookies() {
  return (
    <><button className="sound-toggle" type="button" aria-label="Entspannungsmusik abspielen" aria-pressed="false">♪</button><audio id="background-audio" src={asset2} preload="auto" loop /><div className="cookie" id="cookie-settings" role="dialog" aria-label="Cookie-Einstellungen" data-hidden="false"><p>Wir verwenden notwendige Cookies. Die Entspannungsmusik kann jederzeit über die Noten-Taste pausiert werden.</p><div className="cookie-actions"><button type="button" data-cookie="accept">Alle akzeptieren</button><button type="button" data-cookie="necessary">Nur notwendige</button></div></div></>
  );
}


function useConceptInteractions() {
  useEffect(() => {
    const controller = new AbortController();
    const signal = controller.signal;
    const body = document.body;
    const menuButton = document.querySelector<HTMLButtonElement>('.menu-button')!;
    const menu = document.querySelector<HTMLElement>('.menu-overlay')!;
    const setMenu = (open: boolean) => {
      body.dataset.menuOpen = String(open);
      menuButton.setAttribute('aria-expanded', String(open));
      menuButton.setAttribute('aria-label', open ? 'Menü schließen' : 'Menü öffnen');
      menu.setAttribute('aria-hidden', String(!open));
      menu.inert = !open;
    };
    setMenu(false);
    menuButton.addEventListener('click', () => setMenu(body.dataset.menuOpen !== 'true'), { signal });
    document.querySelectorAll('.menu-nav a, .offer-bar').forEach(link => link.addEventListener('click', () => setMenu(false), { signal }));
    document.addEventListener('keydown', event => { if (event.key === 'Escape') setMenu(false); }, { signal });

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const revealTargets = document.querySelectorAll<HTMLElement>('[data-reveal]');
    let revealObserver: IntersectionObserver | undefined;
    if (reduced || !('IntersectionObserver' in window)) {
      revealTargets.forEach(element => element.classList.add('is-visible'));
    } else {
      revealObserver = new IntersectionObserver((entries, observer) => entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }), { threshold: .12, rootMargin: '0px 0px -8% 0px' });
      revealTargets.forEach(element => revealObserver!.observe(element));
    }
    const header = document.querySelector<HTMLElement>('.header')!;
    const updateHeader = () => { header.dataset.scrolled = String(window.scrollY > 24); };
    updateHeader();
    window.addEventListener('scroll', updateHeader, { passive: true, signal });

    // Animate the actual gradient coordinates, rather than SVG dashes or SMIL.
    // The full path remains continuous, including when a browser skips a frame.
    const waves = [...document.querySelectorAll<SVGSVGElement>('svg.wave')].map(svg => ({
      svg, gradient: svg.querySelector<SVGLinearGradientElement>('[data-wave-gradient]')!,
      visible: true, elapsed: 0
    }));
    let waveObserver: IntersectionObserver | undefined;
    let waveFrame = 0;
    let lastWaveTime: number | undefined;
    const animateWaves = (now: number) => {
      waveFrame = 0;
      const delta = lastWaveTime === undefined ? 0 : Math.min(now - lastWaveTime, 100);
      lastWaveTime = now;
      waves.forEach(wave => {
        if (!wave.visible) return;
        wave.elapsed = (wave.elapsed + delta) % 12000;
        const center = -280 + 2000 * wave.elapsed / 12000;
        wave.gradient.setAttribute('x1', (center - 280).toFixed(2));
        wave.gradient.setAttribute('x2', (center + 280).toFixed(2));
      });
      if (!document.hidden && waves.some(wave => wave.visible)) {
        waveFrame = window.requestAnimationFrame(animateWaves);
      } else lastWaveTime = undefined;
    };
    const syncWaveAnimation = () => {
      if (reduced || document.hidden || !waves.some(wave => wave.visible)) {
        window.cancelAnimationFrame(waveFrame);
        waveFrame = 0;
        lastWaveTime = undefined;
      } else if (!waveFrame) waveFrame = window.requestAnimationFrame(animateWaves);
    };
    if (!reduced) {
      if ('IntersectionObserver' in window) {
        waveObserver = new IntersectionObserver(entries => {
          entries.forEach(entry => {
            const wave = waves.find(item => item.svg === entry.target);
            if (wave) wave.visible = entry.isIntersecting;
          });
          syncWaveAnimation();
        }, { rootMargin: '120px 0px' });
        waves.forEach(wave => waveObserver!.observe(wave.svg));
      }
      document.addEventListener('visibilitychange', syncWaveAnimation);
      syncWaveAnimation();
    }
    const parallaxTargets = [...document.querySelectorAll<HTMLElement>('[data-parallax]')];
    let parallaxFrame = 0;
    const updateParallax = () => {
      parallaxFrame = 0;
      const viewportCenter = window.innerHeight / 2;
      parallaxTargets.forEach(element => {
        const rect = element.getBoundingClientRect();
        if (rect.bottom < -120 || rect.top > window.innerHeight + 120) return;
        const speed = Number(element.dataset.parallaxSpeed || .02);
        const distance = rect.top + rect.height / 2 - viewportCenter;
        const offset = Math.max(-28, Math.min(28, -distance * speed));
        element.style.setProperty('--parallax-y', offset.toFixed(2) + 'px');
      });
    };
    const requestParallax = () => {
      if (!parallaxFrame && !reduced) parallaxFrame = window.requestAnimationFrame(updateParallax);
    };
    if (!reduced) {
      updateParallax();
      window.addEventListener('scroll', requestParallax, { passive: true, signal });
      window.addEventListener('resize', requestParallax, { signal });
    }

    const serviceCards = [...document.querySelectorAll<HTMLElement>('.glass-card')];
    const activateService = (selected: HTMLElement) => serviceCards.forEach(card => {
      card.dataset.active = String(card === selected);
    });
    serviceCards.forEach(card => {
      card.addEventListener('pointerup', event => {
        if (event.pointerType === 'touch' || window.matchMedia('(hover: none)').matches) activateService(card);
      }, { signal });
      card.addEventListener('focus', () => activateService(card), { signal });
    });
    document.querySelectorAll<HTMLButtonElement>('.faq-question').forEach(button => button.addEventListener('click', () => {
      const current = button.closest<HTMLElement>('.faq-item');
      const shouldOpen = current?.dataset.open !== 'true';
      document.querySelectorAll<HTMLElement>('.faq-item').forEach(item => {
        const open = item === current && shouldOpen;
        item.dataset.open = String(open);
        item.querySelector('.faq-question')?.setAttribute('aria-expanded', String(open));
      });
    }, { signal }));
    const cookie = document.querySelector<HTMLElement>('.cookie')!;
    try { if (localStorage.getItem('imt-cookie-choice')) cookie.dataset.hidden = 'true'; } catch { /* Storage may be unavailable. */ }
    document.querySelectorAll<HTMLElement>('[data-cookie]').forEach(button => button.addEventListener('click', () => {
      cookie.dataset.hidden = 'true';
      try { localStorage.setItem('imt-cookie-choice', button.dataset.cookie || 'necessary'); } catch { /* no storage */ }
    }, { signal }));
    document.querySelector('[data-cookie-open]')?.addEventListener('click', event => {
      event.preventDefault();
      cookie.dataset.hidden = 'false';
    }, { signal });

    const sound = document.querySelector<HTMLButtonElement>('.sound-toggle')!;
    const audio = document.querySelector<HTMLAudioElement>('#background-audio')!;
    const targetVolume = .5;
    let soundEnabled = true;
    let autoStartDue = false;
    let fadeTimer = 0;
    let starting = false;
    const updateSound = (playing: boolean, blocked = false) => {
      sound.setAttribute('aria-pressed', String(playing));
      sound.setAttribute('aria-label', playing ? 'Entspannungsmusik pausieren' : 'Entspannungsmusik abspielen');
      sound.dataset.blocked = String(blocked);
    };
    const startAudio = async () => {
      if (!soundEnabled || starting || signal.aborted) return;
      starting = true;
      try {
        audio.volume = 0;
        audio.muted = false;
        await audio.play();
        if (signal.aborted || !soundEnabled) { audio.pause(); return; }
        window.clearInterval(fadeTimer);
        fadeTimer = window.setInterval(() => {
          audio.volume = Math.min(targetVolume, audio.volume + .025);
          if (audio.volume >= targetVolume) window.clearInterval(fadeTimer);
        }, 150);
        updateSound(true);
      } catch {
        if (!signal.aborted) updateSound(false, true);
      } finally { starting = false; }
    };
    const autoTimer = window.setTimeout(() => {
      autoStartDue = true;
      void startAudio();
    }, 5500);
    const retryBlockedAutoplay = (event: Event) => {
      const soundWasTargeted = event.target instanceof Element && event.target.closest('.sound-toggle');
      if (autoStartDue && soundEnabled && audio.paused && !soundWasTargeted) void startAudio();
    };
    document.addEventListener('pointerdown', retryBlockedAutoplay, { passive: true, signal });
    document.addEventListener('keydown', retryBlockedAutoplay, { signal });
    sound.addEventListener('click', () => {
      if (!audio.paused || starting) {
        soundEnabled = false;
        window.clearInterval(fadeTimer);
        audio.pause();
        updateSound(false);
      } else {
        soundEnabled = true;
        autoStartDue = true;
        void startAudio();
      }
    }, { signal });
    return () => {
      controller.abort();
      revealObserver?.disconnect();
      waveObserver?.disconnect();
      window.cancelAnimationFrame(waveFrame);
      document.removeEventListener('visibilitychange', syncWaveAnimation);
      window.removeEventListener('scroll', updateHeader);
      window.cancelAnimationFrame(parallaxFrame);
      window.clearTimeout(autoTimer);
      window.clearInterval(fadeTimer);
      audio.pause();
      delete body.dataset.menuOpen;
    };
  }, []);
}

export function ConceptPage() {
  useConceptInteractions();
  return <><ConceptStyle /><a className="skip" href="#main">Direkt zum Inhalt</a><Header /><FullscreenMenu /><main id="main"><Hero /><ServiceRail /><AboutTherapist /><AppointmentRitual /><AtmosphereGallery /><FaqAccordion /><BookingSection /></main><Footer /><AudioAndCookies /></>;
}
