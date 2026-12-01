import styled, { css } from 'styled-components';
import * as Base from './HomePage.styled';

export * from './HomePage.styled';

const luminousEdge = css`
  filter:
    drop-shadow(0 0 2px #fff3c2)
    drop-shadow(0 0 8px #e6a93f)
    drop-shadow(0 0 18px #c27b1f99);
`;

const revealMotion = css`
  --reveal-x: 0px;
  --reveal-y: 34px;
  --reveal-delay: 0ms;

  html[data-ui~='js'] & {
    opacity: 0;
    transform: translate3d(var(--reveal-x), var(--reveal-y), 0) scale(0.985);
    filter: blur(7px);
    transition:
      opacity 720ms cubic-bezier(0.16, 0.78, 0.22, 1),
      transform 820ms cubic-bezier(0.16, 0.78, 0.22, 1),
      filter 680ms ease-out;
    transition-delay: var(--reveal-delay);
  }

  html[data-ui~='js'] &[data-ui~='is-visible'] {
    opacity: 1;
    transform: translate3d(0, 0, 0) scale(1);
    filter: blur(0);
  }

  @media (prefers-reduced-motion: reduce) {
    opacity: 1 !important;
    transform: none !important;
    filter: none !important;
    transition: none !important;
  }
`;

export const PageRoot = styled(Base.PageRoot)`
  overflow: clip;
  background: #080a0c;

  img {
    image-rendering: auto;
    backface-visibility: hidden;
  }

  > main {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
  }

  @media (min-width: 1101px) {
    > main {
      grid-template-columns: minmax(0, 0.96fr) minmax(0, 1.04fr);
      background: #090b0d;
    }
  }
`;

export const SiteHeader = styled(Base.SiteHeader)`
  min-height: 76px;
  padding: 0.6rem clamp(1.25rem, 5vw, 5.5rem) 0.6rem clamp(230px, 23vw, 430px);
  background: linear-gradient(180deg, #090b0df8 0%, #090b0de9 75%, #090b0dc7 100%);
  border: 0;

  @media (max-width: 900px) {
    min-height: 68px;
    padding: 0.45rem 1rem;
  }
`;

export const Brand = styled(Base.Brand)`
  position: absolute;
  z-index: 4;
  top: 10px;
  left: clamp(24px, 6vw, 118px);
  min-width: 0;

  @media (max-width: 900px) {
    position: static;
  }
`;

export const BrandOrbit = styled(Base.BrandOrbit)`
  width: clamp(118px, 10.8vw, 184px);
  height: clamp(118px, 10.8vw, 184px);
  padding: 5px;
  border: 1px solid #ffd57d;
  box-shadow:
    0 0 0 5px #090a0b,
    0 0 0 7px #b97820,
    0 0 18px #ffc45d99,
    0 12px 35px #000b;
  animation: logoHalo 4.8s ease-in-out infinite;

  &::after {
    content: '';
    position: absolute;
    inset: -10px;
    z-index: -1;
    border: 1px solid #e8ad47a8;
    border-radius: 50%;
    opacity: 0.45;
    box-shadow: 0 0 22px #ffc45d72;
    animation: logoRing 3.8s ease-in-out infinite;
  }

  img {
    filter: drop-shadow(0 0 5px #ffd47180);
    animation: logoImageGlow 4.8s ease-in-out infinite;
  }

  @media (max-width: 900px) {
    width: 52px;
    height: 52px;
    padding: 2px;
    box-shadow: 0 0 0 2px #090a0b, 0 0 0 3px #b97820, 0 0 12px #ffc45d70;
  }
`;

export const BrandWordmark = styled(Base.BrandWordmark)`
  display: none;
`;

export const MainNav = styled(Base.MainNav)`
  width: 100%;
  justify-content: flex-end;
  gap: clamp(1.1rem, 2.7vw, 3.2rem);
  font-family: var(--serif);
  font-size: clamp(0.82rem, 1vw, 1.05rem);

  > a:first-child {
    position: relative;
    color: #f7ca63;
  }

  > a:first-child::after {
    content: '';
    position: absolute;
    right: 0;
    bottom: -0.75rem;
    left: 0;
    height: 1px;
    background: linear-gradient(90deg, transparent, #ffd66f, transparent);
    box-shadow: 0 0 8px #ffbd43;
  }

  @media (max-width: 900px) {
    font-family: var(--sans);
  }
`;

export const HeaderWave = styled(Base.HeaderWave)`
  bottom: -28px;
  height: 58px;
  ${luminousEdge}

  @media (max-width: 900px) {
    bottom: -18px;
    height: 38px;
  }
`;

export const WaveGlint = styled(Base.WaveGlint)`
  stroke-dasharray: 125 1315;
  stroke-linecap: round;
  animation: referenceWaveTravel 7s linear infinite;
`;

export const WaveBase = styled(Base.WaveBase)`
  animation: lineGlowBreath 3.6s ease-in-out infinite;
`;

export const Hero = styled(Base.Hero)`
  grid-column: 1 / -1;
  min-height: min(900px, calc(100svh - 76px));
  padding: clamp(7rem, 16vh, 10.5rem) clamp(2rem, 5vw, 6rem) clamp(8rem, 16vh, 12rem);
  background: #080a0c;
  isolation: isolate;
  align-items: flex-start;

  @media (min-width: 1500px) {
    min-height: min(980px, calc(100svh - 76px));
  }

  @media (max-width: 900px) {
    min-height: max(760px, calc(100svh - 68px));
    padding: 4.7rem 1.25rem 15rem;
    align-items: flex-start;
  }

  @media (max-width: 420px) {
    min-height: 780px;
    padding-top: 3.9rem;
  }
`;

export const HeroScene = styled(Base.HeroScene)`
  z-index: 0;
  inset: 0;
  width: 100%;
  height: 100%;
  contain: layout paint;
`;

export const HeroCompositeImage = styled.img`
  --scene-scale: 1.012;
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center center;
  filter: brightness(0.88) saturate(0.96) contrast(1.03);
  transform: scale(var(--scene-scale));
  transform-origin: center;
  image-rendering: auto;
  animation: referenceSceneReveal 1.45s cubic-bezier(0.16, 0.78, 0.22, 1) both;

  @media (max-width: 900px) {
    --scene-scale: 1.02;
    object-position: 68% center;
    filter: brightness(0.78) saturate(0.94) contrast(1.04);
  }

  @media (max-width: 420px) {
    object-position: 70% center;
  }
`;

export const HeroVeil = styled(Base.HeroVeil)`
  background:
    linear-gradient(90deg, #06080af7 0%, #08090bdc 28%, #090a0b75 50%, #090a0b15 76%),
    linear-gradient(0deg, #060709a8 0%, transparent 48%, #0506074d 100%);

  @media (max-width: 900px) {
    background:
      linear-gradient(180deg, #060709ed 0%, #07090bc7 33%, #08090a3b 57%, #07080ac9 100%),
      linear-gradient(90deg, #050607b5 0%, transparent 88%);
  }
`;

export const HeroContent = styled(Base.HeroContent)`
  z-index: 6;
  width: min(47%, 760px);
  margin: clamp(5.5rem, 11vh, 8.5rem) 0 0;
  animation: referenceCopyReveal 1.05s 0.08s cubic-bezier(0.16, 0.78, 0.22, 1) both;

  @media (max-width: 1100px) {
    width: min(52%, 650px);
  }

  @media (max-width: 900px) {
    width: min(100%, 560px);
    margin-top: 0;
    text-shadow: 0 2px 18px #000;
  }
`;

export const GoldShimmer = styled(Base.GoldShimmer)`
  margin: 0;
  font-size: clamp(3.9rem, 6.6vw, 7.3rem);
  font-style: italic;
  line-height: 0.96;
  letter-spacing: -0.035em;
  text-transform: uppercase;
  background-size: 260% auto;
  animation:
    titleGradientFlow 7s ease-in-out infinite,
    titleGlowPulse 4.2s ease-in-out infinite;

  @media (max-width: 900px) {
    max-width: 10ch;
    font-size: clamp(3.15rem, 14vw, 5.4rem);
    white-space: normal;
  }

  @media (max-width: 420px) {
    font-size: clamp(2.85rem, 13.5vw, 3.8rem);
  }
`;

export const GoldShimmerH2 = styled(Base.GoldShimmerH2)`
  background-size: 250% auto;
  animation:
    titleGradientFlow 8s ease-in-out infinite,
    titleGlowPulse 4.8s ease-in-out infinite;
`;

export const HeroOrnament = styled(Base.HeroOrnament)`
  width: min(74%, 520px);
  margin: 1.1rem 0 1.25rem;

  @media (max-width: 900px) {
    width: min(78%, 360px);
    margin-block: 0.8rem;
  }
`;

export const HeroLead = styled(Base.HeroLead)`
  max-width: 44rem;
  font-size: clamp(1.35rem, 2.15vw, 2.05rem);
  font-style: italic;

  @media (max-width: 900px) {
    max-width: 19rem;
    font-size: 1.2rem;
  }
`;

export const HeroCopy = styled(Base.HeroCopy)`
  max-width: 40rem;
  font-family: var(--serif);
  font-size: clamp(1rem, 1.35vw, 1.35rem);

  @media (max-width: 900px) {
    max-width: 18rem;
    font-size: 0.9rem;
  }
`;

export const ButtonButtonGold = styled(Base.ButtonButtonGold)`
  min-width: min(100%, 440px);
  padding: 1rem 1.7rem;
  border-width: 2px;
  color: #f6cf73;
  background: linear-gradient(105deg, #090b0de8, #21180dbd 55%, #090b0de8);
  box-shadow: inset 0 0 18px #ffcf6812, 0 0 18px #d3912e45;

  @media (max-width: 900px) {
    min-width: 0;
    padding: 0.82rem 1rem;
  }
`;

export const FlowLineFlowLineHero = styled(Base.FlowLineFlowLineHero)`
  bottom: -5px;
  height: 78px;
  ${luminousEdge}

  @media (max-width: 900px) {
    height: 52px;
  }
`;

export const FlowLineFlowLineFooter = styled(Base.FlowLineFlowLineFooter)`
  ${luminousEdge}
  animation: lineContainerGlow 4s ease-in-out infinite;
`;

export const SectionHeadingReveal = styled(Base.SectionHeadingReveal)`
  ${revealMotion}
`;

export const SectionHeadingSectionHeadingDarkReveal = styled(Base.SectionHeadingSectionHeadingDarkReveal)`
  ${revealMotion}
`;

export const AboutPhoto = styled(Base.AboutPhoto)`
  ${revealMotion}
  --reveal-x: -36px;
  --reveal-y: 12px;
`;

export const AboutContent = styled(Base.AboutContent)`
  ${revealMotion}
  --reveal-x: 36px;
  --reveal-y: 12px;
  --reveal-delay: 90ms;
`;

export const PricePanel = styled(Base.PricePanel)`
  ${revealMotion}
  --reveal-x: -30px;
  --reveal-y: 18px;
`;

export const BookingForm = styled(Base.BookingForm)`
  ${revealMotion}
  --reveal-x: 30px;
  --reveal-y: 18px;
  --reveal-delay: 90ms;
`;

export const ContactCopy = styled(Base.ContactCopy)`
  ${revealMotion}
  --reveal-x: -30px;
  --reveal-y: 16px;
`;

export const MapCard = styled(Base.MapCard)`
  ${revealMotion}
  --reveal-x: 30px;
  --reveal-y: 16px;
  --reveal-delay: 90ms;
`;

export const FaqItem = styled(Base.FaqItem)`
  ${revealMotion}

  &:nth-child(2) { --reveal-delay: 55ms; }
  &:nth-child(3) { --reveal-delay: 110ms; }
  &:nth-child(4) { --reveal-delay: 165ms; }
  &:nth-child(5) { --reveal-delay: 220ms; }
`;

const creamPanel = css`
  color: #24180e;
  background:
    radial-gradient(circle at 50% 0%, #fffdf6 0%, transparent 45%),
    linear-gradient(110deg, #f8eedf 0%, #fff9ee 48%, #efd8b9 100%);
`;

const darkPanel = css`
  color: #f9f2e7;
  background:
    radial-gradient(circle at 30% 10%, #332716 0%, transparent 35%),
    linear-gradient(115deg, #080a0c, #15130f 55%, #090b0d);
`;

const compactSection = css`
  padding: clamp(3.6rem, 5.5vw, 6rem) clamp(1.1rem, 4vw, 4.5rem);

  &::before,
  &::after {
    ${luminousEdge}
    animation: sectionEdgeGlow 4.5s ease-in-out infinite;
  }
`;

export const SectionServicesSection = styled(Base.SectionServicesSection)`
  ${creamPanel}
  ${compactSection}
  grid-column: 1 / -1;
`;

export const ServiceGrid = styled(Base.ServiceGrid)`
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: clamp(0.65rem, 1.3vw, 1.25rem);

  @media (max-width: 1100px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  @media (max-width: 620px) {
    grid-template-columns: 1fr;
  }
`;

export const ServiceCard = styled(Base.ServiceCard)`
  ${revealMotion}
  border-color: #cb9447;
  background: linear-gradient(135deg, #fffaf0f5, #ead5b6eb);
  box-shadow: inset 0 0 25px #fff9, 0 10px 24px #5d35141a;

  &:nth-child(2) { --reveal-delay: 70ms; }
  &:nth-child(3) { --reveal-delay: 140ms; }
  &:nth-child(4) { --reveal-delay: 210ms; }

  @media (min-width: 1101px) {
    display: grid;
    grid-template-columns: 42% 1fr;
    padding: 0;
    overflow: hidden;
  }
`;

export const AboutSection = styled(Base.AboutSection)`
  ${darkPanel}
  ${compactSection}
  grid-column: 1;

  @media (max-width: 1100px) {
    grid-column: 1 / -1;
  }
`;

export const SectionGallerySection = styled(Base.SectionGallerySection)`
  ${creamPanel}
  ${compactSection}
  grid-column: 2;

  @media (max-width: 1100px) {
    grid-column: 1 / -1;
  }
`;

export const SectionBookingSection = styled(Base.SectionBookingSection)`
  ${darkPanel}
  ${compactSection}
  grid-column: 1;

  @media (max-width: 1100px) {
    grid-column: 1 / -1;
  }
`;

export const FirstVisit = styled(Base.FirstVisit)`
  ${creamPanel}
  ${compactSection}
  grid-column: 2;

  @media (max-width: 1100px) {
    grid-column: 1 / -1;
  }
`;

export const ContactSection = styled(Base.ContactSection)`
  ${darkPanel}
  ${compactSection}
  grid-column: 1 / -1;
`;

export const SiteFooter = styled(Base.SiteFooter)`
  position: relative;
  background: radial-gradient(ellipse at 50% 0%, #302313, #080a0c 55%);
  border-top: 1px solid #c98e35;
  box-shadow: inset 0 12px 30px #d7972818, 0 -3px 18px #d797285c;
`;
