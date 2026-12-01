import { createGlobalStyle } from 'styled-components';

export const GlobalStyle = createGlobalStyle`
@keyframes referenceWaveTravel {
  to { stroke-dashoffset: -1440; }
}
@keyframes lineGlowBreath {
  0%, 100% { opacity: 0.48; filter: drop-shadow(0 0 3px #dca24788); }
  50% { opacity: 0.95; filter: drop-shadow(0 0 8px #fff1bb) drop-shadow(0 0 16px #d8952c); }
}
@keyframes lineContainerGlow {
  0%, 100% { opacity: 0.72; }
  50% { opacity: 1; }
}
@keyframes sectionEdgeGlow {
  0%, 100% { opacity: 0.62; }
  50% { opacity: 1; }
}
@keyframes logoHalo {
  0%, 100% { box-shadow: 0 0 0 5px #090a0b, 0 0 0 7px #b97820, 0 0 16px #ffc45d70, 0 12px 35px #000b; }
  50% { box-shadow: 0 0 0 5px #090a0b, 0 0 0 7px #efbd5b, 0 0 34px #ffd477ba, 0 12px 42px #000c; }
}
@keyframes logoRing {
  0%, 100% { opacity: 0.25; transform: scale(0.98); }
  50% { opacity: 0.78; transform: scale(1.035); }
}
@keyframes logoImageGlow {
  0%, 100% { filter: drop-shadow(0 0 4px #ffd47155); }
  50% { filter: drop-shadow(0 0 10px #ffe3a2aa); }
}
@keyframes titleGradientFlow {
  0%, 100% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
}
@keyframes titleGlowPulse {
  0%, 100% { filter: drop-shadow(0 0 2px #c88d3030); }
  50% { filter: drop-shadow(0 0 8px #f4c76772); }
}
@keyframes referenceCopyReveal {
  from {
    opacity: 0;
    transform: translate3d(-34px, 12px, 0);
    filter: blur(9px);
  }
  to {
    opacity: 1;
    transform: translate3d(0, 0, 0);
    filter: blur(0);
  }
}
@keyframes referenceSceneReveal {
  from {
    opacity: 0.18;
    transform: scale(1.055);
  }
  to {
    opacity: 1;
    transform: scale(var(--scene-scale));
  }
}
:root{color-scheme:light;--ink:#0b0a09;--ink-2:#15120e;--gold:#c89a50;--gold-light:#f5dc9e;--gold-deep:#765221;--cream:#f3eee5;--cream-2:#e8dfd1;--white:#fffdf9;--text:#211b14;--muted:#c9c0b4;--blue:#101a27;--serif:Georgia,"Times New Roman",serif;--sans:system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;--radius:1.35rem;--shadow:0 24px 80px #0005;--max:1240px}
*{box-sizing:border-box}
html{scroll-behavior:smooth;scroll-padding-top:6rem}
body{margin:0;background:var(--ink);color:var(--text);font-family:var(--sans);line-height:1.6;-webkit-font-smoothing:antialiased}
img{display:block;max-width:100%}
a{color:inherit;text-decoration:none}
button,input,select,textarea{font:inherit}
button{color:inherit}
html{scroll-padding-top:5rem}
*,*::before,*::after{scroll-behavior:auto!important;animation-duration:.01ms!important;animation-iteration-count:1!important;transition-duration:.01ms!important}
html,body{overflow-x:hidden}
#nl-badge-frame {
  display: none !important;
}
main {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    grid-template-areas: "hero hero" "services services" "about gallery" "booking faq" "contact contact";
    align-items: stretch;
  }
main {
    display: block;
  }
@property --gold-turn{syntax:"<angle>";initial-value:0deg;inherits:false}
@keyframes goldFlow{0%,100%{background-position:0% 50%}50%{background-position:100% 50%}}
@keyframes orbitGlow{to{--gold-turn:360deg}}
@keyframes waveFlow{to{stroke-dashoffset:-240}}
@keyframes roomEase{from{transform:scale(1.025)}to{transform:scale(1.07)}}
@keyframes enterLeft{from{opacity:0;transform:translate3d(-54px,10px,0);filter:blur(13px)}to{opacity:1;transform:translate3d(0,0,0);filter:blur(0)}}
@keyframes enterRight{from{opacity:0;transform:translate3d(70px,12px,0);filter:blur(16px)}to{opacity:1;transform:translate3d(0,0,0);filter:blur(0)}}
@keyframes enterBottom{from{opacity:0;transform:translate3d(0,70px,0);filter:blur(18px)}to{opacity:1;transform:translate3d(0,0,0);filter:blur(0)}}
@keyframes sectionWaveGlow {
  from {
    opacity: 0.55;
    filter: drop-shadow(0 0 3px #d4a84e55);
  }
  to {
    opacity: 1;
    filter: drop-shadow(0 0 9px #f0cb7488);
  }
}
@keyframes goldWaveTravel {
  to {
    stroke-dashoffset: -1440;
  }
}
@keyframes roomSceneReveal {
  from {
    opacity: 0.15;
    filter: brightness(0.62) blur(10px);
    transform: scale(1.07);
  }
  to {
    opacity: 1;
    filter: brightness(0.82) blur(0);
    transform: scale(1.035);
  }
}
@keyframes ownerLayerAssemble {
  from {
    opacity: 0;
    filter: blur(16px) drop-shadow(0 18px 34px #0000);
    transform: translate3d(42px, 34px, 0) scale(0.985);
  }
  to {
    opacity: 1;
    filter: blur(0) drop-shadow(0 18px 34px #0009);
    transform: translate3d(0, 0, 0) scale(1);
  }
}
@keyframes tableLayerAssemble {
  from {
    opacity: 0;
    filter: blur(18px) drop-shadow(0 18px 24px #0000);
    transform: translate3d(-12px, 70px, 0) scale(0.985);
  }
  to {
    opacity: 1;
    filter: blur(0) drop-shadow(0 18px 24px #0008);
    transform: translate3d(0, 0, 0) scale(1);
  }
}
@keyframes sectionGoldFlow {
  to {
    background-position: 240% 50%;
  }
}
`;
