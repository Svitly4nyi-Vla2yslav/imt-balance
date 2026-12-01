import styled from "styled-components";

export const PageRoot = styled.div`
  min-height: 100%;
`;

export const AboutContent = styled.div.attrs<{ "data-ui"?: string }>({
  "data-ui": "about__content reveal",
})`
  & h2 {
    font: clamp(2.6rem, 5vw, 4.6rem)/1.08 var(--serif);
    font-weight: 400;
    margin: 0.2rem 0 0.7rem;
  }
  & {
    position: relative;
    z-index: 1;
    max-width: 700px;
  }
  & h2 {
    margin-bottom: 1.2rem;
  }
  & > p:not([data-ui~="eyebrow"]) {
    color: #ded4c6;
    max-width: 44rem;
  }
  & [data-ui~="button"] {
    margin-top: 0.4rem;
  }
  & {
    opacity: 1;
    transform: none;
    filter: none;
  }
  @media (max-width: 760px) {
    & h2 {
      font-size: clamp(2.4rem, 11vw, 3.8rem);
    }
  }
  @media (max-width: 760px) {
    & {
      text-align: center;
    }
  }
  @media (max-width: 760px) {
    & > p:not([data-ui~="eyebrow"]) {
      font-size: 0.9rem;
    }
  }
  @media (min-width: 1101px) {
    & h2 {
      font-size: clamp(2.1rem, 3vw, 3.3rem);
    }
  }
  @media (min-width: 1101px) {
    & > p:not([data-ui~="eyebrow"]) {
      font-size: 0.88rem;
    }
  }
`;

export const AboutPhoto = styled.div.attrs<{ "data-ui"?: string }>({
  "data-ui": "about__photo reveal",
})`
  & {
    position: relative;
    justify-self: center;
    width: min(100%, 410px);
    aspect-ratio: 4/5;
    display: flex;
    align-items: end;
    justify-content: center;
    border-radius: 48% 48% 1.5rem 1.5rem;
    overflow: hidden;
    background: radial-gradient(
      ellipse at 50% 30%,
      #50371c,
      #17120c 63%,
      #090807
    );
    border: 1px solid #c49a58;
    box-shadow: 0 0 40px #d8ad5a1b;
  }
  &:after {
    content: "";
    position: absolute;
    inset: 1rem;
    border: 1px solid #e4c47d77;
    border-radius: 48% 48% 1rem 1rem;
    pointer-events: none;
  }
  & img {
    width: 100%;
    height: 100%;
    object-fit: contain;
    object-position: center bottom;
  }
  & {
    opacity: 1;
    transform: none;
    filter: none;
  }
  @media (max-width: 760px) {
    & {
      width: min(74vw, 340px);
      aspect-ratio: 4/4.7;
    }
  }
  @media (min-width: 1101px) {
    & {
      width: min(100%, 220px);
      aspect-ratio: 1;
      border-radius: 50%;
      align-self: center;
    }
  }
  @media (min-width: 1101px) {
    &:after {
      inset: 0.55rem;
      border-radius: 50%;
    }
  }
  @media (min-width: 1101px) {
    & img {
      object-fit: cover;
      object-position: center 20%;
    }
  }
`;

export const AboutSection = styled.section.attrs<{ "data-ui"?: string }>({
  "data-ui": "about-section section section--dark",
})`
  & {
    position: relative;
    padding: clamp(4.5rem, 9vw, 8rem) clamp(1.25rem, 5vw, 5rem);
  }
  & {
    position: relative;
    background:
      radial-gradient(ellipse at 82% 25%, #18202c 0, transparent 36%),
      linear-gradient(120deg, #0b0a09, #15120e 55%, #090807);
    color: #f5eee4;
    overflow: hidden;
  }
  &:before {
    content: "";
    position: absolute;
    inset: -1px;
    pointer-events: none;
    background: radial-gradient(ellipse at 30% 0, #d2a15312, transparent 55%);
  }
  & {
    display: grid;
    grid-template-columns: minmax(260px, 0.8fr) minmax(0, 1.2fr);
    align-items: center;
    gap: clamp(2.5rem, 7vw, 7rem);
    max-width: 1600px;
    margin: auto;
    padding-block: clamp(5rem, 9vw, 8.5rem);
  }
  @media (max-width: 1050px) {
    & {
      gap: 3rem;
    }
  }
  @media (max-width: 760px) {
    & {
      padding: 4.7rem 1.1rem;
    }
  }
  @media (max-width: 760px) {
    & {
      grid-template-columns: 1fr;
      gap: 2rem;
      padding-block: 4.5rem;
    }
  }
  main > &:before {
    content: "";
    position: absolute;
    z-index: 3;
    top: -2px;
    left: 0;
    width: 100%;
    height: 34px;
    pointer-events: none;
    background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1440 70'%3E%3Cpath d='M0 35 C220 8 380 64 590 36 S930 7 1100 36 S1320 58 1440 25' fill='none' stroke='%23dfb45e' stroke-width='2'/%3E%3C/svg%3E");
    background-size: 100% 100%;
    background-repeat: no-repeat;
    filter: drop-shadow(0 0 6px #d4a84e80);
    opacity: 0.88;
    animation: sectionWaveGlow 8s ease-in-out infinite alternate;
  }
  @media (max-width: 760px) {
    main > &:before {
      height: 25px;
    }
  }
  @media (prefers-reduced-motion: reduce) {
    main > &:before {
      animation: none;
    }
  }
  @media (min-width: 1101px) {
    & {
      grid-area: about;
    }
  }
  @media (min-width: 1101px) {
    & {
      max-width: none;
      margin: 0;
      grid-template-columns: minmax(130px, 0.55fr) minmax(0, 1.45fr);
      gap: 1.15rem;
      padding: 3.2rem clamp(1.2rem, 2.3vw, 2.4rem);
    }
  }
  main > &:before {
    height: 42px;
    opacity: 0.85;
  }
  @media (max-width: 900px) {
    main > &:before {
      height: 28px;
    }
  }
  main > & {
    -webkit-mask-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1440 1000' preserveAspectRatio='none'%3E%3Cpath d='M0 0H1440V960 C1280 940 1160 980 960 960 S640 940 480 960 S160 980 0 950Z' fill='white'/%3E%3C/svg%3E");
    mask-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1440 1000' preserveAspectRatio='none'%3E%3Cpath d='M0 0H1440V960 C1280 940 1160 980 960 960 S640 940 480 960 S160 980 0 950Z' fill='white'/%3E%3C/svg%3E");
    -webkit-mask-size: 100% 100%;
    mask-size: 100% 100%;
    -webkit-mask-repeat: no-repeat;
    mask-repeat: no-repeat;
  }
  main > & {
    padding-bottom: clamp(5rem, 8vw, 7.5rem);
  }
  main > &:before {
    top: auto;
    bottom: 0;
    height: 54px;
    background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1440 70' preserveAspectRatio='none'%3E%3Cpath d='M0 48 C220 34 360 56 560 47 S900 31 1080 46 S1280 55 1440 39' fill='none' stroke='white' stroke-width='2'/%3E%3C/svg%3E");
    filter: drop-shadow(0 0 4px #d4a84eaa) drop-shadow(0 0 11px #d4a84e66);
    opacity: 0.88;
    animation: sectionWaveGlow 8s ease-in-out infinite alternate;
  }
  main > &:after {
    content: "";
    position: absolute;
    z-index: 4;
    left: 0;
    right: 0;
    bottom: 0;
    height: 54px;
    pointer-events: none;
    background: linear-gradient(
      90deg,
      transparent 0%,
      #bd8538 24%,
      #fff0bd 42%,
      #c6913f 56%,
      transparent 78%
    );
    background-size: 240% 100%;
    background-position: 0 50%;
    -webkit-mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1440 70' preserveAspectRatio='none'%3E%3Cpath d='M0 48 C220 34 360 56 560 47 S900 31 1080 46 S1280 55 1440 39' fill='none' stroke='white' stroke-width='3' stroke-linecap='round'/%3E%3C/svg%3E")
      center/100% 100% no-repeat;
    mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1440 70' preserveAspectRatio='none'%3E%3Cpath d='M0 48 C220 34 360 56 560 47 S900 31 1080 46 S1280 55 1440 39' fill='none' stroke='white' stroke-width='3' stroke-linecap='round'/%3E%3C/svg%3E")
      center/100% 100% no-repeat;
    filter: blur(1px) drop-shadow(0 0 8px #f4d184aa);
    animation: sectionGoldFlow 9s linear infinite;
  }
  @media (prefers-reduced-motion: reduce) {
    main > &:before {
      animation: none !important;
    }
  }
  @media (prefers-reduced-motion: reduce) {
    main > &:after {
      animation: none !important;
    }
  }
`;

export const BookingForm = styled.form.attrs<{ "data-ui"?: string }>({
  "data-ui": "booking-form reveal",
})`
  & {
    border: 1px solid #bc904c;
    border-radius: var(--radius);
    background: #fffaf1d9;
    box-shadow: 0 14px 40px #49310d0e;
    padding: clamp(1.3rem, 3vw, 2.2rem);
  }
  & h3 {
    font: 1.7rem var(--serif);
    margin: 0 0 0.4rem;
  }
  & {
    display: grid;
    gap: 0.65rem;
  }
  & h3 {
    margin: 0;
  }
  & > p {
    margin: 0 0 0.4rem;
    color: #6b6257;
    font-size: 0.85rem;
  }
  & label {
    font-size: 0.78rem;
    font-weight: 650;
    color: #514538;
  }
  & input {
    width: 100%;
    border: 1px solid #c9b58e;
    border-radius: 0.65rem;
    background: #fffefa;
    padding: 0.76rem 0.8rem;
    color: #211b14;
    min-height: 46px;
  }
  & select {
    width: 100%;
    border: 1px solid #c9b58e;
    border-radius: 0.65rem;
    background: #fffefa;
    padding: 0.76rem 0.8rem;
    color: #211b14;
    min-height: 46px;
  }
  & textarea {
    width: 100%;
    border: 1px solid #c9b58e;
    border-radius: 0.65rem;
    background: #fffefa;
    padding: 0.76rem 0.8rem;
    color: #211b14;
    min-height: 46px;
  }
  & textarea {
    resize: vertical;
  }
  & input:focus {
    outline: 2px solid #b88945;
    outline-offset: 1px;
  }
  & select:focus {
    outline: 2px solid #b88945;
    outline-offset: 1px;
  }
  & textarea:focus {
    outline: 2px solid #b88945;
    outline-offset: 1px;
  }
  & > label:not([data-ui~="consent"]) {
    display: grid;
    gap: 0.35rem;
  }
  & {
    opacity: 1;
    transform: none;
    filter: none;
  }
  @media (max-width: 760px) {
    & {
      padding: 1.2rem;
    }
  }
  @media (max-width: 760px) {
    & input {
      padding: 0.68rem 0.6rem;
      font-size: 0.84rem;
    }
  }
  @media (max-width: 760px) {
    & select {
      padding: 0.68rem 0.6rem;
      font-size: 0.84rem;
    }
  }
  @media (min-width: 1101px) {
    & {
      padding: 1rem;
      border-radius: 1rem;
    }
  }
  @media (min-width: 1101px) {
    & h3 {
      font-size: 1.35rem;
    }
  }
  @media (min-width: 1101px) {
    & > p {
      font-size: 0.78rem;
    }
  }
  @media (min-width: 1101px) {
    & {
      gap: 0.45rem;
    }
  }
  @media (min-width: 1101px) {
    & input {
      padding: 0.58rem 0.62rem;
      min-height: 40px;
      font-size: 0.75rem;
    }
  }
  @media (min-width: 1101px) {
    & select {
      padding: 0.58rem 0.62rem;
      min-height: 40px;
      font-size: 0.75rem;
    }
  }
  @media (min-width: 1101px) {
    & textarea {
      padding: 0.58rem 0.62rem;
      min-height: 40px;
      font-size: 0.75rem;
    }
  }
  @media (min-width: 1101px) {
    & label {
      font-size: 0.7rem;
    }
  }
  @media (min-width: 1101px) {
    & [data-ui~="form-row"] {
      gap: 0.45rem;
    }
  }
`;

export const BookingLayout = styled.div.attrs<{ "data-ui"?: string }>({
  "data-ui": "booking-layout",
})`
  & {
    max-width: var(--max);
    margin: auto;
    display: grid;
    grid-template-columns: 0.9fr 1.1fr;
    gap: 1.2rem;
    align-items: stretch;
  }
  @media (max-width: 1050px) {
    & {
      grid-template-columns: 0.85fr 1.15fr;
    }
  }
  @media (max-width: 760px) {
    & {
      grid-template-columns: 1fr;
      gap: 0.85rem;
    }
  }
  @media (min-width: 1101px) {
    & {
      grid-template-columns: 0.9fr 1.1fr;
      gap: 0.65rem;
    }
  }
`;

export const Brand = styled.a.attrs<{ "data-ui"?: string }>({
  "data-ui": "brand",
})`
  & {
    display: flex;
    align-items: center;
    gap: 0.8rem;
    min-width: 190px;
  }
  @media (max-width: 1050px) {
    & {
      min-width: auto;
    }
  }
  & {
    gap: 1rem;
    min-width: 220px;
  }
  @media (max-width: 1100px) and (min-width: 901px) {
    & {
      min-width: 80px;
    }
  }
  @media (max-width: 900px) {
    & {
      min-width: 0;
      gap: 0.65rem;
    }
  }
`;

export const BrandOrbit = styled.span.attrs<{ "data-ui"?: string }>({
  "data-ui": "brand__orbit",
})`
  & {
    width: 58px;
    height: 58px;
    position: relative;
    display: grid;
    place-items: center;
    border-radius: 50%;
    padding: 3px;
    background: conic-gradient(
      from var(--gold-turn),
      #6c4a20,
      #fff0b8,
      #c6903d,
      #59401f,
      #fff0b8,
      #6c4a20
    );
    animation: orbitGlow 13s linear infinite;
    box-shadow: 0 0 18px #d1a35340;
  }
  &:before {
    content: "";
    position: absolute;
    inset: 2px;
    border-radius: 50%;
    background: #090807;
  }
  & img {
    position: relative;
    width: 100%;
    height: 100%;
    border-radius: 50%;
    object-fit: cover;
  }
  @media (max-width: 760px) {
    & {
      width: 48px;
      height: 48px;
    }
  }
  & {
    width: 78px;
    height: 78px;
    flex: none;
  }
  & img {
    object-fit: cover;
  }
  @media (max-width: 1100px) and (min-width: 901px) {
    & {
      width: 66px;
      height: 66px;
    }
  }
  @media (max-width: 900px) {
    & {
      width: 48px;
      height: 48px;
    }
  }
`;

export const BrandWordmark = styled.span.attrs<{ "data-ui"?: string }>({
  "data-ui": "brand__wordmark",
})`
  & {
    font: 1.15rem var(--serif);
    letter-spacing: 0.24em;
    color: var(--gold-light);
    line-height: 1;
  }
  & span {
    display: block;
    font-size: 0.58rem;
    letter-spacing: 0.38em;
    margin-top: 0.3rem;
  }
  @media (max-width: 1050px) {
    & {
      display: none;
    }
  }
  @media (max-width: 760px) {
    & {
      display: block;
      font-size: 1rem;
    }
  }
  @media (max-width: 760px) {
    & span {
      font-size: 0.53rem;
    }
  }
  @media (max-width: 390px) {
    & {
      font-size: 0.9rem;
    }
  }
  & {
    font-size: 1.28rem;
    letter-spacing: 0.18em;
  }
  & span {
    font-size: 0.67rem;
    letter-spacing: 0.34em;
  }
  @media (max-width: 1100px) and (min-width: 901px) {
    & {
      display: none;
    }
  }
  @media (max-width: 900px) {
    & {
      display: block;
      font-size: 0.95rem;
      letter-spacing: 0.14em;
    }
  }
  @media (max-width: 900px) {
    & span {
      font-size: 0.53rem;
      letter-spacing: 0.28em;
    }
  }
`;

export const ButtonButtonGold = styled.a.attrs<{ "data-ui"?: string }>({
  "data-ui": "button button--gold",
})`
  [data-ui~="main-nav"] > a:not(&) {
    transition: color 0.35s ease;
  }
  [data-ui~="main-nav"] > a:not(&):hover {
    color: var(--gold-light);
  }
  [data-ui~="main-nav"] > a:not(&):focus-visible {
    color: var(--gold-light);
  }
  & {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 0.7rem;
    padding: 0.9rem 1.35rem;
    border-radius: 999px;
    border: 1px solid var(--gold);
    font-weight: 600;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    font-size: 0.78rem;
    transition:
      transform 0.35s ease,
      box-shadow 0.45s ease,
      background-position 0.6s ease,
      color 0.35s ease;
    background-size: 200% 100%;
  }
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 0 28px #d8aa5c50;
  }
  &:focus-visible {
    transform: translateY(-2px);
    box-shadow: 0 0 28px #d8aa5c50;
  }
  & {
    color: #19120a;
    border-color: #ffe8b0;
    background: linear-gradient(
      110deg,
      #b77d2b,
      #f5d992 45%,
      #bb8330 72%,
      #f4dfaa
    );
    background-size: 230% 100%;
    box-shadow: 0 7px 28px #be8f452c;
  }
  &:hover {
    background-position: 100% 0;
  }
  &:focus-visible {
    background-position: 100% 0;
  }
  [data-ui~="about__content"] & {
    margin-top: 0.4rem;
  }
  [data-ui~="gift-copy"] & {
    margin-top: 0.8rem;
  }
  [data-ui~="contact-copy"] & {
    margin-top: 0.7rem;
  }
  @media (max-width: 760px) {
    [data-ui~="main-nav"] > a:not(&) {
      padding: 0.75rem 0.4rem;
      border-bottom: 1px solid #c89a501e;
      font-size: 0.9rem;
    }
  }
  @media (max-width: 760px) {
    [data-ui~="main-nav"] & {
      margin-top: 0.8rem;
    }
  }
  @media (max-width: 760px) {
    [data-ui~="hero__actions"] & {
      padding: 0.8rem 1rem;
    }
  }
  @media (max-width: 390px) {
    & {
      font-size: 0.7rem;
    }
  }
  [data-ui~="hero__actions"] & {
    min-width: 310px;
    justify-content: center;
    border-color: #e3bd68;
    background: linear-gradient(110deg, #090807f2, #21190fbb 60%, #090807d9);
    color: #f3d28a;
    font: 1rem var(--serif);
    letter-spacing: 0.08em;
    text-transform: uppercase;
    box-shadow: 0 0 25px #c79a4520;
  }
  [data-ui~="hero__actions"] &:hover {
    background: linear-gradient(100deg, #a87831, #f3d58c, #a87831);
    color: #100c06;
  }
  @media (max-width: 900px) {
    [data-ui~="main-nav"] > a:not(&) {
      padding: 0.75rem 0.4rem;
      border-bottom: 1px solid #c89a501e;
      font: 0.94rem var(--serif);
    }
  }
  @media (max-width: 900px) {
    [data-ui~="main-nav"] & {
      margin-top: 0.8rem;
    }
  }
  @media (max-width: 760px) {
    [data-ui~="hero__actions"] & {
      min-width: 0;
      min-height: 54px;
      padding: 0.85rem 1.15rem;
      font-size: 0.82rem;
    }
  }
  [data-ui~="hero__actions"] & {
    border: 1px solid #e6c374;
    background: linear-gradient(105deg, #0d0b08ed, #20180fce 55%, #0d0b08ed);
    color: #f3d48f;
    box-shadow:
      0 0 26px #d8aa5c28,
      inset 0 0 16px #f4d9940c;
  }
  [data-ui~="hero__actions"] &:hover {
    background: linear-gradient(105deg, #a87831, #f3d58c 52%, #a87831);
    color: #120d06;
  }
  [data-ui~="hero__actions"] &:focus-visible {
    background: linear-gradient(105deg, #a87831, #f3d58c 52%, #a87831);
    color: #120d06;
  }
  @media (max-width: 760px) {
    [data-ui~="hero__actions"] & {
      min-width: 0;
    }
  }
`;

export const ButtonButtonGoldButtonSubmit = styled.button.attrs<{
  "data-ui"?: string;
}>({ "data-ui": "button button--gold button--submit" })`
  [data-ui~="main-nav"] > a:not(&) {
    transition: color 0.35s ease;
  }
  [data-ui~="main-nav"] > a:not(&):hover {
    color: var(--gold-light);
  }
  [data-ui~="main-nav"] > a:not(&):focus-visible {
    color: var(--gold-light);
  }
  & {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 0.7rem;
    padding: 0.9rem 1.35rem;
    border-radius: 999px;
    border: 1px solid var(--gold);
    font-weight: 600;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    font-size: 0.78rem;
    transition:
      transform 0.35s ease,
      box-shadow 0.45s ease,
      background-position 0.6s ease,
      color 0.35s ease;
    background-size: 200% 100%;
  }
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 0 28px #d8aa5c50;
  }
  &:focus-visible {
    transform: translateY(-2px);
    box-shadow: 0 0 28px #d8aa5c50;
  }
  & {
    color: #19120a;
    border-color: #ffe8b0;
    background: linear-gradient(
      110deg,
      #b77d2b,
      #f5d992 45%,
      #bb8330 72%,
      #f4dfaa
    );
    background-size: 230% 100%;
    box-shadow: 0 7px 28px #be8f452c;
  }
  &:hover {
    background-position: 100% 0;
  }
  &:focus-visible {
    background-position: 100% 0;
  }
  [data-ui~="about__content"] & {
    margin-top: 0.4rem;
  }
  [data-ui~="gift-copy"] & {
    margin-top: 0.8rem;
  }
  & {
    width: 100%;
    margin-top: 0.4rem;
    cursor: pointer;
  }
  [data-ui~="contact-copy"] & {
    margin-top: 0.7rem;
  }
  @media (max-width: 760px) {
    [data-ui~="main-nav"] > a:not(&) {
      padding: 0.75rem 0.4rem;
      border-bottom: 1px solid #c89a501e;
      font-size: 0.9rem;
    }
  }
  @media (max-width: 760px) {
    [data-ui~="main-nav"] & {
      margin-top: 0.8rem;
    }
  }
  @media (max-width: 760px) {
    [data-ui~="hero__actions"] & {
      padding: 0.8rem 1rem;
    }
  }
  @media (max-width: 390px) {
    & {
      font-size: 0.7rem;
    }
  }
  [data-ui~="hero__actions"] & {
    min-width: 310px;
    justify-content: center;
    border-color: #e3bd68;
    background: linear-gradient(110deg, #090807f2, #21190fbb 60%, #090807d9);
    color: #f3d28a;
    font: 1rem var(--serif);
    letter-spacing: 0.08em;
    text-transform: uppercase;
    box-shadow: 0 0 25px #c79a4520;
  }
  [data-ui~="hero__actions"] &:hover {
    background: linear-gradient(100deg, #a87831, #f3d58c, #a87831);
    color: #100c06;
  }
  @media (max-width: 900px) {
    [data-ui~="main-nav"] > a:not(&) {
      padding: 0.75rem 0.4rem;
      border-bottom: 1px solid #c89a501e;
      font: 0.94rem var(--serif);
    }
  }
  @media (max-width: 900px) {
    [data-ui~="main-nav"] & {
      margin-top: 0.8rem;
    }
  }
  @media (max-width: 760px) {
    [data-ui~="hero__actions"] & {
      min-width: 0;
      min-height: 54px;
      padding: 0.85rem 1.15rem;
      font-size: 0.82rem;
    }
  }
  @media (min-width: 1101px) {
    & {
      font-size: 0.68rem;
      padding: 0.7rem 0.6rem;
    }
  }
  [data-ui~="hero__actions"] & {
    border: 1px solid #e6c374;
    background: linear-gradient(105deg, #0d0b08ed, #20180fce 55%, #0d0b08ed);
    color: #f3d48f;
    box-shadow:
      0 0 26px #d8aa5c28,
      inset 0 0 16px #f4d9940c;
  }
  [data-ui~="hero__actions"] &:hover {
    background: linear-gradient(105deg, #a87831, #f3d58c 52%, #a87831);
    color: #120d06;
  }
  [data-ui~="hero__actions"] &:focus-visible {
    background: linear-gradient(105deg, #a87831, #f3d58c 52%, #a87831);
    color: #120d06;
  }
  @media (max-width: 760px) {
    [data-ui~="hero__actions"] & {
      min-width: 0;
    }
  }
`;

export const ButtonButtonOutline = styled.a.attrs<{ "data-ui"?: string }>({
  "data-ui": "button button--outline",
})`
  [data-ui~="main-nav"] > a:not(&) {
    transition: color 0.35s ease;
  }
  [data-ui~="main-nav"] > a:not(&):hover {
    color: var(--gold-light);
  }
  [data-ui~="main-nav"] > a:not(&):focus-visible {
    color: var(--gold-light);
  }
  & {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 0.7rem;
    padding: 0.9rem 1.35rem;
    border-radius: 999px;
    border: 1px solid var(--gold);
    font-weight: 600;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    font-size: 0.78rem;
    transition:
      transform 0.35s ease,
      box-shadow 0.45s ease,
      background-position 0.6s ease,
      color 0.35s ease;
    background-size: 200% 100%;
  }
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 0 28px #d8aa5c50;
  }
  &:focus-visible {
    transform: translateY(-2px);
    box-shadow: 0 0 28px #d8aa5c50;
  }
  & {
    color: var(--gold-light);
    background: linear-gradient(100deg, #11100d, #1b1710);
    border-color: #d6aa61;
  }
  &:hover {
    background: #d6aa61;
    color: #0b0907;
  }
  [data-ui~="about__content"] & {
    margin-top: 0.4rem;
  }
  [data-ui~="gift-copy"] & {
    margin-top: 0.8rem;
  }
  [data-ui~="contact-copy"] & {
    margin-top: 0.7rem;
  }
  @media (max-width: 760px) {
    [data-ui~="main-nav"] > a:not(&) {
      padding: 0.75rem 0.4rem;
      border-bottom: 1px solid #c89a501e;
      font-size: 0.9rem;
    }
  }
  @media (max-width: 760px) {
    [data-ui~="main-nav"] & {
      margin-top: 0.8rem;
    }
  }
  @media (max-width: 760px) {
    [data-ui~="hero__actions"] & {
      padding: 0.8rem 1rem;
    }
  }
  @media (max-width: 390px) {
    & {
      font-size: 0.7rem;
    }
  }
  [data-ui~="hero__actions"] & {
    min-width: 310px;
    justify-content: center;
    border-color: #e3bd68;
    background: linear-gradient(110deg, #090807f2, #21190fbb 60%, #090807d9);
    color: #f3d28a;
    font: 1rem var(--serif);
    letter-spacing: 0.08em;
    text-transform: uppercase;
    box-shadow: 0 0 25px #c79a4520;
  }
  [data-ui~="hero__actions"] &:hover {
    background: linear-gradient(100deg, #a87831, #f3d58c, #a87831);
    color: #100c06;
  }
  @media (max-width: 900px) {
    [data-ui~="main-nav"] > a:not(&) {
      padding: 0.75rem 0.4rem;
      border-bottom: 1px solid #c89a501e;
      font: 0.94rem var(--serif);
    }
  }
  @media (max-width: 900px) {
    [data-ui~="main-nav"] & {
      margin-top: 0.8rem;
    }
  }
  @media (max-width: 760px) {
    [data-ui~="hero__actions"] & {
      min-width: 0;
      min-height: 54px;
      padding: 0.85rem 1.15rem;
      font-size: 0.82rem;
    }
  }
  [data-ui~="hero__actions"] & {
    border: 1px solid #e6c374;
    background: linear-gradient(105deg, #0d0b08ed, #20180fce 55%, #0d0b08ed);
    color: #f3d48f;
    box-shadow:
      0 0 26px #d8aa5c28,
      inset 0 0 16px #f4d9940c;
  }
  [data-ui~="hero__actions"] &:hover {
    background: linear-gradient(105deg, #a87831, #f3d58c 52%, #a87831);
    color: #120d06;
  }
  [data-ui~="hero__actions"] &:focus-visible {
    background: linear-gradient(105deg, #a87831, #f3d58c 52%, #a87831);
    color: #120d06;
  }
  @media (max-width: 760px) {
    [data-ui~="hero__actions"] & {
      min-width: 0;
    }
  }
`;

export const ButtonButtonSmallButtonOutline = styled.a.attrs<{
  "data-ui"?: string;
}>({ "data-ui": "button button--small button--outline" })`
  [data-ui~="main-nav"] > a:not(&) {
    transition: color 0.35s ease;
  }
  [data-ui~="main-nav"] > a:not(&):hover {
    color: var(--gold-light);
  }
  [data-ui~="main-nav"] > a:not(&):focus-visible {
    color: var(--gold-light);
  }
  & {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 0.7rem;
    padding: 0.9rem 1.35rem;
    border-radius: 999px;
    border: 1px solid var(--gold);
    font-weight: 600;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    font-size: 0.78rem;
    transition:
      transform 0.35s ease,
      box-shadow 0.45s ease,
      background-position 0.6s ease,
      color 0.35s ease;
    background-size: 200% 100%;
  }
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 0 28px #d8aa5c50;
  }
  &:focus-visible {
    transform: translateY(-2px);
    box-shadow: 0 0 28px #d8aa5c50;
  }
  & {
    padding: 0.68rem 1rem;
    font-size: 0.69rem;
  }
  & {
    color: var(--gold-light);
    background: linear-gradient(100deg, #11100d, #1b1710);
    border-color: #d6aa61;
  }
  &:hover {
    background: #d6aa61;
    color: #0b0907;
  }
  [data-ui~="about__content"] & {
    margin-top: 0.4rem;
  }
  [data-ui~="gift-copy"] & {
    margin-top: 0.8rem;
  }
  [data-ui~="contact-copy"] & {
    margin-top: 0.7rem;
  }
  @media (max-width: 760px) {
    [data-ui~="main-nav"] > a:not(&) {
      padding: 0.75rem 0.4rem;
      border-bottom: 1px solid #c89a501e;
      font-size: 0.9rem;
    }
  }
  @media (max-width: 760px) {
    [data-ui~="main-nav"] & {
      margin-top: 0.8rem;
    }
  }
  @media (max-width: 760px) {
    [data-ui~="hero__actions"] & {
      padding: 0.8rem 1rem;
    }
  }
  @media (max-width: 390px) {
    & {
      font-size: 0.7rem;
    }
  }
  [data-ui~="hero__actions"] & {
    min-width: 310px;
    justify-content: center;
    border-color: #e3bd68;
    background: linear-gradient(110deg, #090807f2, #21190fbb 60%, #090807d9);
    color: #f3d28a;
    font: 1rem var(--serif);
    letter-spacing: 0.08em;
    text-transform: uppercase;
    box-shadow: 0 0 25px #c79a4520;
  }
  [data-ui~="hero__actions"] &:hover {
    background: linear-gradient(100deg, #a87831, #f3d58c, #a87831);
    color: #100c06;
  }
  @media (max-width: 900px) {
    [data-ui~="main-nav"] > a:not(&) {
      padding: 0.75rem 0.4rem;
      border-bottom: 1px solid #c89a501e;
      font: 0.94rem var(--serif);
    }
  }
  @media (max-width: 900px) {
    [data-ui~="main-nav"] & {
      margin-top: 0.8rem;
    }
  }
  @media (max-width: 760px) {
    [data-ui~="hero__actions"] & {
      min-width: 0;
      min-height: 54px;
      padding: 0.85rem 1.15rem;
      font-size: 0.82rem;
    }
  }
  [data-ui~="hero__actions"] & {
    border: 1px solid #e6c374;
    background: linear-gradient(105deg, #0d0b08ed, #20180fce 55%, #0d0b08ed);
    color: #f3d48f;
    box-shadow:
      0 0 26px #d8aa5c28,
      inset 0 0 16px #f4d9940c;
  }
  [data-ui~="hero__actions"] &:hover {
    background: linear-gradient(105deg, #a87831, #f3d58c 52%, #a87831);
    color: #120d06;
  }
  [data-ui~="hero__actions"] &:focus-visible {
    background: linear-gradient(105deg, #a87831, #f3d58c 52%, #a87831);
    color: #120d06;
  }
  @media (max-width: 760px) {
    [data-ui~="hero__actions"] & {
      min-width: 0;
    }
  }
`;

export const CardLink = styled.a.attrs<{ "data-ui"?: string }>({
  "data-ui": "card-link",
})`
  & {
    display: inline-flex;
    align-items: center;
    gap: 0.6rem;
    color: #795521;
    font-size: 0.75rem;
    font-weight: 700;
    letter-spacing: 0.08em;
    text-transform: uppercase;
  }
  & span {
    transition: transform 0.3s;
  }
  &:hover span {
    transform: translate(3px, -3px);
  }
  @media (min-width: 1101px) {
    [data-ui~="service-card__body"] & {
      font-size: 0.64rem;
      letter-spacing: 0.04em;
    }
  }
`;

export const Consent = styled.label.attrs<{ "data-ui"?: string }>({
  "data-ui": "consent",
})`
  [data-ui~="booking-form"] > label:not(&) {
    display: grid;
    gap: 0.35rem;
  }
  & {
    display: flex;
    align-items: flex-start;
    gap: 0.6rem;
    font-weight: 400 !important;
    font-size: 0.72rem !important;
    line-height: 1.5;
  }
  & input {
    width: 18px;
    height: 18px;
    min-height: auto;
    accent-color: #946a2b;
    margin-top: 0.1rem;
  }
  @media (min-width: 1101px) {
    & {
      font-size: 0.64rem !important;
    }
  }
`;

export const ContactCopy = styled.div.attrs<{ "data-ui"?: string }>({
  "data-ui": "contact-copy reveal",
})`
  & h2 {
    font: clamp(2.6rem, 5vw, 4.6rem)/1.08 var(--serif);
    font-weight: 400;
    margin: 0.2rem 0 0.7rem;
  }
  & {
    position: relative;
    z-index: 1;
  }
  & h2 {
    margin-bottom: 1.5rem;
  }
  & address {
    display: flex;
    align-items: flex-start;
    gap: 1rem;
    margin: 1rem 0;
    color: #4f463a;
    font-style: normal;
  }
  & address > span:first-child {
    width: 1.5rem;
    color: #a77b3b;
    font-size: 1.1rem;
  }
  & address b {
    font: 1.2rem var(--serif);
    color: #261e14;
  }
  & address small {
    color: #817767;
  }
  & [data-ui~="button"] {
    margin-top: 0.7rem;
  }
  & {
    opacity: 1;
    transform: none;
    filter: none;
  }
  @media (max-width: 760px) {
    & h2 {
      font-size: clamp(2.4rem, 11vw, 3.8rem);
    }
  }
  @media (min-width: 1101px) {
    [data-ui~="contact-section"] & h2 {
      font-size: clamp(2.6rem, 4vw, 4rem);
    }
  }
  @media (min-width: 1101px) {
    [data-ui~="contact-section"] & address {
      color: #eee4d7;
    }
  }
  @media (min-width: 1101px) {
    [data-ui~="contact-section"] & address b {
      color: #f3d9a1;
    }
  }
  @media (min-width: 1101px) {
    [data-ui~="contact-section"] & address small {
      color: #c9c0b4;
    }
  }
`;

export const ContactIndent = styled.span.attrs<{ "data-ui"?: string }>({
  "data-ui": "contact-indent",
})`
  & {
    display: block;
    margin-left: 2.5rem;
    color: #817767;
    font-size: 0.85rem;
  }
  @media (min-width: 1101px) {
    [data-ui~="contact-section"] & {
      color: #c9c0b4;
    }
  }
`;

export const ContactLine = styled.p.attrs<{ "data-ui"?: string }>({
  "data-ui": "contact-line",
})`
  & {
    display: flex;
    align-items: flex-start;
    gap: 1rem;
    margin: 1rem 0;
    color: #4f463a;
    font-style: normal;
  }
  & > span:first-child {
    width: 1.5rem;
    color: #a77b3b;
    font-size: 1.1rem;
  }
  @media (min-width: 1101px) {
    [data-ui~="contact-section"] & {
      color: #eee4d7;
    }
  }
`;

export const ContactLineA = styled.a.attrs<{ "data-ui"?: string }>({
  "data-ui": "contact-line",
})`
  & {
    display: flex;
    align-items: flex-start;
    gap: 1rem;
    margin: 1rem 0;
    color: #4f463a;
    font-style: normal;
  }
  & > span:first-child {
    width: 1.5rem;
    color: #a77b3b;
    font-size: 1.1rem;
  }
  @media (min-width: 1101px) {
    [data-ui~="contact-section"] & {
      color: #eee4d7;
    }
  }
`;

export const ContactSection = styled.section.attrs<{ "data-ui"?: string }>({
  "data-ui": "contact-section section",
})`
  & {
    position: relative;
    padding: clamp(4.5rem, 9vw, 8rem) clamp(1.25rem, 5vw, 5rem);
  }
  & {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 4rem;
    align-items: center;
    max-width: 1500px;
    margin: auto;
    background: var(--cream);
  }
  @media (max-width: 1050px) {
    & {
      gap: 2rem;
    }
  }
  @media (max-width: 760px) {
    & {
      padding: 4.7rem 1.1rem;
    }
  }
  @media (max-width: 760px) {
    & {
      grid-template-columns: 1fr;
      gap: 1.5rem;
      padding-block: 4.5rem;
    }
  }
  main > &:before {
    content: "";
    position: absolute;
    z-index: 3;
    top: -2px;
    left: 0;
    width: 100%;
    height: 34px;
    pointer-events: none;
    background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1440 70'%3E%3Cpath d='M0 35 C220 8 380 64 590 36 S930 7 1100 36 S1320 58 1440 25' fill='none' stroke='%23dfb45e' stroke-width='2'/%3E%3C/svg%3E");
    background-size: 100% 100%;
    background-repeat: no-repeat;
    filter: drop-shadow(0 0 6px #d4a84e80);
    opacity: 0.88;
    animation: sectionWaveGlow 8s ease-in-out infinite alternate;
  }
  @media (max-width: 760px) {
    main > &:before {
      height: 25px;
    }
  }
  @media (prefers-reduced-motion: reduce) {
    main > &:before {
      animation: none;
    }
  }
  @media (min-width: 1101px) {
    & {
      grid-area: contact;
    }
  }
  @media (min-width: 1101px) {
    & {
      max-width: none;
      margin: 0;
      padding: 2.5rem clamp(2rem, 7vw, 7rem);
      background:
        radial-gradient(ellipse at 82% 25%, #18202c 0, transparent 36%),
        linear-gradient(120deg, #0b0a09, #15120e 55%, #090807);
      color: #f5eee4;
      grid-template-columns: 1.1fr 0.9fr;
      gap: 3rem;
      border-top: 1px solid #bc904c;
    }
  }
  @media (min-width: 1101px) {
    & [data-ui~="contact-copy"] h2 {
      font-size: clamp(2.6rem, 4vw, 4rem);
    }
  }
  @media (min-width: 1101px) {
    & [data-ui~="contact-copy"] address {
      color: #eee4d7;
    }
  }
  @media (min-width: 1101px) {
    & [data-ui~="contact-line"] {
      color: #eee4d7;
    }
  }
  @media (min-width: 1101px) {
    & [data-ui~="contact-copy"] address b {
      color: #f3d9a1;
    }
  }
  @media (min-width: 1101px) {
    & [data-ui~="contact-copy"] address small {
      color: #c9c0b4;
    }
  }
  @media (min-width: 1101px) {
    & [data-ui~="contact-indent"] {
      color: #c9c0b4;
    }
  }
  @media (min-width: 1101px) {
    & [data-ui~="map-card"] {
      min-height: 230px;
    }
  }
  main > &:before {
    height: 42px;
    opacity: 0.85;
  }
  @media (max-width: 900px) {
    main > &:before {
      height: 28px;
    }
  }
  main > & {
    -webkit-mask-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1440 1000' preserveAspectRatio='none'%3E%3Cpath d='M0 0H1440V960 C1280 940 1160 980 960 960 S640 940 480 960 S160 980 0 950Z' fill='white'/%3E%3C/svg%3E");
    mask-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1440 1000' preserveAspectRatio='none'%3E%3Cpath d='M0 0H1440V960 C1280 940 1160 980 960 960 S640 940 480 960 S160 980 0 950Z' fill='white'/%3E%3C/svg%3E");
    -webkit-mask-size: 100% 100%;
    mask-size: 100% 100%;
    -webkit-mask-repeat: no-repeat;
    mask-repeat: no-repeat;
  }
  main > & {
    padding-bottom: clamp(5rem, 8vw, 7.5rem);
  }
  main > &:before {
    top: auto;
    bottom: 0;
    height: 54px;
    background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1440 70' preserveAspectRatio='none'%3E%3Cpath d='M0 48 C220 34 360 56 560 47 S900 31 1080 46 S1280 55 1440 39' fill='none' stroke='white' stroke-width='2'/%3E%3C/svg%3E");
    filter: drop-shadow(0 0 4px #d4a84eaa) drop-shadow(0 0 11px #d4a84e66);
    opacity: 0.88;
    animation: sectionWaveGlow 8s ease-in-out infinite alternate;
  }
  main > &:after {
    content: "";
    position: absolute;
    z-index: 4;
    left: 0;
    right: 0;
    bottom: 0;
    height: 54px;
    pointer-events: none;
    background: linear-gradient(
      90deg,
      transparent 0%,
      #bd8538 24%,
      #fff0bd 42%,
      #c6913f 56%,
      transparent 78%
    );
    background-size: 240% 100%;
    background-position: 0 50%;
    -webkit-mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1440 70' preserveAspectRatio='none'%3E%3Cpath d='M0 48 C220 34 360 56 560 47 S900 31 1080 46 S1280 55 1440 39' fill='none' stroke='white' stroke-width='3' stroke-linecap='round'/%3E%3C/svg%3E")
      center/100% 100% no-repeat;
    mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1440 70' preserveAspectRatio='none'%3E%3Cpath d='M0 48 C220 34 360 56 560 47 S900 31 1080 46 S1280 55 1440 39' fill='none' stroke='white' stroke-width='3' stroke-linecap='round'/%3E%3C/svg%3E")
      center/100% 100% no-repeat;
    filter: blur(1px) drop-shadow(0 0 8px #f4d184aa);
    animation: sectionGoldFlow 9s linear infinite;
  }
  @media (prefers-reduced-motion: reduce) {
    main > &:before {
      animation: none !important;
    }
  }
  @media (prefers-reduced-motion: reduce) {
    main > &:after {
      animation: none !important;
    }
  }
`;

export const Copyright = styled.p.attrs<{ "data-ui"?: string }>({
  "data-ui": "copyright",
})`
  & {
    grid-column: 1/-1;
    text-align: center;
    margin: 0;
    color: #8f8679;
    font-size: 0.66rem;
  }
  @media (max-width: 760px) {
    & {
      grid-column: auto;
    }
  }
`;

export const CredentialIcon = styled.span.attrs<{ "data-ui"?: string }>({
  "data-ui": "credential-icon",
})`
  & {
    font: 1.35rem var(--serif);
    color: var(--gold-light);
  }
`;

export const Credentials = styled.div.attrs<{ "data-ui"?: string }>({
  "data-ui": "credentials",
})`
  & {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 0.65rem;
    margin: 2rem 0;
  }
  & > div {
    display: flex;
    align-items: center;
    gap: 0.65rem;
    padding: 0.85rem 0.75rem;
    border: 1px solid #c49a584f;
    border-radius: 0.9rem;
    background: #fff2;
  }
  & b {
    display: block;
  }
  & small {
    display: block;
  }
  & b {
    font: 1rem var(--serif);
    color: #f4d99e;
  }
  & small {
    font-size: 0.65rem;
    color: #bfb5a7;
  }
  @media (max-width: 1050px) {
    & {
      grid-template-columns: 1fr;
    }
  }
  @media (max-width: 1050px) {
    & > div {
      max-width: 270px;
    }
  }
  @media (max-width: 760px) {
    & {
      grid-template-columns: 1fr 1fr;
      justify-items: stretch;
      text-align: left;
    }
  }
  @media (max-width: 760px) {
    & > div {
      max-width: none;
    }
  }
  @media (max-width: 760px) {
    & > div:last-child {
      grid-column: 1/-1;
      justify-self: center;
      width: calc(50% - 0.4rem);
    }
  }
  @media (max-width: 390px) {
    & {
      grid-template-columns: 1fr;
    }
  }
  @media (max-width: 390px) {
    & > div:last-child {
      grid-column: auto;
      width: 100%;
    }
  }
  @media (min-width: 1101px) {
    & {
      grid-template-columns: 1fr;
      gap: 0.4rem;
      margin: 1.2rem 0;
    }
  }
  @media (min-width: 1101px) {
    & > div {
      max-width: none;
      padding: 0.55rem 0.65rem;
    }
  }
  @media (min-width: 1101px) {
    & small {
      font-size: 0.68rem;
    }
  }
`;

export const Eyebrow = styled.p.attrs<{ "data-ui"?: string }>({
  "data-ui": "eyebrow",
})`
  & {
    margin: 0 0 0.85rem;
    color: var(--gold-light);
    text-transform: uppercase;
    letter-spacing: 0.24em;
    font-size: 0.68rem;
    font-weight: 650;
  }
  [data-ui~="about__content"] > p:not(&) {
    color: #ded4c6;
    max-width: 44rem;
  }
  [data-ui~="gift-copy"] p:not(&) {
    color: #ded4c6;
    max-width: 40rem;
  }
  @media (max-width: 760px) {
    [data-ui~="about__content"] > p:not(&) {
      font-size: 0.9rem;
    }
  }
  @media (min-width: 1101px) {
    [data-ui~="about__content"] > p:not(&) {
      font-size: 0.88rem;
    }
  }
`;

export const EyebrowEyebrowDark = styled.p.attrs<{ "data-ui"?: string }>({
  "data-ui": "eyebrow eyebrow--dark",
})`
  & {
    margin: 0 0 0.85rem;
    color: var(--gold-light);
    text-transform: uppercase;
    letter-spacing: 0.24em;
    font-size: 0.68rem;
    font-weight: 650;
  }
  & {
    color: #86602b;
  }
  [data-ui~="about__content"] > p:not(&) {
    color: #ded4c6;
    max-width: 44rem;
  }
  [data-ui~="gift-copy"] p:not(&) {
    color: #ded4c6;
    max-width: 40rem;
  }
  @media (max-width: 760px) {
    [data-ui~="about__content"] > p:not(&) {
      font-size: 0.9rem;
    }
  }
  @media (min-width: 1101px) {
    [data-ui~="about__content"] > p:not(&) {
      font-size: 0.88rem;
    }
  }
`;

export const FaqItem = styled.details.attrs<{ "data-ui"?: string }>({
  "data-ui": "faq-item reveal",
})`
  & {
    position: relative;
    border: 1px solid #bc904c76;
    border-radius: 0.9rem;
    background: #fff8ed0a;
    overflow: hidden;
    transition:
      border-color 0.3s,
      background 0.3s;
  }
  &[open] {
    background: #fff8ed0e;
    border-color: #c89a50;
  }
  & summary {
    padding: 1rem 3.2rem 1rem 1.2rem;
    cursor: pointer;
    list-style: none;
    color: #f1ddba;
    font: 1.08rem var(--serif);
  }
  & summary::-webkit-details-marker {
    display: none;
  }
  & summary:after {
    content: "＋";
    position: absolute;
    right: 1.2rem;
    color: var(--gold);
    transition: transform 0.3s;
  }
  &[open] summary:after {
    transform: rotate(45deg);
  }
  & p {
    margin: 0;
    padding: 0 1.2rem 1rem;
    color: #d4c9b9;
    font-size: 0.88rem;
    max-width: 760px;
  }
  & {
    opacity: 1;
    transform: none;
    filter: none;
  }
  @media (max-width: 760px) {
    & summary {
      font-size: 1rem;
      padding: 0.9rem 2.8rem 0.9rem 1rem;
    }
  }
  @media (max-width: 760px) {
    & p {
      font-size: 0.82rem;
      padding-inline: 1rem;
    }
  }
  @media (min-width: 1101px) {
    & summary {
      font-size: 0.9rem;
      padding: 0.78rem 2.6rem 0.78rem 1rem;
    }
  }
  @media (min-width: 1101px) {
    & p {
      font-size: 0.76rem;
    }
  }
`;

export const FaqList = styled.div.attrs<{ "data-ui"?: string }>({
  "data-ui": "faq-list",
})`
  & {
    max-width: 900px;
    margin: auto;
    display: grid;
    gap: 0.65rem;
  }
  @media (min-width: 1101px) {
    & {
      gap: 0.48rem;
    }
  }
`;

export const FinePrint = styled.p.attrs<{ "data-ui"?: string }>({
  "data-ui": "fine-print",
})`
  & {
    max-width: var(--max);
    margin: 1.1rem auto 0;
    color: #817767;
    font-size: 0.72rem;
  }
  [data-ui~="price-panel"] & {
    margin: 0.8rem 0 0;
  }
`;

export const FirstVisit = styled.section.attrs<{ "data-ui"?: string }>({
  "data-ui": "first-visit section section--dark",
})`
  & {
    position: relative;
    padding: clamp(4.5rem, 9vw, 8rem) clamp(1.25rem, 5vw, 5rem);
  }
  & {
    position: relative;
    background:
      radial-gradient(ellipse at 82% 25%, #18202c 0, transparent 36%),
      linear-gradient(120deg, #0b0a09, #15120e 55%, #090807);
    color: #f5eee4;
    overflow: hidden;
  }
  &:before {
    content: "";
    position: absolute;
    inset: -1px;
    pointer-events: none;
    background: radial-gradient(ellipse at 30% 0, #d2a15312, transparent 55%);
  }
  & {
    padding-block: clamp(4.5rem, 8vw, 7rem);
  }
  @media (max-width: 760px) {
    & {
      padding: 4.7rem 1.1rem;
    }
  }
  main > &:before {
    content: "";
    position: absolute;
    z-index: 3;
    top: -2px;
    left: 0;
    width: 100%;
    height: 34px;
    pointer-events: none;
    background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1440 70'%3E%3Cpath d='M0 35 C220 8 380 64 590 36 S930 7 1100 36 S1320 58 1440 25' fill='none' stroke='%23dfb45e' stroke-width='2'/%3E%3C/svg%3E");
    background-size: 100% 100%;
    background-repeat: no-repeat;
    filter: drop-shadow(0 0 6px #d4a84e80);
    opacity: 0.88;
    animation: sectionWaveGlow 8s ease-in-out infinite alternate;
  }
  @media (max-width: 760px) {
    main > &:before {
      height: 25px;
    }
  }
  @media (prefers-reduced-motion: reduce) {
    main > &:before {
      animation: none;
    }
  }
  @media (min-width: 1101px) {
    & {
      grid-area: faq;
    }
  }
  @media (min-width: 1101px) {
    & {
      padding: 3.2rem clamp(1.5rem, 2.8vw, 3rem);
    }
  }
  @media (min-width: 1101px) {
    & {
      padding-inline: clamp(1.2rem, 2.3vw, 2.4rem);
    }
  }
  @media (min-width: 1101px) {
    & [data-ui~="section-heading"] {
      margin-bottom: 1.4rem;
    }
  }
  main > &:before {
    height: 42px;
    opacity: 0.85;
  }
  @media (max-width: 900px) {
    main > &:before {
      height: 28px;
    }
  }
  main > & {
    -webkit-mask-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1440 1000' preserveAspectRatio='none'%3E%3Cpath d='M0 0H1440V960 C1280 940 1160 980 960 960 S640 940 480 960 S160 980 0 950Z' fill='white'/%3E%3C/svg%3E");
    mask-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1440 1000' preserveAspectRatio='none'%3E%3Cpath d='M0 0H1440V960 C1280 940 1160 980 960 960 S640 940 480 960 S160 980 0 950Z' fill='white'/%3E%3C/svg%3E");
    -webkit-mask-size: 100% 100%;
    mask-size: 100% 100%;
    -webkit-mask-repeat: no-repeat;
    mask-repeat: no-repeat;
  }
  main > & {
    padding-bottom: clamp(5rem, 8vw, 7.5rem);
  }
  main > &:before {
    top: auto;
    bottom: 0;
    height: 54px;
    background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1440 70' preserveAspectRatio='none'%3E%3Cpath d='M0 48 C220 34 360 56 560 47 S900 31 1080 46 S1280 55 1440 39' fill='none' stroke='white' stroke-width='2'/%3E%3C/svg%3E");
    filter: drop-shadow(0 0 4px #d4a84eaa) drop-shadow(0 0 11px #d4a84e66);
    opacity: 0.88;
    animation: sectionWaveGlow 8s ease-in-out infinite alternate;
  }
  main > &:after {
    content: "";
    position: absolute;
    z-index: 4;
    left: 0;
    right: 0;
    bottom: 0;
    height: 54px;
    pointer-events: none;
    background: linear-gradient(
      90deg,
      transparent 0%,
      #bd8538 24%,
      #fff0bd 42%,
      #c6913f 56%,
      transparent 78%
    );
    background-size: 240% 100%;
    background-position: 0 50%;
    -webkit-mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1440 70' preserveAspectRatio='none'%3E%3Cpath d='M0 48 C220 34 360 56 560 47 S900 31 1080 46 S1280 55 1440 39' fill='none' stroke='white' stroke-width='3' stroke-linecap='round'/%3E%3C/svg%3E")
      center/100% 100% no-repeat;
    mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1440 70' preserveAspectRatio='none'%3E%3Cpath d='M0 48 C220 34 360 56 560 47 S900 31 1080 46 S1280 55 1440 39' fill='none' stroke='white' stroke-width='3' stroke-linecap='round'/%3E%3C/svg%3E")
      center/100% 100% no-repeat;
    filter: blur(1px) drop-shadow(0 0 8px #f4d184aa);
    animation: sectionGoldFlow 9s linear infinite;
  }
  @media (prefers-reduced-motion: reduce) {
    main > &:before {
      animation: none !important;
    }
  }
  @media (prefers-reduced-motion: reduce) {
    main > &:after {
      animation: none !important;
    }
  }
`;

export const FlowLineFlowLineFooter = styled.svg.attrs<{ "data-ui"?: string }>({
  "data-ui": "flow-line flow-line--footer",
})`
  & {
    position: absolute;
    left: 0;
    width: 100%;
    height: 64px;
    z-index: 8;
    pointer-events: none;
  }
  & path {
    stroke-dasharray: 13 16;
    animation: waveFlow 18s linear infinite;
  }
  & {
    position: static;
    height: 30px;
    display: block;
    background: var(--ink);
    filter: drop-shadow(0 0 7px #d6a65270);
  }
  @media (max-width: 760px) {
    & {
      height: 42px;
    }
  }
  @media (max-width: 760px) {
    & {
      height: 24px;
    }
  }
  & path {
    stroke-dasharray: none;
    animation: none;
  }
  & [data-ui~="wave-base"] {
    opacity: 0.66;
  }
  & [data-ui~="wave-glint"] {
    stroke-dasharray: 115 1325;
    stroke-dashoffset: 0;
    opacity: 0.95;
    animation: goldWaveTravel 20s linear infinite;
  }
  & {
    position: relative;
    display: block;
    margin-top: -3rem;
    height: 68px;
    z-index: 4;
    filter: drop-shadow(0 0 8px #dcae5a80);
  }
  @media (prefers-reduced-motion: reduce) {
    & [data-ui~="wave-glint"] {
      animation: none;
      stroke-dasharray: none;
    }
  }
  & path[data-ui~="wave-base"] {
    stroke-dasharray: none;
    stroke-width: 2.4;
    filter: drop-shadow(0 0 4px #e3bd68aa);
  }
  & path[data-ui~="wave-glint"] {
    stroke: #fff4d2;
    stroke-width: 3.2;
    stroke-linecap: round;
    stroke-dasharray: 105 1335;
    stroke-dashoffset: 0;
    filter: blur(0.6px) drop-shadow(0 0 8px #fff0bd);
    animation: waveFlow 8s linear infinite;
  }
  @media (prefers-reduced-motion: reduce) {
    & path[data-ui~="wave-glint"] {
      animation: none !important;
    }
  }
`;

export const FlowLineFlowLineHero = styled.svg.attrs<{ "data-ui"?: string }>({
  "data-ui": "flow-line flow-line--hero",
})`
  & {
    position: absolute;
    left: 0;
    width: 100%;
    height: 64px;
    z-index: 8;
    pointer-events: none;
  }
  & {
    bottom: -2px;
    filter: drop-shadow(0 0 7px #d6a65288);
  }
  & path {
    stroke-dasharray: 13 16;
    animation: waveFlow 18s linear infinite;
  }
  @media (max-width: 760px) {
    & {
      height: 42px;
    }
  }
  & {
    height: 72px;
    filter: drop-shadow(0 0 8px #f4d184aa);
  }
  & path {
    stroke-dasharray: none;
    animation: none;
  }
  & [data-ui~="wave-base"] {
    opacity: 0.66;
  }
  & [data-ui~="wave-glint"] {
    stroke-dasharray: 115 1325;
    stroke-dashoffset: 0;
    opacity: 0.95;
    animation: goldWaveTravel 20s linear infinite;
  }
  & {
    height: 74px;
    bottom: -2px;
    filter: drop-shadow(0 0 9px #e2b65f99);
  }
  @media (max-width: 900px) {
    & {
      height: 54px;
    }
  }
  @media (prefers-reduced-motion: reduce) {
    & [data-ui~="wave-glint"] {
      animation: none;
      stroke-dasharray: none;
    }
  }
  & path[data-ui~="wave-base"] {
    stroke-dasharray: none;
    stroke-width: 2.4;
    filter: drop-shadow(0 0 4px #e3bd68aa);
  }
  & path[data-ui~="wave-glint"] {
    stroke: #fff4d2;
    stroke-width: 3.2;
    stroke-linecap: round;
    stroke-dasharray: 105 1335;
    stroke-dashoffset: 0;
    filter: blur(0.6px) drop-shadow(0 0 8px #fff0bd);
    animation: waveFlow 8s linear infinite;
  }
  @media (prefers-reduced-motion: reduce) {
    & path[data-ui~="wave-glint"] {
      animation: none !important;
    }
  }
`;

export const FooterBrand = styled.a.attrs<{ "data-ui"?: string }>({
  "data-ui": "footer-brand",
})`
  & {
    display: flex;
    align-items: center;
    gap: 0.8rem;
    color: var(--gold-light);
    font: 1.05rem var(--serif);
  }
  & img {
    border-radius: 50%;
    width: 56px;
    height: 56px;
    object-fit: cover;
    border: 1px solid var(--gold);
  }
  @media (max-width: 760px) {
    & {
      flex-direction: column;
      gap: 0.4rem;
    }
  }
`;

export const FooterLinks = styled.div.attrs<{ "data-ui"?: string }>({
  "data-ui": "footer-links",
})`
  & {
    display: flex;
    gap: 1.5rem;
    font-size: 0.78rem;
  }
  & a:hover {
    color: var(--gold-light);
  }
  @media (max-width: 760px) {
    & {
      flex-wrap: wrap;
      justify-content: center;
      gap: 1rem;
    }
  }
`;

export const FormRow = styled.div.attrs<{ "data-ui"?: string }>({
  "data-ui": "form-row",
})`
  & {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 0.8rem;
  }
  & > div {
    display: grid;
    gap: 0.35rem;
  }
  @media (max-width: 760px) {
    & {
      grid-template-columns: 1fr 1fr;
      gap: 0.6rem;
    }
  }
  @media (max-width: 390px) {
    & {
      grid-template-columns: 1fr;
    }
  }
  @media (min-width: 1101px) {
    [data-ui~="booking-form"] & {
      gap: 0.45rem;
    }
  }
`;

export const FormStatus = styled.p.attrs<{ "data-ui"?: string }>({
  "data-ui": "form-status",
})`
  & {
    font-size: 0.69rem !important;
    color: #6d604d !important;
    margin: 0.1rem 0 0 !important;
  }
`;

export const Gallery = styled.div.attrs<{ "data-ui"?: string }>({
  "data-ui": "gallery",
})`
  & {
    max-width: var(--max);
    margin: auto;
  }
`;

export const GalleryControls = styled.div.attrs<{ "data-ui"?: string }>({
  "data-ui": "gallery-controls",
})`
  & {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 1.3rem;
    margin-top: 0.8rem;
  }
  @media (min-width: 1101px) {
    & {
      margin-top: 0.25rem;
    }
  }
`;

export const GalleryDots = styled.div.attrs<{ "data-ui"?: string }>({
  "data-ui": "gallery-dots",
})`
  & {
    display: flex;
    gap: 0.5rem;
  }
  & span {
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background: #c9b89d;
    transition:
      width 0.3s,
      background 0.3s;
  }
  & span[data-ui~="is-active"] {
    width: 21px;
    border-radius: 9px;
    background: #bd8e4a;
  }
`;

export const GalleryItem = styled.button.attrs<{ "data-ui"?: string }>({
  "data-ui": "gallery-item",
})`
  & {
    position: relative;
    min-width: 0;
    overflow: hidden;
    padding: 0;
    aspect-ratio: 1.45;
    border: 1px solid #c59b5e;
    border-radius: 1.2rem;
    background: #16120c;
    scroll-snap-align: center;
    text-align: left;
    cursor: zoom-in;
  }
  &:after {
    content: "";
    position: absolute;
    inset: 35% 0 0;
    background: linear-gradient(transparent, #090807c9);
  }
  & img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 1.2s cubic-bezier(0.2, 0.7, 0.2, 1);
  }
  &:nth-child(3) img {
    object-fit: cover;
    object-position: center 28%;
    background: #17120c;
  }
  &:hover img {
    transform: scale(1.045);
  }
  & span {
    position: absolute;
    z-index: 1;
    left: 1rem;
    bottom: 0.85rem;
    color: white;
    font: 1.1rem var(--serif);
  }
  @media (max-width: 760px) {
    & {
      aspect-ratio: 1.15;
    }
  }
  @media (min-width: 1101px) {
    & {
      aspect-ratio: 1.15;
      border-radius: 0.9rem;
    }
  }
  @media (min-width: 1101px) {
    & span {
      left: 0.65rem;
      bottom: 0.6rem;
      font-size: 0.92rem;
    }
  }
`;

export const GalleryTrack = styled.div.attrs<{ "data-ui"?: string }>({
  "data-ui": "gallery-track",
})`
  & {
    display: grid;
    grid-auto-columns: minmax(280px, 1fr);
    grid-auto-flow: column;
    gap: 1rem;
    overflow-x: auto;
    overscroll-behavior-x: contain;
    scroll-snap-type: x mandatory;
    scrollbar-width: none;
    cursor: grab;
    padding: 0.5rem 0 1rem;
  }
  &::-webkit-scrollbar {
    display: none;
  }
  &[data-ui~="is-dragging"] {
    cursor: grabbing;
    scroll-snap-type: none;
  }
  @media (max-width: 760px) {
    & {
      grid-auto-columns: 84%;
      gap: 0.75rem;
    }
  }
  @media (prefers-reduced-motion: reduce) {
    & {
      scroll-snap-type: x proximity;
    }
  }
  @media (min-width: 1101px) {
    & {
      grid-auto-columns: minmax(0, 1fr);
      gap: 0.55rem;
    }
  }
`;

export const GoldShimmer = styled.h1.attrs<{ "data-ui"?: string }>({
  "data-ui": "gold-shimmer",
})`
  & {
    color: var(--gold-light);
    background: linear-gradient(
      100deg,
      #9b6a2a 5%,
      #f6dfaa 24%,
      #c18a3d 43%,
      #fff2c7 58%,
      #b07b32 79%,
      #f4d996 94%
    );
    background-size: 230% auto;
    background-clip: text;
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    animation: goldFlow 9s ease-in-out infinite;
  }
`;

export const GoldShimmerH2 = styled.h2.attrs<{ "data-ui"?: string }>({
  "data-ui": "gold-shimmer",
})`
  & {
    color: var(--gold-light);
    background: linear-gradient(
      100deg,
      #9b6a2a 5%,
      #f6dfaa 24%,
      #c18a3d 43%,
      #fff2c7 58%,
      #b07b32 79%,
      #f4d996 94%
    );
    background-size: 230% auto;
    background-clip: text;
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    animation: goldFlow 9s ease-in-out infinite;
  }
`;

export const HeaderWave = styled.svg.attrs<{ "data-ui"?: string }>({
  "data-ui": "header-wave",
})`
  & {
    position: absolute;
    left: 0;
    bottom: -32px;
    width: 100%;
    height: 66px;
    z-index: 2;
    pointer-events: none;
    overflow: visible;
    filter: drop-shadow(0 0 7px #e6bd6a88);
  }
  @media (max-width: 900px) {
    & {
      bottom: -25px;
      height: 52px;
    }
  }
`;

export const Hero = styled.section.attrs<{ "data-ui"?: string }>({
  "data-ui": "hero",
})`
  & {
    position: relative;
    isolation: isolate;
    min-height: calc(100svh - 86px);
    overflow: hidden;
    background: #0a0908;
    color: var(--white);
    display: flex;
    align-items: center;
    padding: clamp(3rem, 8vh, 7rem) clamp(1.5rem, 8vw, 8rem) 8rem;
  }
  &:after {
    content: "";
    position: absolute;
    inset: 0;
    z-index: -1;
    background:
      radial-gradient(ellipse at 74% 60%, #bb833022, transparent 45%),
      linear-gradient(120deg, transparent 45%, #18202b25 72%, transparent);
    pointer-events: none;
  }
  & h1 {
    font: clamp(3.8rem, 8.5vw, 8.4rem)/0.95 var(--serif);
    font-weight: 400;
    letter-spacing: -0.04em;
    margin: 0.2rem 0 1.5rem;
  }
  @media (min-width: 1500px) {
    & {
      padding-inline: max(8rem, calc((100vw - 1300px) / 2));
    }
  }
  @media (max-width: 760px) {
    & {
      min-height: calc(100svh - 70px);
      align-items: flex-start;
      padding: clamp(2.8rem, 9vh, 5rem) 1.25rem 7rem;
    }
  }
  @media (max-width: 760px) {
    & h1 {
      font-size: clamp(3.6rem, 16vw, 6.3rem);
      margin-bottom: 1rem;
    }
  }
  & {
    min-height: calc(100svh - 94px);
    padding: clamp(4rem, 9vh, 7rem) clamp(2.5rem, 7vw, 7.5rem) 8rem;
  }
  & h1 {
    max-width: 100%;
    font-size: clamp(3.7rem, 5.5vw, 6.6rem);
    font-style: italic;
    font-weight: 400;
    letter-spacing: 0.015em;
    text-transform: uppercase;
    line-height: 0.98;
    margin: 0.2rem 0 0.45rem;
    white-space: nowrap;
  }
  & h1:after {
    content: "";
    display: block;
    width: min(78%, 450px);
    height: 22px;
    margin: 0.45rem 0 0.8rem;
    background: linear-gradient(
      90deg,
      #9b6a2a,
      #ffe8a6,
      #bf8b3e 68%,
      transparent
    );
    clip-path: polygon(
      0 45%,
      42% 45%,
      47% 0,
      52% 100%,
      57% 45%,
      100% 45%,
      100% 55%,
      57% 55%,
      52% 100%,
      47% 0,
      42% 55%,
      0 55%
    );
  }
  @media (max-width: 1100px) and (min-width: 901px) {
    & h1 {
      font-size: clamp(3.5rem, 5.5vw, 5.2rem);
    }
  }
  @media (max-width: 900px) {
    & {
      min-height: calc(100svh - 70px);
      align-items: flex-start;
      padding: clamp(3.3rem, 8vh, 5rem) 1.6rem 17rem;
    }
  }
  @media (max-width: 900px) {
    & h1 {
      font-size: clamp(3.3rem, 8.5vw, 5.5rem);
      white-space: normal;
      margin-bottom: 0.4rem;
    }
  }
  @media (max-width: 900px) {
    & h1:after {
      width: 75%;
      margin: 0.3rem 0 0.65rem;
    }
  }
  @media (max-width: 760px) {
    & {
      min-height: calc(100svh - 70px);
      padding: 2.8rem 1.2rem 16.5rem;
    }
  }
  @media (max-width: 760px) {
    & h1 {
      font-size: clamp(3.25rem, 12.5vw, 4.7rem);
      line-height: 1.02;
    }
  }
  @media (max-width: 390px) {
    & {
      padding-inline: 1rem;
      padding-bottom: 15rem;
    }
  }
  @media (max-width: 390px) {
    & h1 {
      font-size: 3.05rem;
    }
  }
  @media (max-width: 900px) {
    & h1 {
      font-size: clamp(2.45rem, 6.8vw, 3.8rem);
      white-space: nowrap;
    }
  }
  @media (max-width: 760px) {
    & h1 {
      font-size: clamp(2.35rem, 9.5vw, 3.35rem);
      white-space: nowrap;
    }
  }
  @media (max-width: 390px) {
    & h1 {
      font-size: clamp(2.1rem, 9.3vw, 2.4rem);
    }
  }
  @media (min-width: 1101px) {
    & {
      grid-area: hero;
    }
  }
  & {
    overflow: hidden;
  }
  & h1 {
    font-size: clamp(3.35rem, 4.8vw, 5.2rem);
    line-height: 1;
    letter-spacing: 0.01em;
    white-space: nowrap;
    margin: 0.2rem 0 0.15rem;
  }
  & h1:after {
    display: none;
  }
  @media (max-width: 1100px) and (min-width: 901px) {
    & h1 {
      font-size: clamp(3.1rem, 5vw, 4.4rem);
    }
  }
  @media (max-width: 900px) {
    & {
      overflow: hidden;
    }
  }
  @media (max-width: 900px) {
    & h1 {
      font-size: clamp(2.35rem, 6.8vw, 3.8rem);
      white-space: nowrap;
    }
  }
  @media (max-width: 760px) {
    & h1 {
      font-size: clamp(2.15rem, 8.9vw, 3.25rem);
      white-space: nowrap;
    }
  }
  @media (max-width: 390px) {
    & h1 {
      font-size: clamp(2rem, 8.8vw, 2.25rem);
    }
  }
  & {
    -webkit-mask-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1440 1000' preserveAspectRatio='none'%3E%3Cpath d='M0 0H1440V960 C1280 940 1160 980 960 960 S640 940 480 960 S160 980 0 950Z' fill='white'/%3E%3C/svg%3E");
    mask-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1440 1000' preserveAspectRatio='none'%3E%3Cpath d='M0 0H1440V960 C1280 940 1160 980 960 960 S640 940 480 960 S160 980 0 950Z' fill='white'/%3E%3C/svg%3E");
    -webkit-mask-size: 100% 100%;
    mask-size: 100% 100%;
    -webkit-mask-repeat: no-repeat;
    mask-repeat: no-repeat;
  }
`;

export const HeroActions = styled.div.attrs<{ "data-ui"?: string }>({
  "data-ui": "hero__actions",
})`
  & {
    display: flex;
    align-items: center;
    gap: 1.5rem;
    flex-wrap: wrap;
  }
  @media (max-width: 760px) {
    & {
      gap: 0.85rem;
      align-items: flex-start;
      flex-direction: column;
    }
  }
  @media (max-width: 760px) {
    & [data-ui~="button"] {
      padding: 0.8rem 1rem;
    }
  }
  & [data-ui~="text-link"] {
    display: none;
  }
  & [data-ui~="button"] {
    min-width: 310px;
    justify-content: center;
    border-color: #e3bd68;
    background: linear-gradient(110deg, #090807f2, #21190fbb 60%, #090807d9);
    color: #f3d28a;
    font: 1rem var(--serif);
    letter-spacing: 0.08em;
    text-transform: uppercase;
    box-shadow: 0 0 25px #c79a4520;
  }
  & [data-ui~="button"]:hover {
    background: linear-gradient(100deg, #a87831, #f3d58c, #a87831);
    color: #100c06;
  }
  @media (max-width: 760px) {
    & [data-ui~="button"] {
      min-width: 0;
      min-height: 54px;
      padding: 0.85rem 1.15rem;
      font-size: 0.82rem;
    }
  }
  & [data-ui~="button"] {
    border: 1px solid #e6c374;
    background: linear-gradient(105deg, #0d0b08ed, #20180fce 55%, #0d0b08ed);
    color: #f3d48f;
    box-shadow:
      0 0 26px #d8aa5c28,
      inset 0 0 16px #f4d9940c;
  }
  & [data-ui~="button"]:hover {
    background: linear-gradient(105deg, #a87831, #f3d58c 52%, #a87831);
    color: #120d06;
  }
  & [data-ui~="button"]:focus-visible {
    background: linear-gradient(105deg, #a87831, #f3d58c 52%, #a87831);
    color: #120d06;
  }
  & [data-ui~="icon-calendar"] {
    width: 1.28rem;
    height: 1.28rem;
    flex: none;
  }
  @media (max-width: 760px) {
    & [data-ui~="button"] {
      min-width: 0;
    }
  }
`;

export const HeroContent = styled.div.attrs<{ "data-ui"?: string }>({
  "data-ui": "hero__content",
})`
  & {
    position: relative;
    z-index: 5;
    width: min(48%, 600px);
    margin-top: -1.5rem;
    animation: enterLeft 1.3s cubic-bezier(0.2, 0.8, 0.2, 1) both;
  }
  @media (max-width: 1050px) {
    & {
      width: 54%;
    }
  }
  @media (max-width: 760px) {
    & {
      width: 100%;
      max-width: 560px;
      margin: 0;
      z-index: 5;
    }
  }
  @media (max-width: 390px) {
    & {
      max-width: 95%;
    }
  }
  & {
    width: min(48%, 710px);
    margin-top: -1.6rem;
  }
  @media (max-width: 1100px) and (min-width: 901px) {
    & {
      width: 51%;
    }
  }
  @media (max-width: 900px) {
    & {
      width: min(72%, 600px);
      max-width: 600px;
      margin: 0;
      z-index: 5;
    }
  }
  @media (max-width: 760px) {
    & {
      width: 100%;
      max-width: 510px;
    }
  }
  & {
    width: min(54%, 820px);
  }
  @media (max-width: 1100px) and (min-width: 901px) {
    & {
      width: min(56%, 680px);
    }
  }
  @media (max-width: 900px) {
    & {
      width: min(78%, 600px);
    }
  }
  & {
    position: relative;
    z-index: 5;
  }
  @media (max-width: 900px) {
    & {
      z-index: 5;
    }
  }
  @media (min-width: 1101px) {
    & {
      position: relative;
      z-index: 10 !important;
    }
  }
`;

export const HeroCopy = styled.p.attrs<{ "data-ui"?: string }>({
  "data-ui": "hero__copy",
})`
  & {
    max-width: 27rem;
    color: #eee5d9;
    font-size: 1rem;
    margin: 0 0 1.6rem;
  }
  @media (max-width: 760px) {
    & {
      font-size: 0.88rem;
      max-width: 19rem;
    }
  }
  @media (max-width: 390px) {
    & {
      max-width: 15rem;
    }
  }
  & {
    max-width: 36rem;
    font: clamp(1rem, 1.3vw, 1.22rem)/1.55 var(--serif);
    color: #f3e8d8;
    margin-bottom: 1.45rem;
  }
  @media (max-width: 900px) {
    & {
      font-size: 0.96rem;
      max-width: 25rem;
    }
  }
  @media (max-width: 760px) {
    & {
      font-size: 0.88rem;
      max-width: 20rem;
    }
  }
  & {
    max-width: 29rem;
  }
`;

export const HeroLead = styled.p.attrs<{ "data-ui"?: string }>({
  "data-ui": "hero__lead",
})`
  & {
    font: clamp(1.2rem, 2vw, 1.8rem)/1.35 var(--serif);
    color: #fff8e9;
    max-width: 38rem;
    margin: 0 0 1rem;
  }
  @media (max-width: 760px) {
    & {
      font-size: 1.35rem;
      max-width: 20rem;
    }
  }
  & {
    max-width: 43rem;
    font-size: clamp(1.25rem, 2vw, 1.8rem);
    font-style: italic;
    line-height: 1.35;
    margin-bottom: 0.85rem;
  }
  @media (max-width: 900px) {
    & {
      font-size: clamp(1.15rem, 3vw, 1.55rem);
      max-width: 27rem;
    }
  }
  @media (max-width: 760px) {
    & {
      font-size: 1.2rem;
      max-width: 22rem;
    }
  }
  & {
    max-width: 33rem;
  }
`;

export const HeroOrnament = styled.div.attrs<{ "data-ui"?: string }>({
  "data-ui": "hero__ornament",
})`
  & {
    display: flex;
    align-items: center;
    gap: 0.55rem;
    width: min(78%, 450px);
    height: 24px;
    margin: 0.25rem 0 0.75rem;
    color: #e3bd70;
  }
  & span {
    height: 1px;
    flex: 1;
    background: linear-gradient(90deg, transparent, #a77b38 22%, #f4d893);
  }
  & span:last-child {
    background: linear-gradient(90deg, #f4d893, #a77b38 78%, transparent);
  }
  & svg {
    width: 30px;
    height: 24px;
    flex: none;
    filter: drop-shadow(0 0 5px #e2bd7266);
  }
  @media (max-width: 900px) {
    & {
      width: 72%;
      height: 20px;
      margin: 0.2rem 0 0.55rem;
    }
  }
  @media (max-width: 900px) {
    & svg {
      width: 26px;
      height: 20px;
    }
  }
  @media (max-width: 760px) {
    & {
      width: 76%;
    }
  }
`;

export const HeroScene = styled.div.attrs<{ "data-ui"?: string }>({
  "data-ui": "hero-scene",
})`
  & {
    position: absolute;
    inset: 0;
    z-index: 0;
    overflow: hidden;
    pointer-events: none;
  }
  & [data-ui~="hero__veil"] {
    inset: 0;
    z-index: 1;
    background:
      linear-gradient(
        90deg,
        #090807ec 0%,
        #090807d1 28%,
        #09080774 47%,
        #09080718 72%,
        #0908070a 100%
      ),
      linear-gradient(0deg, #090807a2 0%, transparent 42%, #09080744 100%);
  }
  @media (max-width: 760px) {
    & [data-ui~="hero__veil"] {
      background:
        linear-gradient(
          180deg,
          #090807e8 0%,
          #090807bd 35%,
          #09080756 62%,
          #090807be 100%
        ),
        linear-gradient(90deg, #0908076e, transparent);
    }
  }
  @media (min-width: 1101px) {
    & {
      z-index: 1;
    }
  }
`;

export const HeroSceneLayerHeroSceneOwner = styled.svg.attrs<{
  "data-ui"?: string;
}>({ "data-ui": "hero-scene__layer hero-scene__owner" })`
  & {
    position: absolute;
    display: block;
    overflow: visible;
  }
  & {
    z-index: 2;
    right: 14%;
    bottom: -3%;
    height: min(92vh, 890px);
    width: auto;
    filter: drop-shadow(0 18px 34px #0009);
    transform-origin: 50% 100%;
    animation: ownerLayerAssemble 1.45s 0.42s cubic-bezier(0.18, 0.75, 0.22, 1)
      both;
  }
  @media (max-width: 1100px) and (min-width: 901px) {
    & {
      right: 11%;
      height: min(88vh, 780px);
    }
  }
  @media (max-width: 900px) {
    & {
      right: -2%;
      bottom: -2%;
      height: min(58vh, 500px);
    }
  }
  @media (max-width: 760px) {
    & {
      right: -4%;
      height: min(56vh, 470px);
    }
  }
  @media (prefers-reduced-motion: reduce) {
    & {
      animation: none;
      filter: none;
      opacity: 1;
      transform: none;
    }
  }
  & {
    right: 10%;
  }
  @media (max-width: 900px) {
    & {
      right: -2%;
    }
  }
  @media (max-width: 760px) {
    & {
      right: -4%;
    }
  }
`;

export const HeroSceneLayerHeroSceneRoom = styled.svg.attrs<{
  "data-ui"?: string;
}>({ "data-ui": "hero-scene__layer hero-scene__room" })`
  & {
    position: absolute;
    display: block;
    overflow: visible;
  }
  & {
    inset: 0;
    width: 100%;
    height: 100%;
    z-index: 0;
    filter: brightness(0.82);
    transform: scale(1.035);
    animation:
      roomSceneReveal 1.45s ease-out both,
      roomEase 22s 1.45s ease-in-out infinite alternate;
  }
  @media (max-width: 900px) {
    & {
      object-position: 58% center;
    }
  }
  @media (prefers-reduced-motion: reduce) {
    & {
      animation: none;
      filter: none;
      opacity: 1;
      transform: none;
    }
  }
`;

export const HeroSceneLayerHeroSceneTable = styled.svg.attrs<{
  "data-ui"?: string;
}>({ "data-ui": "hero-scene__layer hero-scene__table" })`
  & {
    position: absolute;
    display: block;
    overflow: visible;
  }
  & {
    z-index: 3;
    right: -6%;
    bottom: -9%;
    width: min(92vw, 1700px);
    height: auto;
    filter: drop-shadow(0 18px 24px #0008);
    transform-origin: 70% 100%;
    animation: tableLayerAssemble 1.55s 0.86s cubic-bezier(0.18, 0.75, 0.22, 1)
      both;
  }
  @media (max-width: 1100px) and (min-width: 901px) {
    & {
      width: min(94vw, 1300px);
      right: -8%;
      bottom: -7%;
    }
  }
  @media (max-width: 900px) {
    & {
      width: min(110vw, 740px);
      right: -20%;
      bottom: -3%;
    }
  }
  @media (max-width: 760px) {
    & {
      width: min(112vw, 650px);
      right: -22%;
      bottom: -2%;
    }
  }
  @media (prefers-reduced-motion: reduce) {
    & {
      animation: none;
      filter: none;
      opacity: 1;
      transform: none;
    }
  }
  & {
    right: -13%;
  }
  @media (min-width: 1600px) {
    & {
      right: -7%;
    }
  }
  @media (max-width: 900px) {
    & {
      right: -20%;
    }
  }
  @media (max-width: 760px) {
    & {
      right: -22%;
    }
  }
  @media (min-width: 1101px) {
    & {
      bottom: -23%;
      right: -13%;
    }
  }
  @media (min-width: 1101px) {
    & {
      bottom: -27%;
    }
  }
  @media (max-width: 1100px) and (min-width: 901px) {
    & {
      bottom: -16%;
    }
  }
  @media (max-width: 900px) {
    & {
      bottom: -5%;
    }
  }
  @media (max-width: 760px) {
    & {
      bottom: -5%;
    }
  }
  @media (min-width: 1101px) {
    & {
      width: min(88vw, 1680px);
      right: clamp(-520px, -38vw, -300px);
      bottom: -34%;
    }
  }
  @media (max-width: 1100px) and (min-width: 901px) {
    & {
      width: min(82vw, 1020px);
      right: -32%;
      bottom: -19%;
    }
  }
  @media (max-width: 900px) {
    & {
      width: min(105vw, 610px);
      right: -24%;
      bottom: -9%;
    }
  }
  @media (max-width: 760px) {
    & {
      width: min(105vw, 610px);
      right: -24%;
      bottom: -9%;
    }
  }
  @media (max-width: 390px) {
    & {
      width: 105vw;
      right: -27%;
      bottom: -9%;
    }
  }
  @media (min-width: 1101px) and (max-width: 1599px) {
    & {
      right: clamp(-460px, -30vw, -400px);
    }
  }
`;

export const HeroScrollNote = styled.div.attrs<{ "data-ui"?: string }>({
  "data-ui": "hero__scroll-note",
})`
  & {
    position: absolute;
    z-index: 5;
    bottom: 2.6rem;
    left: clamp(1.5rem, 8vw, 8rem);
    display: flex;
    align-items: center;
    gap: 0.7rem;
    color: #cfc4b4;
    font-size: 0.66rem;
    letter-spacing: 0.16em;
    text-transform: uppercase;
  }
  & span {
    width: 32px;
    height: 1px;
    background: var(--gold);
    box-shadow: 0 0 12px var(--gold);
  }
  @media (max-width: 760px) {
    & {
      display: none;
    }
  }
  & {
    bottom: 2.4rem;
  }
  @media (max-width: 900px) {
    & {
      display: none;
    }
  }
`;

export const HeroVeil = styled.div.attrs<{ "data-ui"?: string }>({
  "data-ui": "hero__veil",
})`
  & {
    position: absolute;
    inset: 0;
    z-index: -2;
    background:
      linear-gradient(
        90deg,
        #090807f2 0%,
        #090807df 31%,
        #09080783 53%,
        #09080720 80%
      ),
      linear-gradient(0deg, #0908079c 0%, transparent 42%, #09080763 100%);
  }
  @media (max-width: 760px) {
    & {
      background:
        linear-gradient(
          180deg,
          #090807e8 0%,
          #090807ad 36%,
          #0908074a 62%,
          #090807bd 100%
        ),
        linear-gradient(90deg, #0908075c, transparent);
    }
  }
  @media (max-width: 760px) {
    & {
      z-index: -2;
    }
  }
  & {
    background:
      linear-gradient(
        90deg,
        #090807f5 0%,
        #090807ea 30%,
        #090807b8 48%,
        #09080735 70%,
        #09080710 100%
      ),
      linear-gradient(0deg, #090807a8 0%, transparent 42%, #09080750 100%);
  }
  @media (max-width: 900px) {
    & {
      background:
        linear-gradient(
          180deg,
          #090807ed 0%,
          #090807d4 40%,
          #0908075f 70%,
          #090807bd 100%
        ),
        linear-gradient(90deg, #09080773, transparent);
    }
  }
  [data-ui~="hero-scene"] & {
    inset: 0;
    z-index: 1;
    background:
      linear-gradient(
        90deg,
        #090807ec 0%,
        #090807d1 28%,
        #09080774 47%,
        #09080718 72%,
        #0908070a 100%
      ),
      linear-gradient(0deg, #090807a2 0%, transparent 42%, #09080744 100%);
  }
  @media (max-width: 760px) {
    [data-ui~="hero-scene"] & {
      background:
        linear-gradient(
          180deg,
          #090807e8 0%,
          #090807bd 35%,
          #09080756 62%,
          #090807be 100%
        ),
        linear-gradient(90deg, #0908076e, transparent);
    }
  }
`;

export const IconCalendar = styled.svg.attrs<{ "data-ui"?: string }>({
  "data-ui": "icon-calendar",
})`
  [data-ui~="hero__actions"] & {
    width: 1.28rem;
    height: 1.28rem;
    flex: none;
  }
`;

export const IsActive = styled.span.attrs<{ "data-ui"?: string }>({
  "data-ui": "is-active",
})`
  [data-ui~="gallery-dots"] span& {
    width: 21px;
    border-radius: 9px;
    background: #bd8e4a;
  }
`;

export const Lightbox = styled.dialog.attrs<{ "data-ui"?: string }>({
  "data-ui": "lightbox",
})`
  & {
    position: fixed;
    z-index: 200;
    inset: 0;
    max-width: min(94vw, 1200px);
    max-height: 90vh;
    padding: 1rem;
    border: 1px solid #c89a50;
    border-radius: 1rem;
    background: #0b0a09;
    color: white;
    box-shadow: 0 30px 100px #000b;
  }
  &::backdrop {
    background: #050403e8;
    backdrop-filter: blur(8px);
  }
  & img {
    max-width: 88vw;
    max-height: 82vh;
    object-fit: contain;
    border-radius: 0.5rem;
  }
  @media (max-width: 760px) {
    & {
      padding: 0.5rem;
    }
  }
  @media (max-width: 760px) {
    & img {
      max-width: 91vw;
      max-height: 80vh;
    }
  }
`;

export const LightboxClose = styled.button.attrs<{ "data-ui"?: string }>({
  "data-ui": "lightbox-close",
})`
  & {
    position: absolute;
    z-index: 2;
    right: 0.7rem;
    top: 0.7rem;
    width: 40px;
    height: 40px;
    border: 1px solid #c89a50;
    border-radius: 50%;
    background: #0b0a09;
    color: #f4d99e;
    font-size: 1.5rem;
    cursor: pointer;
  }
`;

export const MainNav = styled.nav.attrs<{ "data-ui"?: string }>({
  "data-ui": "main-nav",
})`
  & {
    display: flex;
    align-items: center;
    gap: clamp(0.8rem, 2vw, 2rem);
    font-size: 0.84rem;
    color: #f5f0e9;
  }
  & > a:not([data-ui~="button"]) {
    transition: color 0.35s ease;
  }
  & > a:not([data-ui~="button"]):hover {
    color: var(--gold-light);
  }
  & > a:not([data-ui~="button"]):focus-visible {
    color: var(--gold-light);
  }
  @media (max-width: 1050px) {
    & {
      gap: 0.9rem;
      font-size: 0.76rem;
    }
  }
  @media (max-width: 760px) {
    & {
      position: absolute;
      top: calc(100% + 1px);
      left: 0;
      right: 0;
      display: grid;
      gap: 0;
      padding: 0.4rem 1rem 1rem;
      background: #0b0a09f7;
      border-bottom: 1px solid #bd914e;
      backdrop-filter: blur(14px);
      transform: translateY(-8px);
      opacity: 0;
      pointer-events: none;
      transition:
        opacity 0.25s,
        transform 0.25s;
    }
  }
  @media (max-width: 760px) {
    &[data-ui~="is-open"] {
      opacity: 1;
      transform: translateY(0);
      pointer-events: auto;
    }
  }
  @media (max-width: 760px) {
    & > a:not([data-ui~="button"]) {
      padding: 0.75rem 0.4rem;
      border-bottom: 1px solid #c89a501e;
      font-size: 0.9rem;
    }
  }
  @media (max-width: 760px) {
    & [data-ui~="button"] {
      margin-top: 0.8rem;
    }
  }
  & {
    gap: clamp(1rem, 2.1vw, 2rem);
    font-family: var(--serif);
    font-size: 0.96rem;
  }
  @media (max-width: 1100px) and (min-width: 901px) {
    & {
      gap: 0.7rem;
      font-size: 0.81rem;
    }
  }
  @media (max-width: 900px) {
    & {
      position: absolute;
      top: calc(100% + 1px);
      left: 0;
      right: 0;
      display: grid;
      gap: 0;
      padding: 0.4rem 1rem 1rem;
      background: #0b0a09f7;
      border-bottom: 1px solid #bd914e;
      backdrop-filter: blur(14px);
      transform: translateY(-8px);
      opacity: 0;
      pointer-events: none;
      transition:
        opacity 0.25s,
        transform 0.25s;
    }
  }
  @media (max-width: 900px) {
    &[data-ui~="is-open"] {
      opacity: 1;
      transform: translateY(0);
      pointer-events: auto;
    }
  }
  @media (max-width: 900px) {
    & > a:not([data-ui~="button"]) {
      padding: 0.75rem 0.4rem;
      border-bottom: 1px solid #c89a501e;
      font: 0.94rem var(--serif);
    }
  }
  @media (max-width: 900px) {
    & [data-ui~="button"] {
      margin-top: 0.8rem;
    }
  }
`;

export const MapCaption = styled.span.attrs<{ "data-ui"?: string }>({
  "data-ui": "map-caption",
})`
  & {
    position: absolute;
    left: 1rem;
    bottom: 1rem;
    display: flex;
    justify-content: space-between;
    gap: 2rem;
    width: calc(100% - 2rem);
    padding: 0.8rem 1rem;
    border: 1px solid #cab68f;
    border-radius: 0.8rem;
    background: #fffdf0e8;
    color: #362a1a;
    font: 1.15rem var(--serif);
    backdrop-filter: blur(8px);
  }
  & small {
    font: 0.72rem var(--sans);
    color: #815b2a;
    align-self: center;
  }
`;

export const MapCard = styled.a.attrs<{ "data-ui"?: string }>({
  "data-ui": "map-card reveal",
})`
  & {
    position: relative;
    display: block;
    min-height: 330px;
    overflow: hidden;
    border: 1px solid #bd914e;
    border-radius: 1.3rem;
    background: linear-gradient(120deg, #e1dccd, #f5f0e5);
    box-shadow: 0 14px 45px #4e391714;
  }
  & {
    opacity: 1;
    transform: none;
    filter: none;
  }
  @media (max-width: 760px) {
    & {
      min-height: 240px;
    }
  }
  @media (min-width: 1101px) {
    [data-ui~="contact-section"] & {
      min-height: 230px;
    }
  }
`;

export const MapGrid = styled.div.attrs<{ "data-ui"?: string }>({
  "data-ui": "map-grid",
})`
  & {
    position: absolute;
    inset: 0;
    background:
      linear-gradient(33deg, transparent 40%, #fff9 41% 44%, transparent 45%),
      linear-gradient(118deg, transparent 36%, #fff9 37% 40%, transparent 41%),
      linear-gradient(78deg, transparent 62%, #fff9 63% 65%, transparent 66%),
      linear-gradient(10deg, transparent 26%, #fff9 27% 29%, transparent 30%);
    background-size:
      230px 160px,
      280px 220px,
      200px 180px,
      300px 240px;
  }
`;

export const MapPark = styled.span.attrs<{ "data-ui"?: string }>({
  "data-ui": "map-park",
})`
  & {
    position: absolute;
    right: 10%;
    top: 12%;
    width: 28%;
    height: 33%;
    border-radius: 40% 60% 48% 52%;
    background: #b9c9a67c;
    filter: blur(1px);
  }
`;

export const MapPin = styled.span.attrs<{ "data-ui"?: string }>({
  "data-ui": "map-pin",
})`
  & {
    position: absolute;
    left: 50%;
    top: 47%;
    transform: translate(-50%, -50%);
    display: grid;
    place-items: center;
    width: 52px;
    height: 52px;
    border-radius: 50% 50% 50% 4px;
    rotate: -45deg;
    background: #a67834;
    color: white;
    font-size: 1.5rem;
    box-shadow: 0 8px 18px #5b411e5c;
  }
`;

export const MapRoadMapRoadOne = styled.span.attrs<{ "data-ui"?: string }>({
  "data-ui": "map-road map-road--one",
})`
  & {
    position: absolute;
    height: 7px;
    border-radius: 10px;
    background: #fffdf6e8;
    box-shadow: 0 0 0 1px #d2c8b3;
  }
  & {
    width: 120%;
    left: -10%;
    top: 49%;
    transform: rotate(-18deg);
  }
`;

export const MapRoadMapRoadThree = styled.span.attrs<{ "data-ui"?: string }>({
  "data-ui": "map-road map-road--three",
})`
  & {
    position: absolute;
    height: 7px;
    border-radius: 10px;
    background: #fffdf6e8;
    box-shadow: 0 0 0 1px #d2c8b3;
  }
  & {
    width: 90%;
    left: 22%;
    top: 76%;
    transform: rotate(32deg);
  }
`;

export const MapRoadMapRoadTwo = styled.span.attrs<{ "data-ui"?: string }>({
  "data-ui": "map-road map-road--two",
})`
  & {
    position: absolute;
    height: 7px;
    border-radius: 10px;
    background: #fffdf6e8;
    box-shadow: 0 0 0 1px #d2c8b3;
  }
  & {
    width: 100%;
    left: 10%;
    top: 28%;
    transform: rotate(61deg);
  }
`;

export const MenuToggle = styled.button.attrs<{ "data-ui"?: string }>({
  "data-ui": "menu-toggle",
})`
  & {
    display: none;
  }
  @media (max-width: 760px) {
    & {
      display: flex;
      width: 44px;
      height: 44px;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      gap: 5px;
      border: 1px solid #bb8b44;
      border-radius: 50%;
      background: #0c0a08;
      color: var(--gold-light);
    }
  }
  @media (max-width: 760px) {
    & span {
      width: 17px;
      height: 1px;
      background: currentColor;
      transition: transform 0.25s;
    }
  }
  @media (max-width: 760px) {
    &[aria-expanded="true"] span:first-child {
      transform: translateY(6px) rotate(45deg);
    }
  }
  @media (max-width: 760px) {
    &[aria-expanded="true"] span:nth-child(2) {
      opacity: 0;
    }
  }
  @media (max-width: 760px) {
    &[aria-expanded="true"] span:last-child {
      transform: translateY(-6px) rotate(-45deg);
    }
  }
  @media (max-width: 900px) {
    & {
      display: flex;
      width: 44px;
      height: 44px;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      gap: 5px;
      border: 1px solid #bb8b44;
      border-radius: 50%;
      background: #0c0a08;
      color: var(--gold-light);
    }
  }
  @media (max-width: 900px) {
    & span {
      width: 17px;
      height: 1px;
      background: currentColor;
      transition: transform 0.25s;
    }
  }
  @media (max-width: 900px) {
    &[aria-expanded="true"] span:first-child {
      transform: translateY(6px) rotate(45deg);
    }
  }
  @media (max-width: 900px) {
    &[aria-expanded="true"] span:nth-child(2) {
      opacity: 0;
    }
  }
  @media (max-width: 900px) {
    &[aria-expanded="true"] span:last-child {
      transform: translateY(-6px) rotate(-45deg);
    }
  }
`;

export const MobileBooking = styled.a.attrs<{ "data-ui"?: string }>({
  "data-ui": "mobile-booking",
})`
  & {
    display: none;
  }
  @media (max-width: 760px) {
    & {
      position: fixed;
      z-index: 45;
      bottom: max(0.75rem, env(safe-area-inset-bottom));
      left: 50%;
      transform: translateX(-50%);
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 0.65rem;
      width: min(calc(100% - 2rem), 430px);
      padding: 0.88rem 1.2rem;
      border-radius: 999px;
      border: 1px solid #f1d89b;
      background: linear-gradient(105deg, #9f6f2e, #f2d594 50%, #b77d30);
      color: #160f07;
      font-size: 0.8rem;
      font-weight: 700;
      letter-spacing: 0.1em;
      text-transform: uppercase;
      box-shadow: 0 8px 35px #0007;
    }
  }
`;

export const Optional = styled.span.attrs<{ "data-ui"?: string }>({
  "data-ui": "optional",
})`
  & {
    font-weight: 400;
    color: #817767;
  }
`;

export const PricePanel = styled.div.attrs<{ "data-ui"?: string }>({
  "data-ui": "price-panel reveal",
})`
  & {
    border: 1px solid #bc904c;
    border-radius: var(--radius);
    background: #fffaf1d9;
    box-shadow: 0 14px 40px #49310d0e;
    padding: clamp(1.3rem, 3vw, 2.2rem);
  }
  & h3 {
    font: 1.7rem var(--serif);
    margin: 0 0 0.4rem;
  }
  & ul {
    list-style: none;
    padding: 0;
    margin: 1.5rem 0 0;
  }
  & li {
    display: flex;
    justify-content: space-between;
    gap: 1rem;
    padding: 0.8rem 0;
    border-top: 1px solid #d5c3a5;
    font-size: 0.86rem;
  }
  & li span {
    white-space: nowrap;
    color: #805c2a;
    font-weight: 650;
  }
  & [data-ui~="fine-print"] {
    margin: 0.8rem 0 0;
  }
  & {
    opacity: 1;
    transform: none;
    filter: none;
  }
  @media (max-width: 760px) {
    & {
      padding: 1.2rem;
    }
  }
  @media (min-width: 1101px) {
    & {
      padding: 1rem;
      border-radius: 1rem;
    }
  }
  @media (min-width: 1101px) {
    & h3 {
      font-size: 1.35rem;
    }
  }
  @media (min-width: 1101px) {
    & > p {
      font-size: 0.78rem;
    }
  }
  @media (min-width: 1101px) {
    & li {
      font-size: 0.72rem;
      padding: 0.55rem 0;
    }
  }
`;

export const PriceRange = styled.p.attrs<{ "data-ui"?: string }>({
  "data-ui": "price-range",
})`
  & {
    font: 1.25rem var(--serif);
    color: #775523;
  }
  & strong {
    font-size: 2.8rem;
    color: #a97732;
    font-weight: 400;
  }
  @media (min-width: 1101px) {
    & strong {
      font-size: 2.2rem;
    }
  }
`;

export const RoundControl = styled.button.attrs<{ "data-ui"?: string }>({
  "data-ui": "round-control",
})`
  & {
    width: 42px;
    height: 42px;
    border-radius: 50%;
    border: 1px solid #a87b3b;
    background: #fffcf5;
    color: #795521;
    cursor: pointer;
    transition:
      background 0.3s,
      color 0.3s;
  }
  &:hover {
    background: #b88945;
    color: white;
  }
`;

export const SectionBookingSection = styled.section.attrs<{
  "data-ui"?: string;
}>({ "data-ui": "section booking-section" })`
  & {
    position: relative;
    padding: clamp(4.5rem, 9vw, 8rem) clamp(1.25rem, 5vw, 5rem);
  }
  & {
    background: var(--cream);
    background-image:
      radial-gradient(ellipse at 50% 0, #fff9ed 0, transparent 55%),
      linear-gradient(125deg, #f8f4ec, #eae0d1);
  }
  @media (max-width: 760px) {
    & {
      padding: 4.7rem 1.1rem;
    }
  }
  main > &:before {
    content: "";
    position: absolute;
    z-index: 3;
    top: -2px;
    left: 0;
    width: 100%;
    height: 34px;
    pointer-events: none;
    background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1440 70'%3E%3Cpath d='M0 35 C220 8 380 64 590 36 S930 7 1100 36 S1320 58 1440 25' fill='none' stroke='%23dfb45e' stroke-width='2'/%3E%3C/svg%3E");
    background-size: 100% 100%;
    background-repeat: no-repeat;
    filter: drop-shadow(0 0 6px #d4a84e80);
    opacity: 0.88;
    animation: sectionWaveGlow 8s ease-in-out infinite alternate;
  }
  @media (max-width: 760px) {
    main > &:before {
      height: 25px;
    }
  }
  @media (prefers-reduced-motion: reduce) {
    main > &:before {
      animation: none;
    }
  }
  @media (min-width: 1101px) {
    & {
      grid-area: booking;
    }
  }
  @media (min-width: 1101px) {
    & {
      padding: 3.2rem clamp(1.5rem, 2.8vw, 3rem);
    }
  }
  @media (min-width: 1101px) {
    & {
      padding-inline: clamp(1.2rem, 2.3vw, 2.4rem);
    }
  }
  main > &:before {
    height: 42px;
    opacity: 0.85;
  }
  @media (max-width: 900px) {
    main > &:before {
      height: 28px;
    }
  }
  main > & {
    -webkit-mask-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1440 1000' preserveAspectRatio='none'%3E%3Cpath d='M0 0H1440V960 C1280 940 1160 980 960 960 S640 940 480 960 S160 980 0 950Z' fill='white'/%3E%3C/svg%3E");
    mask-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1440 1000' preserveAspectRatio='none'%3E%3Cpath d='M0 0H1440V960 C1280 940 1160 980 960 960 S640 940 480 960 S160 980 0 950Z' fill='white'/%3E%3C/svg%3E");
    -webkit-mask-size: 100% 100%;
    mask-size: 100% 100%;
    -webkit-mask-repeat: no-repeat;
    mask-repeat: no-repeat;
  }
  main > & {
    padding-bottom: clamp(5rem, 8vw, 7.5rem);
  }
  main > &:before {
    top: auto;
    bottom: 0;
    height: 54px;
    background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1440 70' preserveAspectRatio='none'%3E%3Cpath d='M0 48 C220 34 360 56 560 47 S900 31 1080 46 S1280 55 1440 39' fill='none' stroke='white' stroke-width='2'/%3E%3C/svg%3E");
    filter: drop-shadow(0 0 4px #d4a84eaa) drop-shadow(0 0 11px #d4a84e66);
    opacity: 0.88;
    animation: sectionWaveGlow 8s ease-in-out infinite alternate;
  }
  main > &:after {
    content: "";
    position: absolute;
    z-index: 4;
    left: 0;
    right: 0;
    bottom: 0;
    height: 54px;
    pointer-events: none;
    background: linear-gradient(
      90deg,
      transparent 0%,
      #bd8538 24%,
      #fff0bd 42%,
      #c6913f 56%,
      transparent 78%
    );
    background-size: 240% 100%;
    background-position: 0 50%;
    -webkit-mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1440 70' preserveAspectRatio='none'%3E%3Cpath d='M0 48 C220 34 360 56 560 47 S900 31 1080 46 S1280 55 1440 39' fill='none' stroke='white' stroke-width='3' stroke-linecap='round'/%3E%3C/svg%3E")
      center/100% 100% no-repeat;
    mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1440 70' preserveAspectRatio='none'%3E%3Cpath d='M0 48 C220 34 360 56 560 47 S900 31 1080 46 S1280 55 1440 39' fill='none' stroke='white' stroke-width='3' stroke-linecap='round'/%3E%3C/svg%3E")
      center/100% 100% no-repeat;
    filter: blur(1px) drop-shadow(0 0 8px #f4d184aa);
    animation: sectionGoldFlow 9s linear infinite;
  }
  @media (prefers-reduced-motion: reduce) {
    main > &:before {
      animation: none !important;
    }
  }
  @media (prefers-reduced-motion: reduce) {
    main > &:after {
      animation: none !important;
    }
  }
`;

export const SectionGallerySection = styled.section.attrs<{
  "data-ui"?: string;
}>({ "data-ui": "section gallery-section" })`
  & {
    position: relative;
    padding: clamp(4.5rem, 9vw, 8rem) clamp(1.25rem, 5vw, 5rem);
  }
  & {
    background: var(--cream);
    background-image:
      radial-gradient(ellipse at 50% 0, #fff9ed 0, transparent 55%),
      linear-gradient(125deg, #f8f4ec, #eae0d1);
  }
  & {
    overflow: hidden;
  }
  @media (max-width: 760px) {
    & {
      padding: 4.7rem 1.1rem;
    }
  }
  main > &:before {
    content: "";
    position: absolute;
    z-index: 3;
    top: -2px;
    left: 0;
    width: 100%;
    height: 34px;
    pointer-events: none;
    background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1440 70'%3E%3Cpath d='M0 35 C220 8 380 64 590 36 S930 7 1100 36 S1320 58 1440 25' fill='none' stroke='%23dfb45e' stroke-width='2'/%3E%3C/svg%3E");
    background-size: 100% 100%;
    background-repeat: no-repeat;
    filter: drop-shadow(0 0 6px #d4a84e80);
    opacity: 0.88;
    animation: sectionWaveGlow 8s ease-in-out infinite alternate;
  }
  @media (max-width: 760px) {
    main > &:before {
      height: 25px;
    }
  }
  @media (prefers-reduced-motion: reduce) {
    main > &:before {
      animation: none;
    }
  }
  @media (min-width: 1101px) {
    & {
      grid-area: gallery;
    }
  }
  @media (min-width: 1101px) {
    & {
      padding: 3.2rem clamp(1.5rem, 2.8vw, 3rem);
    }
  }
  @media (min-width: 1101px) {
    & {
      padding-inline: clamp(1.2rem, 2.3vw, 2.4rem);
    }
  }
  main > &:before {
    height: 42px;
    opacity: 0.85;
  }
  @media (max-width: 900px) {
    main > &:before {
      height: 28px;
    }
  }
  main > & {
    -webkit-mask-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1440 1000' preserveAspectRatio='none'%3E%3Cpath d='M0 0H1440V960 C1280 940 1160 980 960 960 S640 940 480 960 S160 980 0 950Z' fill='white'/%3E%3C/svg%3E");
    mask-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1440 1000' preserveAspectRatio='none'%3E%3Cpath d='M0 0H1440V960 C1280 940 1160 980 960 960 S640 940 480 960 S160 980 0 950Z' fill='white'/%3E%3C/svg%3E");
    -webkit-mask-size: 100% 100%;
    mask-size: 100% 100%;
    -webkit-mask-repeat: no-repeat;
    mask-repeat: no-repeat;
  }
  main > & {
    padding-bottom: clamp(5rem, 8vw, 7.5rem);
  }
  main > &:before {
    top: auto;
    bottom: 0;
    height: 54px;
    background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1440 70' preserveAspectRatio='none'%3E%3Cpath d='M0 48 C220 34 360 56 560 47 S900 31 1080 46 S1280 55 1440 39' fill='none' stroke='white' stroke-width='2'/%3E%3C/svg%3E");
    filter: drop-shadow(0 0 4px #d4a84eaa) drop-shadow(0 0 11px #d4a84e66);
    opacity: 0.88;
    animation: sectionWaveGlow 8s ease-in-out infinite alternate;
  }
  main > &:after {
    content: "";
    position: absolute;
    z-index: 4;
    left: 0;
    right: 0;
    bottom: 0;
    height: 54px;
    pointer-events: none;
    background: linear-gradient(
      90deg,
      transparent 0%,
      #bd8538 24%,
      #fff0bd 42%,
      #c6913f 56%,
      transparent 78%
    );
    background-size: 240% 100%;
    background-position: 0 50%;
    -webkit-mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1440 70' preserveAspectRatio='none'%3E%3Cpath d='M0 48 C220 34 360 56 560 47 S900 31 1080 46 S1280 55 1440 39' fill='none' stroke='white' stroke-width='3' stroke-linecap='round'/%3E%3C/svg%3E")
      center/100% 100% no-repeat;
    mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1440 70' preserveAspectRatio='none'%3E%3Cpath d='M0 48 C220 34 360 56 560 47 S900 31 1080 46 S1280 55 1440 39' fill='none' stroke='white' stroke-width='3' stroke-linecap='round'/%3E%3C/svg%3E")
      center/100% 100% no-repeat;
    filter: blur(1px) drop-shadow(0 0 8px #f4d184aa);
    animation: sectionGoldFlow 9s linear infinite;
  }
  @media (prefers-reduced-motion: reduce) {
    main > &:before {
      animation: none !important;
    }
  }
  @media (prefers-reduced-motion: reduce) {
    main > &:after {
      animation: none !important;
    }
  }
`;

export const SectionHeadingReveal = styled.div.attrs<{ "data-ui"?: string }>({
  "data-ui": "section-heading reveal",
})`
  & {
    max-width: 760px;
    margin: 0 auto 3rem;
    text-align: center;
  }
  & h2 {
    font: clamp(2.6rem, 5vw, 4.6rem)/1.08 var(--serif);
    font-weight: 400;
    margin: 0.2rem 0 0.7rem;
  }
  & > p:last-child {
    max-width: 620px;
    margin: 0 auto;
    color: #62594d;
  }
  & {
    opacity: 1;
    transform: none;
    filter: none;
  }
  @media (max-width: 760px) {
    & {
      margin-bottom: 2rem;
    }
  }
  @media (max-width: 760px) {
    & h2 {
      font-size: clamp(2.4rem, 11vw, 3.8rem);
    }
  }
  @media (min-width: 1101px) {
    & {
      margin-bottom: 1.7rem;
    }
  }
  @media (min-width: 1101px) {
    & h2 {
      font-size: clamp(2.8rem, 4.1vw, 4.3rem);
    }
  }
  @media (min-width: 1101px) {
    [data-ui~="first-visit"] & {
      margin-bottom: 1.4rem;
    }
  }
`;

export const SectionHeadingSectionHeadingDarkReveal = styled.div.attrs<{
  "data-ui"?: string;
}>({ "data-ui": "section-heading section-heading--dark reveal" })`
  & {
    max-width: 760px;
    margin: 0 auto 3rem;
    text-align: center;
  }
  & h2 {
    font: clamp(2.6rem, 5vw, 4.6rem)/1.08 var(--serif);
    font-weight: 400;
    margin: 0.2rem 0 0.7rem;
  }
  & > p:last-child {
    max-width: 620px;
    margin: 0 auto;
    color: #62594d;
  }
  & > p:last-child {
    color: #c9c0b4;
  }
  & {
    opacity: 1;
    transform: none;
    filter: none;
  }
  @media (max-width: 760px) {
    & {
      margin-bottom: 2rem;
    }
  }
  @media (max-width: 760px) {
    & h2 {
      font-size: clamp(2.4rem, 11vw, 3.8rem);
    }
  }
  @media (min-width: 1101px) {
    & {
      margin-bottom: 1.7rem;
    }
  }
  @media (min-width: 1101px) {
    & h2 {
      font-size: clamp(2.8rem, 4.1vw, 4.3rem);
    }
  }
  @media (min-width: 1101px) {
    [data-ui~="first-visit"] & {
      margin-bottom: 1.4rem;
    }
  }
`;

export const SectionServicesSection = styled.section.attrs<{
  "data-ui"?: string;
}>({ "data-ui": "section services-section" })`
  & {
    position: relative;
    padding: clamp(4.5rem, 9vw, 8rem) clamp(1.25rem, 5vw, 5rem);
  }
  & {
    background: var(--cream);
    background-image:
      radial-gradient(ellipse at 50% 0, #fff9ed 0, transparent 55%),
      linear-gradient(125deg, #f8f4ec, #eae0d1);
  }
  @media (max-width: 760px) {
    & {
      padding: 4.7rem 1.1rem;
    }
  }
  main > &:before {
    content: "";
    position: absolute;
    z-index: 3;
    top: -2px;
    left: 0;
    width: 100%;
    height: 34px;
    pointer-events: none;
    background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1440 70'%3E%3Cpath d='M0 35 C220 8 380 64 590 36 S930 7 1100 36 S1320 58 1440 25' fill='none' stroke='%23dfb45e' stroke-width='2'/%3E%3C/svg%3E");
    background-size: 100% 100%;
    background-repeat: no-repeat;
    filter: drop-shadow(0 0 6px #d4a84e80);
    opacity: 0.88;
    animation: sectionWaveGlow 8s ease-in-out infinite alternate;
  }
  @media (max-width: 760px) {
    main > &:before {
      height: 25px;
    }
  }
  @media (prefers-reduced-motion: reduce) {
    main > &:before {
      animation: none;
    }
  }
  @media (min-width: 1101px) {
    & {
      grid-area: services;
    }
  }
  @media (min-width: 1101px) {
    & {
      padding: 3.2rem clamp(1.5rem, 2.8vw, 3rem);
    }
  }
  main > &:before {
    height: 42px;
    opacity: 0.85;
  }
  @media (max-width: 900px) {
    main > &:before {
      height: 28px;
    }
  }
  main > & {
    -webkit-mask-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1440 1000' preserveAspectRatio='none'%3E%3Cpath d='M0 0H1440V960 C1280 940 1160 980 960 960 S640 940 480 960 S160 980 0 950Z' fill='white'/%3E%3C/svg%3E");
    mask-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1440 1000' preserveAspectRatio='none'%3E%3Cpath d='M0 0H1440V960 C1280 940 1160 980 960 960 S640 940 480 960 S160 980 0 950Z' fill='white'/%3E%3C/svg%3E");
    -webkit-mask-size: 100% 100%;
    mask-size: 100% 100%;
    -webkit-mask-repeat: no-repeat;
    mask-repeat: no-repeat;
  }
  main > & {
    padding-bottom: clamp(5rem, 8vw, 7.5rem);
  }
  main > &:before {
    top: auto;
    bottom: 0;
    height: 54px;
    background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1440 70' preserveAspectRatio='none'%3E%3Cpath d='M0 48 C220 34 360 56 560 47 S900 31 1080 46 S1280 55 1440 39' fill='none' stroke='white' stroke-width='2'/%3E%3C/svg%3E");
    filter: drop-shadow(0 0 4px #d4a84eaa) drop-shadow(0 0 11px #d4a84e66);
    opacity: 0.88;
    animation: sectionWaveGlow 8s ease-in-out infinite alternate;
  }
  main > &:after {
    content: "";
    position: absolute;
    z-index: 4;
    left: 0;
    right: 0;
    bottom: 0;
    height: 54px;
    pointer-events: none;
    background: linear-gradient(
      90deg,
      transparent 0%,
      #bd8538 24%,
      #fff0bd 42%,
      #c6913f 56%,
      transparent 78%
    );
    background-size: 240% 100%;
    background-position: 0 50%;
    -webkit-mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1440 70' preserveAspectRatio='none'%3E%3Cpath d='M0 48 C220 34 360 56 560 47 S900 31 1080 46 S1280 55 1440 39' fill='none' stroke='white' stroke-width='3' stroke-linecap='round'/%3E%3C/svg%3E")
      center/100% 100% no-repeat;
    mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1440 70' preserveAspectRatio='none'%3E%3Cpath d='M0 48 C220 34 360 56 560 47 S900 31 1080 46 S1280 55 1440 39' fill='none' stroke='white' stroke-width='3' stroke-linecap='round'/%3E%3C/svg%3E")
      center/100% 100% no-repeat;
    filter: blur(1px) drop-shadow(0 0 8px #f4d184aa);
    animation: sectionGoldFlow 9s linear infinite;
  }
  @media (prefers-reduced-motion: reduce) {
    main > &:before {
      animation: none !important;
    }
  }
  @media (prefers-reduced-motion: reduce) {
    main > &:after {
      animation: none !important;
    }
  }
`;

export const ServiceCard = styled.article.attrs<{ "data-ui"?: string }>({
  "data-ui": "service-card reveal",
})`
  & {
    position: relative;
    overflow: hidden;
    padding: 1.6rem 1.5rem 1.35rem;
    border-radius: var(--radius);
    background: linear-gradient(135deg, #fffdfa, #eee5d7);
    border: 1px solid #be904b78;
    box-shadow: 0 12px 35px #49310d0b;
    transition:
      transform 0.45s ease,
      box-shadow 0.5s ease,
      border-color 0.5s;
  }
  &:before {
    content: "";
    position: absolute;
    inset: 0 0 auto;
    height: 2px;
    background: linear-gradient(
      90deg,
      transparent,
      #b88945,
      #fff0bd,
      #aa7938,
      transparent
    );
    transform: translateX(-100%);
    transition: transform 0.8s ease;
  }
  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 18px 48px #49310d1c;
    border-color: #be904b;
  }
  &:hover:before {
    transform: translateX(0);
  }
  & h3 {
    font: 1.45rem var(--serif);
    font-weight: 500;
    margin: 0.8rem 2rem 0.65rem 0;
  }
  & dl {
    margin: 1rem 0 1.15rem;
    border-top: 1px solid #cdb993;
  }
  & dl div {
    display: grid;
    grid-template-columns: 110px 1fr;
    gap: 0.7rem;
    padding: 0.45rem 0;
    border-bottom: 1px solid #ded2bd;
    font-size: 0.75rem;
  }
  & dt {
    color: #776a57;
  }
  & dd {
    margin: 0;
    color: #30271b;
  }
  & {
    opacity: 1;
    transform: none;
    filter: none;
  }
  @media (max-width: 760px) {
    & {
      padding: 1.2rem;
      border-radius: 1.05rem;
    }
  }
  @media (max-width: 760px) {
    & dl div {
      grid-template-columns: 100px 1fr;
    }
  }
  @media (min-width: 1101px) {
    & {
      padding: 1.05rem;
      border-radius: 1rem;
    }
  }
  @media (min-width: 1101px) {
    & h3 {
      font-size: 1.22rem;
    }
  }
  @media (min-width: 1101px) {
    & dl div {
      grid-template-columns: 84px 1fr;
      gap: 0.4rem;
      font-size: 0.68rem;
    }
  }
  @media (min-width: 1101px) {
    & {
      display: grid;
      grid-template-columns: minmax(84px, 0.46fr) minmax(0, 0.84fr);
      gap: 0.8rem;
      align-items: start;
    }
  }
  @media (max-width: 1100px) {
    & {
      display: grid;
      grid-template-columns: 92px minmax(0, 1fr);
      gap: 0.75rem;
      align-items: start;
    }
  }
  @media (max-width: 390px) {
    & {
      grid-template-columns: 78px minmax(0, 1fr);
      gap: 0.6rem;
    }
  }
`;

export const ServiceCardBody = styled.div.attrs<{ "data-ui"?: string }>({
  "data-ui": "service-card__body",
})`
  @media (min-width: 1101px) {
    & {
      grid-column: 2;
      min-width: 0;
    }
  }
  @media (min-width: 1101px) {
    & h3 {
      margin: 0.05rem 1rem 0.5rem 0;
      font-size: 1.13rem;
    }
  }
  @media (min-width: 1101px) {
    & [data-ui~="service-card__intro"] {
      min-height: 0;
      font-size: 0.77rem;
      line-height: 1.45;
    }
  }
  @media (min-width: 1101px) {
    & dl {
      margin: 0.65rem 0 0.75rem;
    }
  }
  @media (min-width: 1101px) {
    & dl div {
      grid-template-columns: 66px 1fr;
      gap: 0.3rem;
      font-size: 0.64rem;
      padding: 0.38rem 0;
    }
  }
  @media (min-width: 1101px) {
    & [data-ui~="card-link"] {
      font-size: 0.64rem;
      letter-spacing: 0.04em;
    }
  }
  @media (max-width: 1100px) {
    & {
      grid-column: 2;
      min-width: 0;
    }
  }
  @media (max-width: 1100px) {
    & h3 {
      margin: 0.05rem 1rem 0.5rem 0;
    }
  }
  @media (max-width: 1100px) {
    & [data-ui~="service-card__intro"] {
      min-height: 0;
    }
  }
  @media (max-width: 390px) {
    & h3 {
      font-size: 1.08rem;
    }
  }
`;

export const ServiceCardIcon = styled.span.attrs<{ "data-ui"?: string }>({
  "data-ui": "service-card__icon",
})`
  & {
    position: absolute;
    right: 1.35rem;
    top: 1.15rem;
    color: #b48645;
    font: 2rem var(--serif);
  }
  @media (min-width: 1101px) {
    & {
      right: 0.75rem;
      top: 0.55rem;
      font-size: 1.35rem;
    }
  }
  @media (max-width: 1100px) {
    & {
      right: 0.7rem;
      top: 0.55rem;
      font-size: 1.35rem;
    }
  }
`;

export const ServiceCardImage = styled.img.attrs<{ "data-ui"?: string }>({
  "data-ui": "service-card__image",
})`
  @media (min-width: 1101px) {
    & {
      grid-column: 1;
      grid-row: 1;
      width: 100%;
      height: 118px;
      object-fit: cover;
      border: 1px solid #d5bd8b;
      border-radius: 0.75rem;
    }
  }
  @media (max-width: 1100px) {
    & {
      grid-column: 1;
      grid-row: 1;
      width: 100%;
      height: 106px;
      object-fit: cover;
      border: 1px solid #d5bd8b;
      border-radius: 0.7rem;
    }
  }
  @media (max-width: 390px) {
    & {
      height: 94px;
    }
  }
`;

export const ServiceCardIntro = styled.p.attrs<{ "data-ui"?: string }>({
  "data-ui": "service-card__intro",
})`
  & {
    color: #645a4e;
    font-size: 0.88rem;
    min-height: 3.3rem;
  }
  @media (max-width: 760px) {
    & {
      min-height: 0;
    }
  }
  @media (min-width: 1101px) {
    & {
      min-height: 3.5rem;
      font-size: 0.82rem;
    }
  }
  @media (min-width: 1101px) {
    [data-ui~="service-card__body"] & {
      min-height: 0;
      font-size: 0.77rem;
      line-height: 1.45;
    }
  }
  @media (max-width: 1100px) {
    [data-ui~="service-card__body"] & {
      min-height: 0;
    }
  }
`;

export const ServiceCardNumber = styled.span.attrs<{ "data-ui"?: string }>({
  "data-ui": "service-card__number",
})`
  & {
    font-size: 0.66rem;
    letter-spacing: 0.15em;
    color: #9e783e;
  }
  @media (min-width: 1101px) {
    & {
      position: absolute;
      left: 0.75rem;
      top: 0.75rem;
      z-index: 2;
      padding: 0.25rem 0.4rem;
      border-radius: 0.4rem;
      background: #fff9eddf;
      backdrop-filter: blur(8px);
    }
  }
  @media (max-width: 1100px) {
    & {
      position: absolute;
      left: 0.7rem;
      top: 0.7rem;
      z-index: 2;
      padding: 0.22rem 0.35rem;
      border-radius: 0.35rem;
      background: #fff9eddf;
      backdrop-filter: blur(8px);
    }
  }
`;

export const ServiceGrid = styled.div.attrs<{ "data-ui"?: string }>({
  "data-ui": "service-grid",
})`
  & {
    max-width: var(--max);
    margin: auto;
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 1rem;
  }
  @media (max-width: 1050px) {
    & {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
  }
  @media (max-width: 760px) {
    & {
      grid-template-columns: 1fr;
      gap: 0.8rem;
    }
  }
  @media (max-width: 900px) {
    & {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
  }
  @media (min-width: 1101px) {
    & {
      grid-template-columns: repeat(4, minmax(0, 1fr));
      gap: 0.75rem;
    }
  }
  @media (max-width: 760px) {
    & {
      grid-template-columns: 1fr;
    }
  }
`;

export const SiteFooter = styled.footer.attrs<{ "data-ui"?: string }>({
  "data-ui": "site-footer",
})`
  & {
    position: relative;
    display: grid;
    grid-template-columns: 1fr auto;
    align-items: center;
    gap: 1rem;
    padding: 2.2rem clamp(1.2rem, 5vw, 5rem) 1.3rem;
    background: #090807;
    color: #cfc4b3;
    border-top: 1px solid #bc904c;
  }
  @media (max-width: 760px) {
    & {
      grid-template-columns: 1fr;
      text-align: center;
      justify-items: center;
      gap: 1rem;
      padding-bottom: 5.5rem;
    }
  }
`;

export const SiteHeader = styled.header.attrs<{ "data-ui"?: string }>({
  "data-ui": "site-header",
})`
  & {
    position: sticky;
    z-index: 50;
    top: 0;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 2rem;
    padding: 0.7rem clamp(1.25rem, 5vw, 5rem);
    min-height: 86px;
    background: #0b0a09ed;
    border-bottom: 1px solid #c89a504f;
    backdrop-filter: blur(16px);
    -webkit-backdrop-filter: blur(16px);
  }
  @media (max-width: 760px) {
    & {
      min-height: 70px;
      padding: 0.45rem 1rem;
    }
  }
  [data-ui~="legal-page"] & {
    position: relative;
  }
  & {
    min-height: 94px;
    padding-inline: clamp(1.5rem, 5vw, 5.5rem);
  }
  @media (max-width: 900px) {
    & {
      min-height: 70px;
      padding: 0.45rem 1rem;
      gap: 0.75rem;
    }
  }
  & {
    position: sticky;
    overflow: visible;
    border-bottom: 0;
  }
  @media (max-width: 900px) {
    & {
      overflow: visible;
    }
  }
`;

export const SkipLink = styled.a.attrs<{ "data-ui"?: string }>({
  "data-ui": "skip-link",
})`
  & {
    position: fixed;
    top: -5rem;
    left: 1rem;
    z-index: 1000;
    background: var(--white);
    padding: 0.75rem 1rem;
  }
  &:focus {
    top: 1rem;
  }
`;

export const SoundToggle = styled.button.attrs<{ "data-ui"?: string }>({
  "data-ui": "sound-toggle",
})`
  & {
    grid-column: 1/-1;
    justify-self: center;
    display: flex;
    align-items: center;
    gap: 0.6rem;
    padding: 0.6rem 1rem;
    border: 1px solid #a87b3b;
    border-radius: 999px;
    background: #0e0c09;
    color: #e8d2a5;
    font-size: 0.75rem;
    cursor: pointer;
  }
  &:hover {
    background: #c89a50;
    color: #100d08;
  }
  &[aria-pressed="true"] {
    box-shadow: 0 0 20px #c89a5045;
  }
  @media (max-width: 760px) {
    & {
      grid-column: auto;
    }
  }
`;

export const TextLink = styled.a.attrs<{ "data-ui"?: string }>({
  "data-ui": "text-link",
})`
  & {
    color: var(--gold-light);
    font-size: 0.84rem;
    letter-spacing: 0.08em;
  }
  & span {
    display: inline-block;
    margin-left: 0.5rem;
    transition: transform 0.4s;
  }
  &:hover span {
    transform: translateY(4px);
  }
  [data-ui~="legal-content"] & {
    color: #765221;
  }
  [data-ui~="hero__actions"] & {
    display: none;
  }
`;

export const VoucherNote = styled.div.attrs<{ "data-ui"?: string }>({
  "data-ui": "voucher-note",
})`
  & {
    display: grid;
    gap: 0.3rem;
    margin-top: 1rem;
    padding: 0.75rem 0.85rem;
    border: 1px solid #c89a5070;
    border-radius: 0.85rem;
    background: linear-gradient(120deg, #fff8eb, #f3e7d4);
  }
  & b {
    font: 1rem var(--serif);
    color: #765221;
  }
  & span {
    font-size: 0.7rem;
    color: #62584b;
  }
  & a {
    font-size: 0.68rem;
    font-weight: 700;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    color: #805c2a;
  }
  @media (max-width: 1100px) {
    & {
      margin-top: 0.7rem;
    }
  }
`;

export const WaveBase = styled.path.attrs<{ "data-ui"?: string }>({
  "data-ui": "wave-base",
})`
  & {
    stroke-dasharray: none;
    opacity: 0.72;
  }
  [data-ui~="flow-line"] & {
    opacity: 0.66;
  }
  [data-ui~="flow-line"] path& {
    stroke-dasharray: none;
    stroke-width: 2.4;
    filter: drop-shadow(0 0 4px #e3bd68aa);
  }
`;

export const WaveGlint = styled.path.attrs<{ "data-ui"?: string }>({
  "data-ui": "wave-glint",
})`
  & {
    stroke-dasharray: 105 1335;
    stroke-dashoffset: 0;
    stroke-linecap: round;
    opacity: 0.88;
    animation: goldWaveTravel 18s linear infinite;
  }
  [data-ui~="flow-line"] & {
    stroke-dasharray: 115 1325;
    stroke-dashoffset: 0;
    opacity: 0.95;
    animation: goldWaveTravel 20s linear infinite;
  }
  @media (prefers-reduced-motion: reduce) {
    & {
      animation: none;
      stroke-dasharray: none;
    }
  }
  @media (prefers-reduced-motion: reduce) {
    [data-ui~="flow-line"] & {
      animation: none;
      stroke-dasharray: none;
    }
  }
  [data-ui~="flow-line"] path& {
    stroke: #fff4d2;
    stroke-width: 3.2;
    stroke-linecap: round;
    stroke-dasharray: 105 1335;
    stroke-dashoffset: 0;
    filter: blur(0.6px) drop-shadow(0 0 8px #fff0bd);
    animation: waveFlow 8s linear infinite;
  }
  @media (prefers-reduced-motion: reduce) {
    [data-ui~="flow-line"] path& {
      animation: none !important;
    }
  }
`;
