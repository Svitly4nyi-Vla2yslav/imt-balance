import styled, { createGlobalStyle } from 'styled-components';

export const GlobalStyle = createGlobalStyle`
@property --gold-turn{syntax:"<angle>";initial-value:0deg;inherits:false}
:root{color-scheme:light;--ink:#0b0a09;--ink-2:#15120e;--gold:#c89a50;--gold-light:#f5dc9e;--gold-deep:#765221;--cream:#f3eee5;--cream-2:#e8dfd1;--white:#fffdf9;--text:#211b14;--muted:#c9c0b4;--blue:#101a27;--serif:Georgia,"Times New Roman",serif;--sans:system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;--radius:1.35rem;--shadow:0 24px 80px #0005;--max:1240px}
*{box-sizing:border-box}html{scroll-behavior:smooth;scroll-padding-top:6rem}body{margin:0;background:var(--ink);color:var(--text);font-family:var(--sans);line-height:1.6;-webkit-font-smoothing:antialiased}img{display:block;max-width:100%}a{color:inherit;text-decoration:none}button,input,select,textarea{font:inherit}button{color:inherit}[data-ui~=skip-link]{position:fixed;top:-5rem;left:1rem;z-index:1000;background:var(--white);padding:.75rem 1rem}[data-ui~=skip-link]:focus{top:1rem}[data-ui~=site-header]{position:sticky;z-index:50;top:0;display:flex;align-items:center;justify-content:space-between;gap:2rem;padding:.7rem clamp(1.25rem,5vw,5rem);min-height:86px;background:#0b0a09ed;border-bottom:1px solid #c89a504f;backdrop-filter:blur(16px);-webkit-backdrop-filter:blur(16px)}[data-ui~=brand]{display:flex;align-items:center;gap:.8rem;min-width:190px}[data-ui~=brand__orbit]{width:58px;height:58px;position:relative;display:grid;place-items:center;border-radius:50%;padding:3px;background:conic-gradient(from var(--gold-turn),#6c4a20,#fff0b8,#c6903d,#59401f,#fff0b8,#6c4a20);animation:orbitGlow 13s linear infinite;box-shadow:0 0 18px #d1a35340}[data-ui~=brand__orbit]:before{content:"";position:absolute;inset:2px;border-radius:50%;background:#090807}[data-ui~=brand__orbit] img{position:relative;width:100%;height:100%;border-radius:50%;object-fit:cover}[data-ui~=brand__wordmark]{font:1.15rem var(--serif);letter-spacing:.24em;color:var(--gold-light);line-height:1}[data-ui~=brand__wordmark] span{display:block;font-size:.58rem;letter-spacing:.38em;margin-top:.3rem}[data-ui~=main-nav]{display:flex;align-items:center;gap:clamp(.8rem,2vw,2rem);font-size:.84rem;color:#f5f0e9}[data-ui~=main-nav]>a:not([data-ui~=button]){transition:color .35s ease}[data-ui~=main-nav]>a:not([data-ui~=button]):hover,[data-ui~=main-nav]>a:not([data-ui~=button]):focus-visible{color:var(--gold-light)}[data-ui~=menu-toggle]{display:none}[data-ui~=button]{display:inline-flex;align-items:center;justify-content:center;gap:.7rem;padding:.9rem 1.35rem;border-radius:999px;border:1px solid var(--gold);font-weight:600;letter-spacing:.06em;text-transform:uppercase;font-size:.78rem;transition:transform .35s ease,box-shadow .45s ease,background-position .6s ease,color .35s ease;background-size:200% 100%}[data-ui~=button]:hover,[data-ui~=button]:focus-visible{transform:translateY(-2px);box-shadow:0 0 28px #d8aa5c50}[data-ui~=button--small]{padding:.68rem 1rem;font-size:.69rem}[data-ui~=button--gold]{color:#19120a;border-color:#ffe8b0;background:linear-gradient(110deg,#b77d2b,#f5d992 45%,#bb8330 72%,#f4dfaa);background-size:230% 100%;box-shadow:0 7px 28px #be8f452c}[data-ui~=button--gold]:hover,[data-ui~=button--gold]:focus-visible{background-position:100% 0}[data-ui~=button--outline]{color:var(--gold-light);background:linear-gradient(100deg,#11100d,#1b1710);border-color:#d6aa61}[data-ui~=button--outline]:hover{background:#d6aa61;color:#0b0907}[data-ui~=hero]{position:relative;isolation:isolate;min-height:calc(100svh - 86px);overflow:hidden;background:#0a0908;color:var(--white);display:flex;align-items:center;padding:clamp(3rem,8vh,7rem) clamp(1.5rem,8vw,8rem) 8rem}[data-ui~=hero__backdrop]{position:absolute;inset:0;z-index:-3;background-image:url('/media/images/room-background.webp');background-size:cover;background-position:center 55%;transform:scale(1.025);animation:roomEase 22s ease-in-out infinite alternate}[data-ui~=hero__veil]{position:absolute;inset:0;z-index:-2;background:linear-gradient(90deg,#090807f2 0%,#090807df 31%,#09080783 53%,#09080720 80%),linear-gradient(0deg,#0908079c 0%,transparent 42%,#09080763 100%)}[data-ui~=hero]:after{content:"";position:absolute;inset:0;z-index:-1;background:radial-gradient(ellipse at 74% 60%,#bb833022,transparent 45%),linear-gradient(120deg,transparent 45%,#18202b25 72%,transparent);pointer-events:none}[data-ui~=hero__content]{position:relative;z-index:5;width:min(48%,600px);margin-top:-1.5rem;animation:enterLeft 1.3s cubic-bezier(.2,.8,.2,1) both}[data-ui~=eyebrow]{margin:0 0 .85rem;color:var(--gold-light);text-transform:uppercase;letter-spacing:.24em;font-size:.68rem;font-weight:650}[data-ui~=eyebrow--dark]{color:#86602b}[data-ui~=hero] h1{font:clamp(3.8rem,8.5vw,8.4rem)/.95 var(--serif);font-weight:400;letter-spacing:-.04em;margin:.2rem 0 1.5rem}[data-ui~=gold-shimmer]{color:var(--gold-light);background:linear-gradient(100deg,#9b6a2a 5%,#f6dfaa 24%,#c18a3d 43%,#fff2c7 58%,#b07b32 79%,#f4d996 94%);background-size:230% auto;background-clip:text;-webkit-background-clip:text;-webkit-text-fill-color:transparent;animation:goldFlow 9s ease-in-out infinite}[data-ui~=hero__lead]{font:clamp(1.2rem,2vw,1.8rem)/1.35 var(--serif);color:#fff8e9;max-width:38rem;margin:0 0 1rem}[data-ui~=hero__copy]{max-width:27rem;color:#eee5d9;font-size:1rem;margin:0 0 1.6rem}[data-ui~=hero__actions]{display:flex;align-items:center;gap:1.5rem;flex-wrap:wrap}[data-ui~=text-link]{color:var(--gold-light);font-size:.84rem;letter-spacing:.08em}[data-ui~=text-link] span{display:inline-block;margin-left:.5rem;transition:transform .4s}[data-ui~=text-link]:hover span{transform:translateY(4px)}[data-ui~=hero__portrait-layer]{position:absolute;z-index:2;right:7%;bottom:9%;height:min(78vh,810px);width:min(36vw,540px);display:flex;align-items:flex-end;justify-content:center;pointer-events:none;animation:enterRight 1.65s .15s cubic-bezier(.2,.8,.2,1) both}[data-ui~=hero__portrait]{height:100%;width:100%;object-fit:contain;object-position:center bottom;filter:drop-shadow(0 16px 38px #0009)}[data-ui~=hero__table-layer]{position:absolute;z-index:3;right:-5%;bottom:1.5%;width:min(79vw,1260px);pointer-events:none;animation:enterBottom 1.8s .25s cubic-bezier(.2,.8,.2,1) both}[data-ui~=hero__table]{width:100%;height:auto;filter:drop-shadow(0 20px 24px #0008)}[data-ui~=hero__scroll-note]{position:absolute;z-index:5;bottom:2.6rem;left:clamp(1.5rem,8vw,8rem);display:flex;align-items:center;gap:.7rem;color:#cfc4b4;font-size:.66rem;letter-spacing:.16em;text-transform:uppercase}[data-ui~=hero__scroll-note] span{width:32px;height:1px;background:var(--gold);box-shadow:0 0 12px var(--gold)}[data-ui~=flow-line]{position:absolute;left:0;width:100%;height:64px;z-index:8;pointer-events:none}[data-ui~=flow-line--hero]{bottom:-2px;filter:drop-shadow(0 0 7px #d6a65288)}[data-ui~=flow-line] path{stroke-dasharray:13 16;animation:waveFlow 18s linear infinite}[data-ui~=section]{position:relative;padding:clamp(4.5rem,9vw,8rem) clamp(1.25rem,5vw,5rem)}[data-ui~=services-section],[data-ui~=gallery-section],[data-ui~=booking-section]{background:var(--cream);background-image:radial-gradient(ellipse at 50% 0,#fff9ed 0,transparent 55%),linear-gradient(125deg,#f8f4ec,#eae0d1)}[data-ui~=section-heading]{max-width:760px;margin:0 auto 3rem;text-align:center}[data-ui~=section-heading] h2,[data-ui~=about__content] h2,[data-ui~=gift-copy] h2,[data-ui~=contact-copy] h2{font:clamp(2.6rem,5vw,4.6rem)/1.08 var(--serif);font-weight:400;margin:.2rem 0 .7rem}[data-ui~=section-heading]>p:last-child{max-width:620px;margin:0 auto;color:#62594d}[data-ui~=service-grid]{max-width:var(--max);margin:auto;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:1rem}[data-ui~=service-card]{position:relative;overflow:hidden;padding:1.6rem 1.5rem 1.35rem;border-radius:var(--radius);background:linear-gradient(135deg,#fffdfa,#eee5d7);border:1px solid #be904b78;box-shadow:0 12px 35px #49310d0b;transition:transform .45s ease,box-shadow .5s ease,border-color .5s}[data-ui~=service-card]:before{content:"";position:absolute;inset:0 0 auto;height:2px;background:linear-gradient(90deg,transparent,#b88945,#fff0bd,#aa7938,transparent);transform:translateX(-100%);transition:transform .8s ease}[data-ui~=service-card]:hover{transform:translateY(-5px);box-shadow:0 18px 48px #49310d1c;border-color:#be904b}[data-ui~=service-card]:hover:before{transform:translateX(0)}[data-ui~=service-card__number]{font-size:.66rem;letter-spacing:.15em;color:#9e783e}[data-ui~=service-card__icon]{position:absolute;right:1.35rem;top:1.15rem;color:#b48645;font:2rem var(--serif)}[data-ui~=service-card] h3{font:1.45rem var(--serif);font-weight:500;margin:.8rem 2rem .65rem 0}[data-ui~=service-card__intro]{color:#645a4e;font-size:.88rem;min-height:3.3rem}[data-ui~=service-card] dl{margin:1rem 0 1.15rem;border-top:1px solid #cdb993}[data-ui~=service-card] dl div{display:grid;grid-template-columns:110px 1fr;gap:.7rem;padding:.45rem 0;border-bottom:1px solid #ded2bd;font-size:.75rem}[data-ui~=service-card] dt{color:#776a57}[data-ui~=service-card] dd{margin:0;color:#30271b}[data-ui~=card-link]{display:inline-flex;align-items:center;gap:.6rem;color:#795521;font-size:.75rem;font-weight:700;letter-spacing:.08em;text-transform:uppercase}[data-ui~=card-link] span{transition:transform .3s}[data-ui~=card-link]:hover span{transform:translate(3px,-3px)}[data-ui~=fine-print]{max-width:var(--max);margin:1.1rem auto 0;color:#817767;font-size:.72rem}[data-ui~=section--dark]{position:relative;background:radial-gradient(ellipse at 82% 25%,#18202c 0,transparent 36%),linear-gradient(120deg,#0b0a09,#15120e 55%,#090807);color:#f5eee4;overflow:hidden}[data-ui~=section--dark]:before{content:"";position:absolute;inset:-1px;pointer-events:none;background:radial-gradient(ellipse at 30% 0,#d2a15312,transparent 55%)}[data-ui~=about-section]{display:grid;grid-template-columns:minmax(260px,.8fr) minmax(0,1.2fr);align-items:center;gap:clamp(2.5rem,7vw,7rem);max-width:1600px;margin:auto;padding-block:clamp(5rem,9vw,8.5rem)}[data-ui~=about__photo]{position:relative;justify-self:center;width:min(100%,410px);aspect-ratio:4/5;display:flex;align-items:end;justify-content:center;border-radius:48% 48% 1.5rem 1.5rem;overflow:hidden;background:radial-gradient(ellipse at 50% 30%,#50371c,#17120c 63%,#090807);border:1px solid #c49a58;box-shadow:0 0 40px #d8ad5a1b}[data-ui~=about__photo]:after{content:"";position:absolute;inset:1rem;border:1px solid #e4c47d77;border-radius:48% 48% 1rem 1rem;pointer-events:none}[data-ui~=about__photo] img{width:100%;height:100%;object-fit:contain;object-position:center bottom}[data-ui~=about__content]{position:relative;z-index:1;max-width:700px}[data-ui~=about__content] h2{margin-bottom:1.2rem}[data-ui~=about__content]>p:not([data-ui~=eyebrow]){color:#ded4c6;max-width:44rem}[data-ui~=credentials]{display:grid;grid-template-columns:repeat(3,1fr);gap:.65rem;margin:2rem 0}[data-ui~=credentials]>div{display:flex;align-items:center;gap:.65rem;padding:.85rem .75rem;border:1px solid #c49a584f;border-radius:.9rem;background:#fff2}[data-ui~=credential-icon]{font:1.35rem var(--serif);color:var(--gold-light)}[data-ui~=credentials] b,[data-ui~=credentials] small{display:block}[data-ui~=credentials] b{font:1rem var(--serif);color:#f4d99e}[data-ui~=credentials] small{font-size:.65rem;color:#bfb5a7}[data-ui~=about__content] [data-ui~=button]{margin-top:.4rem}[data-ui~=gallery-section]{overflow:hidden}[data-ui~=gallery]{max-width:var(--max);margin:auto}[data-ui~=gallery-track]{display:grid;grid-auto-columns:minmax(280px,1fr);grid-auto-flow:column;gap:1rem;overflow-x:auto;overscroll-behavior-x:contain;scroll-snap-type:x mandatory;scrollbar-width:none;cursor:grab;padding:.5rem 0 1rem}[data-ui~=gallery-track]::-webkit-scrollbar{display:none}[data-ui~=gallery-track][data-ui~=is-dragging]{cursor:grabbing;scroll-snap-type:none}[data-ui~=gallery-item]{position:relative;min-width:0;overflow:hidden;padding:0;aspect-ratio:1.45;border:1px solid #c59b5e;border-radius:1.2rem;background:#16120c;scroll-snap-align:center;text-align:left;cursor:zoom-in}[data-ui~=gallery-item]:after{content:"";position:absolute;inset:35% 0 0;background:linear-gradient(transparent,#090807c9)}[data-ui~=gallery-item] img{width:100%;height:100%;object-fit:cover;transition:transform 1.2s cubic-bezier(.2,.7,.2,1)}[data-ui~=gallery-item]:nth-child(3) img{object-fit:cover;object-position:center 28%;background:#17120c}[data-ui~=gallery-item]:hover img{transform:scale(1.045)}[data-ui~=gallery-item] span{position:absolute;z-index:1;left:1rem;bottom:.85rem;color:white;font:1.1rem var(--serif)}[data-ui~=gallery-controls]{display:flex;align-items:center;justify-content:center;gap:1.3rem;margin-top:.8rem}[data-ui~=round-control]{width:42px;height:42px;border-radius:50%;border:1px solid #a87b3b;background:#fffcf5;color:#795521;cursor:pointer;transition:background .3s,color .3s}[data-ui~=round-control]:hover{background:#b88945;color:white}[data-ui~=gallery-dots]{display:flex;gap:.5rem}[data-ui~=gallery-dots] span{width:7px;height:7px;border-radius:50%;background:#c9b89d;transition:width .3s,background .3s}[data-ui~=gallery-dots] span[data-ui~=is-active]{width:21px;border-radius:9px;background:#bd8e4a}[data-ui~=gift-section]{display:grid;grid-template-columns:.75fr 1.25fr;align-items:center;gap:4rem;padding-inline:max(1.5rem,calc((100vw - var(--max))/2));border-block:1px solid #bc8e4f}[data-ui~=gift-mark]{width:min(300px,70vw);aspect-ratio:1;border-radius:50%;justify-self:center;display:flex;flex-direction:column;align-items:center;justify-content:center;border:1px solid var(--gold);box-shadow:inset 0 0 0 9px #0e0c09,inset 0 0 0 10px #c79b5570,0 0 36px #d2a1531c;color:var(--gold-light);font-family:var(--serif);background:radial-gradient(circle,#221a0e,#0b0907 70%)}[data-ui~=gift-mark] span{font-size:2rem;letter-spacing:.25em}[data-ui~=gift-mark] i{font-style:normal;color:var(--gold);font-size:2rem}[data-ui~=gift-mark] b{letter-spacing:.4em;font-size:.95rem;font-weight:400}[data-ui~=gift-copy]{max-width:650px}[data-ui~=gift-copy] p:not([data-ui~=eyebrow]){color:#ded4c6;max-width:40rem}[data-ui~=gift-copy] [data-ui~=button]{margin-top:.8rem}[data-ui~=booking-layout]{max-width:var(--max);margin:auto;display:grid;grid-template-columns:.9fr 1.1fr;gap:1.2rem;align-items:stretch}[data-ui~=price-panel],[data-ui~=booking-form]{border:1px solid #bc904c;border-radius:var(--radius);background:#fffaf1d9;box-shadow:0 14px 40px #49310d0e;padding:clamp(1.3rem,3vw,2.2rem)}[data-ui~=price-panel] h3,[data-ui~=booking-form] h3{font:1.7rem var(--serif);margin:0 0 .4rem}[data-ui~=price-range]{font:1.25rem var(--serif);color:#775523}[data-ui~=price-range] strong{font-size:2.8rem;color:#a97732;font-weight:400}[data-ui~=price-panel] ul{list-style:none;padding:0;margin:1.5rem 0 0}[data-ui~=price-panel] li{display:flex;justify-content:space-between;gap:1rem;padding:.8rem 0;border-top:1px solid #d5c3a5;font-size:.86rem}[data-ui~=price-panel] li span{white-space:nowrap;color:#805c2a;font-weight:650}[data-ui~=price-panel] [data-ui~=fine-print]{margin:.8rem 0 0}[data-ui~=booking-form]{display:grid;gap:.65rem}[data-ui~=booking-form] h3{margin:0}[data-ui~=booking-form]>p{margin:0 0 .4rem;color:#6b6257;font-size:.85rem}[data-ui~=booking-form] label{font-size:.78rem;font-weight:650;color:#514538}[data-ui~=booking-form] input,[data-ui~=booking-form] select,[data-ui~=booking-form] textarea{width:100%;border:1px solid #c9b58e;border-radius:.65rem;background:#fffefa;padding:.76rem .8rem;color:#211b14;min-height:46px}[data-ui~=booking-form] textarea{resize:vertical}[data-ui~=booking-form] input:focus,[data-ui~=booking-form] select:focus,[data-ui~=booking-form] textarea:focus{outline:2px solid #b88945;outline-offset:1px}[data-ui~=form-row]{display:grid;grid-template-columns:1fr 1fr;gap:.8rem}[data-ui~=form-row]>div{display:grid;gap:.35rem}[data-ui~=booking-form]>label:not([data-ui~=consent]){display:grid;gap:.35rem}[data-ui~=optional]{font-weight:400;color:#817767}[data-ui~=consent]{display:flex;align-items:flex-start;gap:.6rem;font-weight:400!important;font-size:.72rem!important;line-height:1.5}[data-ui~=consent] input{width:18px;height:18px;min-height:auto;accent-color:#946a2b;margin-top:.1rem}[data-ui~=button--submit]{width:100%;margin-top:.4rem;cursor:pointer}[data-ui~=form-status]{font-size:.69rem!important;color:#6d604d!important;margin:.1rem 0 0!important}[data-ui~=first-visit]{padding-block:clamp(4.5rem,8vw,7rem)}[data-ui~=section-heading--dark]>p:last-child{color:#c9c0b4}[data-ui~=faq-list]{max-width:900px;margin:auto;display:grid;gap:.65rem}[data-ui~=faq-item]{position:relative;border:1px solid #bc904c76;border-radius:.9rem;background:#fff8ed0a;overflow:hidden;transition:border-color .3s,background .3s}[data-ui~=faq-item][open]{background:#fff8ed0e;border-color:#c89a50}[data-ui~=faq-item] summary{padding:1rem 3.2rem 1rem 1.2rem;cursor:pointer;list-style:none;color:#f1ddba;font:1.08rem var(--serif)}[data-ui~=faq-item] summary::-webkit-details-marker{display:none}[data-ui~=faq-item] summary:after{content:"＋";position:absolute;right:1.2rem;color:var(--gold);transition:transform .3s}[data-ui~=faq-item][open] summary:after{transform:rotate(45deg)}[data-ui~=faq-item] p{margin:0;padding:0 1.2rem 1rem;color:#d4c9b9;font-size:.88rem;max-width:760px}[data-ui~=contact-section]{display:grid;grid-template-columns:1fr 1fr;gap:4rem;align-items:center;max-width:1500px;margin:auto;background:var(--cream)}[data-ui~=contact-copy]{position:relative;z-index:1}[data-ui~=contact-copy] h2{margin-bottom:1.5rem}[data-ui~=contact-copy] address,[data-ui~=contact-line]{display:flex;align-items:flex-start;gap:1rem;margin:1rem 0;color:#4f463a;font-style:normal}[data-ui~=contact-copy] address>span:first-child,[data-ui~=contact-line]>span:first-child{width:1.5rem;color:#a77b3b;font-size:1.1rem}[data-ui~=contact-copy] address b{font:1.2rem var(--serif);color:#261e14}[data-ui~=contact-copy] address small{color:#817767}[data-ui~=contact-indent]{display:block;margin-left:2.5rem;color:#817767;font-size:.85rem}[data-ui~=contact-copy] [data-ui~=button]{margin-top:.7rem}[data-ui~=map-card]{position:relative;display:block;min-height:330px;overflow:hidden;border:1px solid #bd914e;border-radius:1.3rem;background:linear-gradient(120deg,#e1dccd,#f5f0e5);box-shadow:0 14px 45px #4e391714}[data-ui~=map-grid]{position:absolute;inset:0;background:linear-gradient(33deg,transparent 40%,#fff9 41% 44%,transparent 45%),linear-gradient(118deg,transparent 36%,#fff9 37% 40%,transparent 41%),linear-gradient(78deg,transparent 62%,#fff9 63% 65%,transparent 66%),linear-gradient(10deg,transparent 26%,#fff9 27% 29%,transparent 30%);background-size:230px 160px,280px 220px,200px 180px,300px 240px}[data-ui~=map-park]{position:absolute;right:10%;top:12%;width:28%;height:33%;border-radius:40% 60% 48% 52%;background:#b9c9a67c;filter:blur(1px)}[data-ui~=map-road]{position:absolute;height:7px;border-radius:10px;background:#fffdf6e8;box-shadow:0 0 0 1px #d2c8b3}[data-ui~=map-road--one]{width:120%;left:-10%;top:49%;transform:rotate(-18deg)}[data-ui~=map-road--two]{width:100%;left:10%;top:28%;transform:rotate(61deg)}[data-ui~=map-road--three]{width:90%;left:22%;top:76%;transform:rotate(32deg)}[data-ui~=map-pin]{position:absolute;left:50%;top:47%;transform:translate(-50%,-50%);display:grid;place-items:center;width:52px;height:52px;border-radius:50% 50% 50% 4px;rotate:-45deg;background:#a67834;color:white;font-size:1.5rem;box-shadow:0 8px 18px #5b411e5c}[data-ui~=map-caption]{position:absolute;left:1rem;bottom:1rem;display:flex;justify-content:space-between;gap:2rem;width:calc(100% - 2rem);padding:.8rem 1rem;border:1px solid #cab68f;border-radius:.8rem;background:#fffdf0e8;color:#362a1a;font:1.15rem var(--serif);backdrop-filter:blur(8px)}[data-ui~=map-caption] small{font: .72rem var(--sans);color:#815b2a;align-self:center}[data-ui~=site-footer]{position:relative;display:grid;grid-template-columns:1fr auto;align-items:center;gap:1rem;padding:2.2rem clamp(1.2rem,5vw,5rem) 1.3rem;background:#090807;color:#cfc4b3;border-top:1px solid #bc904c}[data-ui~=footer-brand]{display:flex;align-items:center;gap:.8rem;color:var(--gold-light);font:1.05rem var(--serif)}[data-ui~=footer-brand] img{border-radius:50%;width:56px;height:56px;object-fit:cover;border:1px solid var(--gold)}[data-ui~=footer-links]{display:flex;gap:1.5rem;font-size:.78rem}[data-ui~=footer-links] a:hover{color:var(--gold-light)}[data-ui~=sound-toggle]{grid-column:1/-1;justify-self:center;display:flex;align-items:center;gap:.6rem;padding:.6rem 1rem;border:1px solid #a87b3b;border-radius:999px;background:#0e0c09;color:#e8d2a5;font-size:.75rem;cursor:pointer}[data-ui~=sound-toggle]:hover{background:#c89a50;color:#100d08}[data-ui~=sound-toggle][aria-pressed=true]{box-shadow:0 0 20px #c89a5045}[data-ui~=copyright]{grid-column:1/-1;text-align:center;margin:0;color:#8f8679;font-size:.66rem}[data-ui~=mobile-booking]{display:none}[data-ui~=lightbox]{position:fixed;z-index:200;inset:0;max-width:min(94vw,1200px);max-height:90vh;padding:1rem;border:1px solid #c89a50;border-radius:1rem;background:#0b0a09;color:white;box-shadow:0 30px 100px #000b}[data-ui~=lightbox]::backdrop{background:#050403e8;backdrop-filter:blur(8px)}[data-ui~=lightbox] img{max-width:88vw;max-height:82vh;object-fit:contain;border-radius:.5rem}[data-ui~=lightbox-close]{position:absolute;z-index:2;right:.7rem;top:.7rem;width:40px;height:40px;border:1px solid #c89a50;border-radius:50%;background:#0b0a09;color:#f4d99e;font-size:1.5rem;cursor:pointer}[data-ui~=flow-line--footer]{position:static;height:30px;display:block;background:var(--ink);filter:drop-shadow(0 0 7px #d6a65270)}[data-ui~=reveal]{opacity:1;transform:none;filter:none}[data-ui~=js] [data-ui~=reveal]{opacity:0;transform:translate3d(0,28px,0);filter:blur(8px);transition:opacity .9s ease,transform .95s cubic-bezier(.2,.8,.2,1),filter .9s ease;transition-delay:var(--delay,0ms)}[data-ui~=js] [data-ui~=reveal][data-reveal=left]{transform:translate3d(-36px,0,0)}[data-ui~=js] [data-ui~=reveal][data-reveal=right]{transform:translate3d(36px,0,0)}[data-ui~=js] [data-ui~=reveal][data-ui~=is-visible]{opacity:1;transform:translate3d(0,0,0);filter:blur(0)}
@keyframes goldFlow{0%,100%{background-position:0% 50%}50%{background-position:100% 50%}}@keyframes orbitGlow{to{--gold-turn:360deg}}@keyframes waveFlow{to{stroke-dashoffset:-240}}@keyframes roomEase{from{transform:scale(1.025)}to{transform:scale(1.07)}}@keyframes enterLeft{from{opacity:0;transform:translate3d(-54px,10px,0);filter:blur(13px)}to{opacity:1;transform:translate3d(0,0,0);filter:blur(0)}}@keyframes enterRight{from{opacity:0;transform:translate3d(70px,12px,0);filter:blur(16px)}to{opacity:1;transform:translate3d(0,0,0);filter:blur(0)}}@keyframes enterBottom{from{opacity:0;transform:translate3d(0,70px,0);filter:blur(18px)}to{opacity:1;transform:translate3d(0,0,0);filter:blur(0)}}
@media(min-width:1500px){[data-ui~=hero]{padding-inline:max(8rem,calc((100vw - 1300px)/2))}[data-ui~=hero__portrait-layer]{right:13%}[data-ui~=hero__table-layer]{right:3%}}
@media(max-width:1050px){[data-ui~=main-nav]{gap:.9rem;font-size:.76rem}[data-ui~=brand]{min-width:auto}[data-ui~=brand__wordmark]{display:none}[data-ui~=hero__content]{width:54%}[data-ui~=hero__portrait-layer]{right:2%;width:42vw}[data-ui~=hero__table-layer]{width:90vw;right:-15%}[data-ui~=service-grid]{grid-template-columns:repeat(2,minmax(0,1fr))}[data-ui~=about-section]{gap:3rem}[data-ui~=credentials]{grid-template-columns:1fr}[data-ui~=credentials]>div{max-width:270px}[data-ui~=booking-layout]{grid-template-columns:.85fr 1.15fr}[data-ui~=contact-section]{gap:2rem}}
@media(max-width:760px){html{scroll-padding-top:5rem}[data-ui~=site-header]{min-height:70px;padding:.45rem 1rem}[data-ui~=brand__orbit]{width:48px;height:48px}[data-ui~=brand__wordmark]{display:block;font-size:1rem}[data-ui~=brand__wordmark] span{font-size:.53rem}[data-ui~=menu-toggle]{display:flex;width:44px;height:44px;flex-direction:column;justify-content:center;align-items:center;gap:5px;border:1px solid #bb8b44;border-radius:50%;background:#0c0a08;color:var(--gold-light)}[data-ui~=menu-toggle] span{width:17px;height:1px;background:currentColor;transition:transform .25s}[data-ui~=menu-toggle][aria-expanded=true] span:first-child{transform:translateY(6px) rotate(45deg)}[data-ui~=menu-toggle][aria-expanded=true] span:nth-child(2){opacity:0}[data-ui~=menu-toggle][aria-expanded=true] span:last-child{transform:translateY(-6px) rotate(-45deg)}[data-ui~=main-nav]{position:absolute;top:calc(100% + 1px);left:0;right:0;display:grid;gap:0;padding:.4rem 1rem 1rem;background:#0b0a09f7;border-bottom:1px solid #bd914e;backdrop-filter:blur(14px);transform:translateY(-8px);opacity:0;pointer-events:none;transition:opacity .25s,transform .25s}[data-ui~=main-nav][data-ui~=is-open]{opacity:1;transform:translateY(0);pointer-events:auto}[data-ui~=main-nav]>a:not([data-ui~=button]){padding:.75rem .4rem;border-bottom:1px solid #c89a501e;font-size:.9rem}[data-ui~=main-nav] [data-ui~=button]{margin-top:.8rem}[data-ui~=hero]{min-height:calc(100svh - 70px);align-items:flex-start;padding:clamp(2.8rem,9vh,5rem) 1.25rem 7rem}[data-ui~=hero__backdrop]{background-position:59% center}[data-ui~=hero__veil]{background:linear-gradient(180deg,#090807e8 0%,#090807ad 36%,#0908074a 62%,#090807bd 100%),linear-gradient(90deg,#0908075c,transparent)}[data-ui~=hero__content]{width:100%;max-width:560px;margin:0;z-index:5}[data-ui~=hero] h1{font-size:clamp(3.6rem,16vw,6.3rem);margin-bottom:1rem}[data-ui~=hero__lead]{font-size:1.35rem;max-width:20rem}[data-ui~=hero__copy]{font-size:.88rem;max-width:19rem}[data-ui~=hero__actions]{gap:.85rem;align-items:flex-start;flex-direction:column}[data-ui~=hero__actions] [data-ui~=button]{padding:.8rem 1rem}[data-ui~=hero__portrait-layer]{right:0;bottom:5%;width:min(67vw,390px);height:min(54vh,530px);opacity:.97}[data-ui~=hero__portrait]{object-position:center bottom}[data-ui~=hero__table-layer]{right:-24%;bottom:-1%;width:125vw;max-width:none;z-index:3}[data-ui~=hero__veil]{z-index:-2}[data-ui~=hero__scroll-note]{display:none}[data-ui~=desktop-break]{display:none}[data-ui~=section]{padding:4.7rem 1.1rem}[data-ui~=section-heading]{margin-bottom:2rem}[data-ui~=section-heading] h2,[data-ui~=about__content] h2,[data-ui~=gift-copy] h2,[data-ui~=contact-copy] h2{font-size:clamp(2.4rem,11vw,3.8rem)}[data-ui~=service-grid]{grid-template-columns:1fr;gap:.8rem}[data-ui~=service-card]{padding:1.2rem;border-radius:1.05rem}[data-ui~=service-card__intro]{min-height:0}[data-ui~=service-card] dl div{grid-template-columns:100px 1fr}[data-ui~=about-section]{grid-template-columns:1fr;gap:2rem;padding-block:4.5rem}[data-ui~=about__photo]{width:min(74vw,340px);aspect-ratio:4/4.7}[data-ui~=about__content]{text-align:center}[data-ui~=about__content]>p:not([data-ui~=eyebrow]){font-size:.9rem}[data-ui~=credentials]{grid-template-columns:1fr 1fr;justify-items:stretch;text-align:left}[data-ui~=credentials]>div{max-width:none}[data-ui~=credentials]>div:last-child{grid-column:1/-1;justify-self:center;width:calc(50% - .4rem)}[data-ui~=gallery-track]{grid-auto-columns:84%;gap:.75rem}[data-ui~=gallery-item]{aspect-ratio:1.15}[data-ui~=gift-section]{grid-template-columns:1fr;gap:1.5rem;text-align:center;padding-block:4.5rem}[data-ui~=gift-mark]{width:190px}[data-ui~=gift-copy]{margin:auto}[data-ui~=booking-layout]{grid-template-columns:1fr;gap:.85rem}[data-ui~=price-panel],[data-ui~=booking-form]{padding:1.2rem}[data-ui~=form-row]{grid-template-columns:1fr 1fr;gap:.6rem}[data-ui~=booking-form] input,[data-ui~=booking-form] select{padding:.68rem .6rem;font-size:.84rem}[data-ui~=faq-item] summary{font-size:1rem;padding:.9rem 2.8rem .9rem 1rem}[data-ui~=faq-item] p{font-size:.82rem;padding-inline:1rem}[data-ui~=contact-section]{grid-template-columns:1fr;gap:1.5rem;padding-block:4.5rem}[data-ui~=map-card]{min-height:240px}[data-ui~=site-footer]{grid-template-columns:1fr;text-align:center;justify-items:center;gap:1rem;padding-bottom:5.5rem}[data-ui~=footer-brand]{flex-direction:column;gap:.4rem}[data-ui~=footer-links]{flex-wrap:wrap;justify-content:center;gap:1rem}[data-ui~=sound-toggle]{grid-column:auto}[data-ui~=copyright]{grid-column:auto}[data-ui~=mobile-booking]{position:fixed;z-index:45;bottom:max(.75rem,env(safe-area-inset-bottom));left:50%;transform:translateX(-50%);display:flex;align-items:center;justify-content:center;gap:.65rem;width:min(calc(100% - 2rem),430px);padding:.88rem 1.2rem;border-radius:999px;border:1px solid #f1d89b;background:linear-gradient(105deg,#9f6f2e,#f2d594 50%,#b77d30);color:#160f07;font-size:.8rem;font-weight:700;letter-spacing:.1em;text-transform:uppercase;box-shadow:0 8px 35px #0007}[data-ui~=flow-line]{height:42px}[data-ui~=flow-line--footer]{height:24px}[data-ui~=lightbox]{padding:.5rem}[data-ui~=lightbox] img{max-width:91vw;max-height:80vh}}
@media(max-width:390px){[data-ui~=brand__wordmark]{font-size:.9rem}[data-ui~=hero__portrait-layer]{width:73vw;right:-7%;height:47vh}[data-ui~=hero__table-layer]{width:142vw;right:-39%}[data-ui~=hero__content]{max-width:95%}[data-ui~=hero__copy]{max-width:15rem}[data-ui~=button]{font-size:.7rem}[data-ui~=form-row]{grid-template-columns:1fr}[data-ui~=credentials]{grid-template-columns:1fr}[data-ui~=credentials]>div:last-child{grid-column:auto;width:100%}}
@media(prefers-reduced-motion:reduce){*,*::before,*::after{scroll-behavior:auto!important;animation-duration:.01ms!important;animation-iteration-count:1!important;transition-duration:.01ms!important}[data-ui~=js] [data-ui~=reveal]{opacity:1;transform:none;filter:none}[data-ui~=gallery-track]{scroll-snap-type:x proximity}}

[data-ui~=legal-page]{min-height:100vh;background:var(--cream);color:var(--text)}[data-ui~=legal-page] [data-ui~=site-header]{position:relative}[data-ui~=legal-content]{max-width:880px;margin:0 auto;padding:clamp(3rem,8vw,6rem) 1.25rem}[data-ui~=legal-content] h1{font:clamp(2.8rem,8vw,5rem)/1.1 var(--serif);font-weight:400}[data-ui~=legal-content] h2{margin-top:2rem;color:#765221;font:1.55rem var(--serif)}[data-ui~=legal-content] p{margin:1rem 0;color:#51483b}[data-ui~=legal-notice]{margin:2rem 0;padding:1rem 1.2rem;border-left:3px solid #bc904c;background:#fff9ed;color:#51483b;border-radius:.2rem .8rem .8rem .2rem}[data-ui~=legal-content] [data-ui~=text-link]{color:#765221}

@media(max-width:760px){html,body{overflow-x:hidden}}

@media(max-width:760px){html,body{overflow-x:hidden}}

/* Align the live page with the approved IMT Balance mockup. */
[data-ui~=site-header] {
  min-height: 94px;
  padding-inline: clamp(1.5rem, 5vw, 5.5rem);
}
[data-ui~=brand] {
  gap: 1rem;
  min-width: 220px;
}
[data-ui~=brand__orbit] {
  width: 78px;
  height: 78px;
  flex: none;
}
[data-ui~=brand__orbit] img {
  object-fit: cover;
}
[data-ui~=brand__wordmark] {
  font-size: 1.28rem;
  letter-spacing: 0.18em;
}
[data-ui~=brand__wordmark] span {
  font-size: 0.67rem;
  letter-spacing: 0.34em;
}
[data-ui~=main-nav] {
  gap: clamp(1rem, 2.1vw, 2rem);
  font-family: var(--serif);
  font-size: 0.96rem;
}
[data-ui~=hero] {
  min-height: calc(100svh - 94px);
  padding: clamp(4rem, 9vh, 7rem) clamp(2.5rem, 7vw, 7.5rem) 8rem;
}
[data-ui~=hero__veil] {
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
[data-ui~=hero__content] {
  width: min(48%, 710px);
  margin-top: -1.6rem;
}
[data-ui~=hero] h1 {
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
[data-ui~=hero] h1:after {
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
[data-ui~=hero__lead] {
  max-width: 43rem;
  font-size: clamp(1.25rem, 2vw, 1.8rem);
  font-style: italic;
  line-height: 1.35;
  margin-bottom: 0.85rem;
}
[data-ui~=hero__copy] {
  max-width: 36rem;
  font: clamp(1rem, 1.3vw, 1.22rem)/1.55 var(--serif);
  color: #f3e8d8;
  margin-bottom: 1.45rem;
}
[data-ui~=hero__actions] [data-ui~=text-link] {
  display: none;
}
[data-ui~=hero__actions] [data-ui~=button] {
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
[data-ui~=hero__actions] [data-ui~=button]:hover {
  background: linear-gradient(100deg, #a87831, #f3d58c, #a87831);
  color: #100c06;
}
[data-ui~=hero__portrait-layer] {
  right: 13%;
  bottom: 5%;
  width: min(34vw, 520px);
  height: min(79vh, 760px);
}
[data-ui~=hero__table-layer] {
  right: -2%;
  bottom: -2%;
  width: min(65vw, 1080px);
  max-height: 76vh;
}
[data-ui~=hero__table] {
  width: 100%;
  height: auto;
  object-fit: contain;
}
[data-ui~=hero__scroll-note] {
  bottom: 2.4rem;
}
[data-ui~=flow-line--hero] {
  height: 72px;
  filter: drop-shadow(0 0 8px #f4d184aa);
}
/* Gentle gold contours repeat the mockup's flowing section boundaries. */
main > [data-ui~=section]:before {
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
@media (max-width: 1100px) and (min-width: 901px) {
  [data-ui~=main-nav] {
    gap: 0.7rem;
    font-size: 0.81rem;
  }
  [data-ui~=brand] {
    min-width: 80px;
  }
  [data-ui~=brand__wordmark] {
    display: none;
  }
  [data-ui~=brand__orbit] {
    width: 66px;
    height: 66px;
  }
  [data-ui~=hero__content] {
    width: 51%;
  }
  [data-ui~=hero] h1 {
    font-size: clamp(3.5rem, 5.5vw, 5.2rem);
  }
  [data-ui~=hero__portrait-layer] {
    right: 10%;
    width: 36vw;
  }
  [data-ui~=hero__table-layer] {
    width: min(64vw, 850px);
    right: -4%;
  }
}
@media (max-width: 900px) {
  [data-ui~=site-header] {
    min-height: 70px;
    padding: 0.45rem 1rem;
    gap: 0.75rem;
  }
  [data-ui~=brand] {
    min-width: 0;
    gap: 0.65rem;
  }
  [data-ui~=brand__orbit] {
    width: 48px;
    height: 48px;
  }
  [data-ui~=brand__wordmark] {
    display: block;
    font-size: 0.95rem;
    letter-spacing: 0.14em;
  }
  [data-ui~=brand__wordmark] span {
    font-size: 0.53rem;
    letter-spacing: 0.28em;
  }
  [data-ui~=menu-toggle] {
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
  [data-ui~=menu-toggle] span {
    width: 17px;
    height: 1px;
    background: currentColor;
    transition: transform 0.25s;
  }
  [data-ui~=menu-toggle][aria-expanded="true"] span:first-child {
    transform: translateY(6px) rotate(45deg);
  }
  [data-ui~=menu-toggle][aria-expanded="true"] span:nth-child(2) {
    opacity: 0;
  }
  [data-ui~=menu-toggle][aria-expanded="true"] span:last-child {
    transform: translateY(-6px) rotate(-45deg);
  }
  [data-ui~=main-nav] {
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
  [data-ui~=main-nav][data-ui~=is-open] {
    opacity: 1;
    transform: translateY(0);
    pointer-events: auto;
  }
  [data-ui~=main-nav] > a:not([data-ui~=button]) {
    padding: 0.75rem 0.4rem;
    border-bottom: 1px solid #c89a501e;
    font: 0.94rem var(--serif);
  }
  [data-ui~=main-nav] [data-ui~=button] {
    margin-top: 0.8rem;
  }
  [data-ui~=hero] {
    min-height: calc(100svh - 70px);
    align-items: flex-start;
    padding: clamp(3.3rem, 8vh, 5rem) 1.6rem 17rem;
  }
  [data-ui~=hero__veil] {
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
  [data-ui~=hero__content] {
    width: min(72%, 600px);
    max-width: 600px;
    margin: 0;
    z-index: 5;
  }
  [data-ui~=hero] h1 {
    font-size: clamp(3.3rem, 8.5vw, 5.5rem);
    white-space: normal;
    margin-bottom: 0.4rem;
  }
  [data-ui~=hero] h1:after {
    width: 75%;
    margin: 0.3rem 0 0.65rem;
  }
  [data-ui~=hero__lead] {
    font-size: clamp(1.15rem, 3vw, 1.55rem);
    max-width: 27rem;
  }
  [data-ui~=hero__copy] {
    font-size: 0.96rem;
    max-width: 25rem;
  }
  [data-ui~=hero__portrait-layer] {
    right: 0;
    bottom: 6%;
    width: min(48vw, 390px);
    height: min(51vh, 470px);
  }
  [data-ui~=hero__table-layer] {
    right: -5%;
    bottom: -1%;
    width: min(68vw, 600px);
    max-height: none;
  }
  [data-ui~=hero__scroll-note] {
    display: none;
  }
  [data-ui~=service-grid] {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
@media (max-width: 760px) {
  [data-ui~=hero] {
    min-height: calc(100svh - 70px);
    padding: 2.8rem 1.2rem 16.5rem;
  }
  [data-ui~=hero__backdrop] {
    background-position: 62% center;
  }
  [data-ui~=hero__content] {
    width: 100%;
    max-width: 510px;
  }
  [data-ui~=hero] h1 {
    font-size: clamp(3.25rem, 12.5vw, 4.7rem);
    line-height: 1.02;
  }
  [data-ui~=hero__lead] {
    font-size: 1.2rem;
    max-width: 22rem;
  }
  [data-ui~=hero__copy] {
    font-size: 0.88rem;
    max-width: 20rem;
  }
  [data-ui~=hero__actions] [data-ui~=button] {
    min-width: 0;
    min-height: 54px;
    padding: 0.85rem 1.15rem;
    font-size: 0.82rem;
  }
  [data-ui~=hero__portrait-layer] {
    right: 0;
    bottom: 5%;
    width: min(67vw, 355px);
    height: min(47vh, 410px);
  }
  [data-ui~=hero__table-layer] {
    right: -9%;
    bottom: 0;
    width: min(106vw, 570px);
  }
  main > [data-ui~=section]:before {
    height: 25px;
  }
}
@media (max-width: 390px) {
  [data-ui~=hero] {
    padding-inline: 1rem;
    padding-bottom: 15rem;
  }
  [data-ui~=hero] h1 {
    font-size: 3.05rem;
  }
  [data-ui~=hero__portrait-layer] {
    right: -2%;
    width: 67vw;
    height: 43vh;
  }
  [data-ui~=hero__table-layer] {
    right: -14%;
    width: 112vw;
  }
}
@media (prefers-reduced-motion: reduce) {
  main > [data-ui~=section]:before {
    animation: none;
  }
}
/* Final spacing corrections from the live responsive review. */
[data-ui~=hero__copy] {
  max-width: 29rem;
}
[data-ui~=hero__lead] {
  max-width: 33rem;
}
@media (max-width: 900px) {
  [data-ui~=hero] h1 {
    font-size: clamp(2.45rem, 6.8vw, 3.8rem);
    white-space: nowrap;
  }
}
@media (max-width: 760px) {
  [data-ui~=hero] h1 {
    font-size: clamp(2.35rem, 9.5vw, 3.35rem);
    white-space: nowrap;
  }
}
@media (max-width: 390px) {
  [data-ui~=hero] h1 {
    font-size: clamp(2.1rem, 9.3vw, 2.4rem);
  }
}
#nl-badge-frame {
  display: none !important;
}
/* Desktop composition follows the approved full-page layout. */
@media (min-width: 1101px) {
  main {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    grid-template-areas: "hero hero" "services services" "about gallery" "booking faq" "contact contact";
    align-items: stretch;
  }
  [data-ui~=hero] {
    grid-area: hero;
  }
  [data-ui~=services-section] {
    grid-area: services;
  }
  [data-ui~=about-section] {
    grid-area: about;
  }
  [data-ui~=gallery-section] {
    grid-area: gallery;
  }
  [data-ui~=booking-section] {
    grid-area: booking;
  }
  [data-ui~=first-visit] {
    grid-area: faq;
  }
  [data-ui~=contact-section] {
    grid-area: contact;
  }
  [data-ui~=services-section],[data-ui~=gallery-section],[data-ui~=booking-section],[data-ui~=first-visit] {
    padding: 3.2rem clamp(1.5rem, 2.8vw, 3rem);
  }
  [data-ui~=section-heading] {
    margin-bottom: 1.7rem;
  }
  [data-ui~=section-heading] h2 {
    font-size: clamp(2.8rem, 4.1vw, 4.3rem);
  }
  [data-ui~=service-grid] {
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 0.75rem;
  }
  [data-ui~=service-card] {
    padding: 1.05rem;
    border-radius: 1rem;
  }
  [data-ui~=service-card] h3 {
    font-size: 1.22rem;
  }
  [data-ui~=service-card__intro] {
    min-height: 3.5rem;
    font-size: 0.82rem;
  }
  [data-ui~=service-card] dl div {
    grid-template-columns: 84px 1fr;
    gap: 0.4rem;
    font-size: 0.68rem;
  }
  [data-ui~=about-section] {
    max-width: none;
    margin: 0;
    grid-template-columns: minmax(130px, 0.55fr) minmax(0, 1.45fr);
    gap: 1.15rem;
    padding: 3.2rem clamp(1.2rem, 2.3vw, 2.4rem);
  }
  [data-ui~=about__photo] {
    width: min(100%, 220px);
    aspect-ratio: 1;
    border-radius: 50%;
    align-self: center;
  }
  [data-ui~=about__photo]:after {
    inset: 0.55rem;
    border-radius: 50%;
  }
  [data-ui~=about__photo] img {
    object-fit: cover;
    object-position: center 20%;
  }
  [data-ui~=about__content] h2 {
    font-size: clamp(2.1rem, 3vw, 3.3rem);
  }
  [data-ui~=about__content] > p:not([data-ui~=eyebrow]) {
    font-size: 0.88rem;
  }
  [data-ui~=credentials] {
    grid-template-columns: 1fr;
    gap: 0.4rem;
    margin: 1.2rem 0;
  }
  [data-ui~=credentials] > div {
    max-width: none;
    padding: 0.55rem 0.65rem;
  }
  [data-ui~=credentials] small {
    font-size: 0.68rem;
  }
  [data-ui~=gallery-section] {
    padding-inline: clamp(1.2rem, 2.3vw, 2.4rem);
  }
  [data-ui~=gallery-track] {
    grid-auto-columns: minmax(0, 1fr);
    gap: 0.55rem;
  }
  [data-ui~=gallery-item] {
    aspect-ratio: 1.15;
    border-radius: 0.9rem;
  }
  [data-ui~=gallery-item] span {
    left: 0.65rem;
    bottom: 0.6rem;
    font-size: 0.92rem;
  }
  [data-ui~=gallery-controls] {
    margin-top: 0.25rem;
  }
  [data-ui~=booking-section] {
    padding-inline: clamp(1.2rem, 2.3vw, 2.4rem);
  }
  [data-ui~=booking-layout] {
    grid-template-columns: 0.9fr 1.1fr;
    gap: 0.65rem;
  }
  [data-ui~=price-panel],[data-ui~=booking-form] {
    padding: 1rem;
    border-radius: 1rem;
  }
  [data-ui~=price-panel] h3,[data-ui~=booking-form] h3 {
    font-size: 1.35rem;
  }
  [data-ui~=price-panel] > p,[data-ui~=booking-form] > p {
    font-size: 0.78rem;
  }
  [data-ui~=price-range] strong {
    font-size: 2.2rem;
  }
  [data-ui~=price-panel] li {
    font-size: 0.72rem;
    padding: 0.55rem 0;
  }
  [data-ui~=booking-form] {
    gap: 0.45rem;
  }
  [data-ui~=booking-form] input,[data-ui~=booking-form] select,[data-ui~=booking-form] textarea {
    padding: 0.58rem 0.62rem;
    min-height: 40px;
    font-size: 0.75rem;
  }
  [data-ui~=booking-form] label {
    font-size: 0.7rem;
  }
  [data-ui~=booking-form] [data-ui~=form-row] {
    gap: 0.45rem;
  }
  [data-ui~=consent] {
    font-size: 0.64rem !important;
  }
  [data-ui~=button--submit] {
    font-size: 0.68rem;
    padding: 0.7rem 0.6rem;
  }
  [data-ui~=first-visit] {
    padding-inline: clamp(1.2rem, 2.3vw, 2.4rem);
  }
  [data-ui~=first-visit] [data-ui~=section-heading] {
    margin-bottom: 1.4rem;
  }
  [data-ui~=faq-list] {
    gap: 0.48rem;
  }
  [data-ui~=faq-item] summary {
    font-size: 0.9rem;
    padding: 0.78rem 2.6rem 0.78rem 1rem;
  }
  [data-ui~=faq-item] p {
    font-size: 0.76rem;
  }
  [data-ui~=contact-section] {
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
  [data-ui~=contact-section] [data-ui~=contact-copy] h2 {
    font-size: clamp(2.6rem, 4vw, 4rem);
  }
  [data-ui~=contact-section] [data-ui~=contact-copy] address,[data-ui~=contact-section] [data-ui~=contact-line] {
    color: #eee4d7;
  }
  [data-ui~=contact-section] [data-ui~=contact-copy] address b {
    color: #f3d9a1;
  }
  [data-ui~=contact-section] [data-ui~=contact-copy] address small,[data-ui~=contact-section] [data-ui~=contact-indent] {
    color: #c9c0b4;
  }
  [data-ui~=contact-section] [data-ui~=map-card] {
    min-height: 230px;
  }
}
@media (min-width: 761px) and (max-width: 1100px) {
  main {
    display: block;
  }
}
@media (max-width: 760px) {
  body:not([data-ui~=scrolled-past-hero]) [data-ui~=mobile-booking] {
    opacity: 0;
    visibility: hidden;
    transform: translate(-50%, 130%);
    pointer-events: none;
  }
  body[data-ui~=scrolled-past-hero] [data-ui~=mobile-booking] {
    opacity: 1;
    visibility: visible;
    transform: translate(-50%, 0);
    transition:
      opacity 0.3s,
      transform 0.3s,
      visibility 0.3s;
  }
}

[data-ui~=voucher-note] {
  display: grid;
  gap: 0.3rem;
  margin-top: 1rem;
  padding: 0.75rem 0.85rem;
  border: 1px solid #c89a5070;
  border-radius: 0.85rem;
  background: linear-gradient(120deg, #fff8eb, #f3e7d4);
}
[data-ui~=voucher-note] b {
  font: 1rem var(--serif);
  color: #765221;
}
[data-ui~=voucher-note] span {
  font-size: 0.7rem;
  color: #62584b;
}
[data-ui~=voucher-note] a {
  font-size: 0.68rem;
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: #805c2a;
}
@media (max-width: 1100px) {
  [data-ui~=voucher-note] {
    margin-top: 0.7rem;
  }
}

@media (min-width: 1101px) {
  [data-ui~=hero__table-layer] {
    width: min(60vw, 980px);
    right: -2%;
    bottom: -8%;
  }
}

@media (min-width: 1101px) {
  [data-ui~=service-card] {
    display: grid;
    grid-template-columns: minmax(84px, 0.46fr) minmax(0, 0.84fr);
    gap: 0.8rem;
    align-items: start;
  }
  [data-ui~=service-card__number] {
    position: absolute;
    left: 0.75rem;
    top: 0.75rem;
    z-index: 2;
    padding: 0.25rem 0.4rem;
    border-radius: 0.4rem;
    background: #fff9eddf;
    backdrop-filter: blur(8px);
  }
  [data-ui~=service-card__image] {
    grid-column: 1;
    grid-row: 1;
    width: 100%;
    height: 118px;
    object-fit: cover;
    border: 1px solid #d5bd8b;
    border-radius: 0.75rem;
  }
  [data-ui~=service-card__body] {
    grid-column: 2;
    min-width: 0;
  }
  [data-ui~=service-card__body] h3 {
    margin: 0.05rem 1rem 0.5rem 0;
    font-size: 1.13rem;
  }
  [data-ui~=service-card__body] [data-ui~=service-card__intro] {
    min-height: 0;
    font-size: 0.77rem;
    line-height: 1.45;
  }
  [data-ui~=service-card__body] dl {
    margin: 0.65rem 0 0.75rem;
  }
  [data-ui~=service-card__body] dl div {
    grid-template-columns: 66px 1fr;
    gap: 0.3rem;
    font-size: 0.64rem;
    padding: 0.38rem 0;
  }
  [data-ui~=service-card__body] [data-ui~=card-link] {
    font-size: 0.64rem;
    letter-spacing: 0.04em;
  }
  [data-ui~=service-card__icon] {
    right: 0.75rem;
    top: 0.55rem;
    font-size: 1.35rem;
  }
}
@media (max-width: 1100px) {
  [data-ui~=service-card] {
    display: grid;
    grid-template-columns: 92px minmax(0, 1fr);
    gap: 0.75rem;
    align-items: start;
  }
  [data-ui~=service-card__number] {
    position: absolute;
    left: 0.7rem;
    top: 0.7rem;
    z-index: 2;
    padding: 0.22rem 0.35rem;
    border-radius: 0.35rem;
    background: #fff9eddf;
    backdrop-filter: blur(8px);
  }
  [data-ui~=service-card__image] {
    grid-column: 1;
    grid-row: 1;
    width: 100%;
    height: 106px;
    object-fit: cover;
    border: 1px solid #d5bd8b;
    border-radius: 0.7rem;
  }
  [data-ui~=service-card__body] {
    grid-column: 2;
    min-width: 0;
  }
  [data-ui~=service-card__body] h3 {
    margin: 0.05rem 1rem 0.5rem 0;
  }
  [data-ui~=service-card__body] [data-ui~=service-card__intro] {
    min-height: 0;
  }
  [data-ui~=service-card__icon] {
    right: 0.7rem;
    top: 0.55rem;
    font-size: 1.35rem;
  }
}
@media (max-width: 390px) {
  [data-ui~=service-card] {
    grid-template-columns: 78px minmax(0, 1fr);
    gap: 0.6rem;
  }
  [data-ui~=service-card__image] {
    height: 94px;
  }
  [data-ui~=service-card__body] h3 {
    font-size: 1.08rem;
  }
}

@media (max-width: 760px) {
  [data-ui~=hero__portrait-layer] {
    bottom: -2%;
    height: min(43vh, 380px);
  }
  [data-ui~=hero__table-layer] {
    bottom: -4%;
  }
}

@media (max-width: 760px) {
  [data-ui~=service-grid] {
    grid-template-columns: 1fr;
  }
}

/* Restore the soft, flowing gold frame from the approved IMT Balance reference. */
[data-ui~=site-header] {
  position: sticky;
  overflow: visible;
  border-bottom: 0;
}
[data-ui~=header-wave] {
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
[data-ui~=wave-base] {
  stroke-dasharray: none;
  opacity: 0.72;
}
[data-ui~=wave-glint] {
  stroke-dasharray: 105 1335;
  stroke-dashoffset: 0;
  stroke-linecap: round;
  opacity: 0.88;
  animation: goldWaveTravel 18s linear infinite;
}
@keyframes goldWaveTravel {
  to {
    stroke-dashoffset: -1440;
  }
}
[data-ui~=flow-line] path {
  stroke-dasharray: none;
  animation: none;
}
[data-ui~=flow-line] [data-ui~=wave-base] {
  opacity: 0.66;
}
[data-ui~=flow-line] [data-ui~=wave-glint] {
  stroke-dasharray: 115 1325;
  stroke-dashoffset: 0;
  opacity: 0.95;
  animation: goldWaveTravel 20s linear infinite;
}
[data-ui~=flow-line--hero] {
  height: 74px;
  bottom: -2px;
  filter: drop-shadow(0 0 9px #e2b65f99);
}
[data-ui~=flow-line--footer] {
  position: relative;
  display: block;
  margin-top: -3rem;
  height: 68px;
  z-index: 4;
  filter: drop-shadow(0 0 8px #dcae5a80);
}
[data-ui~=hero] {
  overflow: hidden;
}
[data-ui~=hero__content] {
  width: min(54%, 820px);
}
[data-ui~=hero] h1 {
  font-size: clamp(3.35rem, 4.8vw, 5.2rem);
  line-height: 1;
  letter-spacing: 0.01em;
  white-space: nowrap;
  margin: 0.2rem 0 0.15rem;
}
[data-ui~=hero] h1:after {
  display: none;
}
[data-ui~=hero__ornament] {
  display: flex;
  align-items: center;
  gap: 0.55rem;
  width: min(78%, 450px);
  height: 24px;
  margin: 0.25rem 0 0.75rem;
  color: #e3bd70;
}
[data-ui~=hero__ornament] span {
  height: 1px;
  flex: 1;
  background: linear-gradient(90deg, transparent, #a77b38 22%, #f4d893);
}
[data-ui~=hero__ornament] span:last-child {
  background: linear-gradient(90deg, #f4d893, #a77b38 78%, transparent);
}
[data-ui~=hero__ornament] svg {
  width: 30px;
  height: 24px;
  flex: none;
  filter: drop-shadow(0 0 5px #e2bd7266);
}
[data-ui~=hero__actions] [data-ui~=button] {
  border: 1px solid #e6c374;
  background: linear-gradient(105deg, #0d0b08ed, #20180fce 55%, #0d0b08ed);
  color: #f3d48f;
  box-shadow:
    0 0 26px #d8aa5c28,
    inset 0 0 16px #f4d9940c;
}
[data-ui~=hero__actions] [data-ui~=button]:hover,[data-ui~=hero__actions] [data-ui~=button]:focus-visible {
  background: linear-gradient(105deg, #a87831, #f3d58c 52%, #a87831);
  color: #120d06;
}
[data-ui~=hero__actions] [data-ui~=icon-calendar] {
  width: 1.28rem;
  height: 1.28rem;
  flex: none;
}
[data-ui~=hero__table-layer] {
  width: min(74vw, 1280px);
  right: -5%;
  bottom: -3%;
}
[data-ui~=hero__portrait-layer] {
  right: 11%;
  bottom: 4%;
  width: min(35vw, 535px);
}
main > [data-ui~=section]:before {
  height: 42px;
  opacity: 0.85;
}
@media (max-width: 1100px) and (min-width: 901px) {
  [data-ui~=hero__content] {
    width: min(56%, 680px);
  }
  [data-ui~=hero] h1 {
    font-size: clamp(3.1rem, 5vw, 4.4rem);
  }
  [data-ui~=hero__table-layer] {
    width: min(76vw, 1050px);
    right: -7%;
    bottom: -2%;
  }
}
@media (max-width: 900px) {
  [data-ui~=site-header] {
    overflow: visible;
  }
  [data-ui~=header-wave] {
    bottom: -25px;
    height: 52px;
  }
  [data-ui~=hero] {
    overflow: hidden;
  }
  [data-ui~=hero__content] {
    width: min(78%, 600px);
  }
  [data-ui~=hero] h1 {
    font-size: clamp(2.35rem, 6.8vw, 3.8rem);
    white-space: nowrap;
  }
  [data-ui~=hero__ornament] {
    width: 72%;
    height: 20px;
    margin: 0.2rem 0 0.55rem;
  }
  [data-ui~=hero__ornament] svg {
    width: 26px;
    height: 20px;
  }
  [data-ui~=hero__table-layer] {
    width: min(84vw, 680px);
    right: -9%;
    bottom: -3%;
  }
  [data-ui~=flow-line--hero] {
    height: 54px;
  }
  main > [data-ui~=section]:before {
    height: 28px;
  }
}
@media (max-width: 760px) {
  [data-ui~=hero__content] {
    width: 100%;
    max-width: 510px;
  }
  [data-ui~=hero] h1 {
    font-size: clamp(2.15rem, 8.9vw, 3.25rem);
    white-space: nowrap;
  }
  [data-ui~=hero__ornament] {
    width: 76%;
  }
  [data-ui~=hero__actions] [data-ui~=button] {
    min-width: 0;
  }
  [data-ui~=hero__table-layer] {
    width: min(106vw, 570px);
    right: -9%;
    bottom: -4%;
  }
}
@media (max-width: 390px) {
  [data-ui~=hero] h1 {
    font-size: clamp(2rem, 8.8vw, 2.25rem);
  }
}
@media (prefers-reduced-motion: reduce) {
  [data-ui~=wave-glint],[data-ui~=flow-line] [data-ui~=wave-glint] {
    animation: none;
    stroke-dasharray: none;
  }
}

/* Photographic hero rebuilt from three independent SVG image layers. */
[data-ui~=hero-scene] {
  position: absolute;
  inset: 0;
  z-index: 0;
  overflow: hidden;
  pointer-events: none;
}
[data-ui~=hero-scene__layer] {
  position: absolute;
  display: block;
  overflow: visible;
}
[data-ui~=hero-scene__room] {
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
[data-ui~=hero-scene] [data-ui~=hero__veil] {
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
[data-ui~=hero-scene__owner] {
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
[data-ui~=hero-scene__table] {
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
@media (max-width: 1100px) and (min-width: 901px) {
  [data-ui~=hero-scene__owner] {
    right: 11%;
    height: min(88vh, 780px);
  }
  [data-ui~=hero-scene__table] {
    width: min(94vw, 1300px);
    right: -8%;
    bottom: -7%;
  }
}
@media (max-width: 900px) {
  [data-ui~=hero-scene__room] {
    object-position: 58% center;
  }
  [data-ui~=hero-scene__owner] {
    right: -2%;
    bottom: -2%;
    height: min(58vh, 500px);
  }
  [data-ui~=hero-scene__table] {
    width: min(110vw, 740px);
    right: -20%;
    bottom: -3%;
  }
}
@media (max-width: 760px) {
  [data-ui~=hero-scene] [data-ui~=hero__veil] {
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
  [data-ui~=hero-scene__owner] {
    right: -4%;
    height: min(56vh, 470px);
  }
  [data-ui~=hero-scene__table] {
    width: min(112vw, 650px);
    right: -22%;
    bottom: -2%;
  }
}
@media (prefers-reduced-motion: reduce) {
  [data-ui~=hero-scene__room],[data-ui~=hero-scene__owner],[data-ui~=hero-scene__table] {
    animation: none;
    filter: none;
    opacity: 1;
    transform: none;
  }
}

/* Final foreground alignment: keep the linen clear of the lead copy. */
[data-ui~=hero-scene__owner] {
  right: 10%;
}
[data-ui~=hero-scene__table] {
  right: -13%;
}
@media (min-width: 1600px) {
  [data-ui~=hero-scene__table] {
    right: -7%;
  }
}
@media (max-width: 900px) {
  [data-ui~=hero-scene__owner] {
    right: -2%;
  }
  [data-ui~=hero-scene__table] {
    right: -20%;
  }
}
@media (max-width: 760px) {
  [data-ui~=hero-scene__owner] {
    right: -4%;
  }
  [data-ui~=hero-scene__table] {
    right: -22%;
  }
}

/* Keep the copy above the foreground photo layers and the generated portrait cropped at the table edge. */
[data-ui~=hero__content] {
  position: relative;
  z-index: 5;
}
@media (max-width: 900px) {
  [data-ui~=hero__content] {
    z-index: 5;
  }
}

/* Desktop hero: preserve clear copy and keep the table below the text block. */
@media (min-width: 1101px) {
  [data-ui~=hero-scene] {
    z-index: 1;
  }
  [data-ui~=hero__content] {
    position: relative;
    z-index: 10 !important;
  }
  [data-ui~=hero-scene__table] {
    bottom: -23%;
    right: -13%;
  }
}

/* Curved section edge: the panel itself follows the same soft wave as its gold divider. */
[data-ui~=hero],
main > [data-ui~=section] {
  -webkit-mask-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1440 1000' preserveAspectRatio='none'%3E%3Cpath d='M0 0H1440V960 C1280 940 1160 980 960 960 S640 940 480 960 S160 980 0 950Z' fill='white'/%3E%3C/svg%3E");
  mask-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1440 1000' preserveAspectRatio='none'%3E%3Cpath d='M0 0H1440V960 C1280 940 1160 980 960 960 S640 940 480 960 S160 980 0 950Z' fill='white'/%3E%3C/svg%3E");
  -webkit-mask-size: 100% 100%;
  mask-size: 100% 100%;
  -webkit-mask-repeat: no-repeat;
  mask-repeat: no-repeat;
}
main > [data-ui~=section] {
  padding-bottom: clamp(5rem, 8vw, 7.5rem);
}
main > [data-ui~=section]:before {
  top: auto;
  bottom: 0;
  height: 54px;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1440 70' preserveAspectRatio='none'%3E%3Cpath d='M0 48 C220 34 360 56 560 47 S900 31 1080 46 S1280 55 1440 39' fill='none' stroke='white' stroke-width='2'/%3E%3C/svg%3E");
  filter: drop-shadow(0 0 4px #d4a84eaa) drop-shadow(0 0 11px #d4a84e66);
  opacity: 0.88;
  animation: sectionWaveGlow 8s ease-in-out infinite alternate;
}
main > [data-ui~=section]:after {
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
@keyframes sectionGoldFlow {
  to {
    background-position: 240% 50%;
  }
}
[data-ui~=flow-line] path[data-ui~=wave-base] {
  stroke-dasharray: none;
  stroke-width: 2.4;
  filter: drop-shadow(0 0 4px #e3bd68aa);
}
[data-ui~=flow-line] path[data-ui~=wave-glint] {
  stroke: #fff4d2;
  stroke-width: 3.2;
  stroke-linecap: round;
  stroke-dasharray: 105 1335;
  stroke-dashoffset: 0;
  filter: blur(0.6px) drop-shadow(0 0 8px #fff0bd);
  animation: waveFlow 8s linear infinite;
}
@media (min-width: 1101px) {
  [data-ui~=hero-scene__table] {
    bottom: -27%;
  }
}
@media (max-width: 1100px) and (min-width: 901px) {
  [data-ui~=hero-scene__table] {
    bottom: -16%;
  }
}
@media (max-width: 900px) {
  [data-ui~=hero-scene__table] {
    bottom: -5%;
  }
}
@media (max-width: 760px) {
  [data-ui~=hero-scene__table] {
    bottom: -5%;
  }
}
@media (prefers-reduced-motion: reduce) {
  main > [data-ui~=section]:before,
  main > [data-ui~=section]:after,[data-ui~=flow-line] path[data-ui~=wave-glint] {
    animation: none !important;
  }
}

/* Final hero spacing: keep the linen clear of the copy and let the table sit lower. */
@media (min-width: 1101px) {
  [data-ui~=hero-scene__table] {
    width: min(88vw, 1680px);
    right: clamp(-520px, -38vw, -300px);
    bottom: -34%;
  }
}
@media (max-width: 1100px) and (min-width: 901px) {
  [data-ui~=hero-scene__table] {
    width: min(82vw, 1020px);
    right: -32%;
    bottom: -19%;
  }
}
@media (max-width: 900px) {
  [data-ui~=hero-scene__table] {
    width: min(105vw, 610px);
    right: -24%;
    bottom: -9%;
  }
}
@media (max-width: 760px) {
  [data-ui~=hero-scene__table] {
    width: min(105vw, 610px);
    right: -24%;
    bottom: -9%;
  }
}
@media (max-width: 390px) {
  [data-ui~=hero-scene__table] {
    width: 105vw;
    right: -27%;
    bottom: -9%;
  }
}

/* Align the tabletop edge with the therapist's resting hand at medium desktop widths. */
@media (min-width: 1101px) and (max-width: 1599px) {
  [data-ui~=hero-scene__table] {
    right: clamp(-460px, -30vw, -400px);
  }
}

`;

export const PageRoot = styled.div`
  min-height: 100%;
`;
