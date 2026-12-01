import styled from 'styled-components';

export const Page = styled.div`
  min-height: 100vh;
  background: var(--cream);
`;

export const Header = styled.header`
  position: sticky;
  top: 0;
  z-index: 20;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.75rem clamp(1rem, 5vw, 5rem);
  background: #0b0a09ed;
  border-bottom: 1px solid #c89a504f;
  backdrop-filter: blur(16px);
`;

export const Brand = styled.a`
  display: flex;
  align-items: center;
  gap: 0.8rem;
  color: var(--gold-light);
`;

export const Logo = styled.span`
  display: grid;
  width: 58px;
  height: 58px;
  place-items: center;

  img {
    width: 100%;
    height: 100%;
  }
`;

export const Wordmark = styled.span`
  font: 1.15rem var(--serif);
  letter-spacing: 0.24em;

  span {
    display: block;
    margin-top: 0.3rem;
    font-size: 0.58rem;
    letter-spacing: 0.38em;
  }
`;

export const BackLink = styled.a`
  padding: 0.68rem 1rem;
  border: 1px solid #d6aa61;
  border-radius: 999px;
  color: var(--gold-light);
  background: linear-gradient(100deg, #11100d, #1b1710);
  font-size: 0.69rem;
  font-weight: 600;
  letter-spacing: 0.06em;
  text-transform: uppercase;
`;

export const Content = styled.main`
  width: min(100% - 2rem, 850px);
  min-height: 65vh;
  margin: 0 auto;
  padding: clamp(4rem, 8vw, 7rem) 0;

  h1 {
    margin: 0 0 2rem;
    color: var(--gold-deep);
    font: clamp(3rem, 7vw, 5.5rem) var(--serif);
  }

  h2 {
    margin-top: 2rem;
    font-family: var(--serif);
  }

  a {
    color: var(--gold-deep);
  }
`;

export const Eyebrow = styled.p`
  color: #86602b;
  font-size: 0.68rem;
  font-weight: 650;
  letter-spacing: 0.24em;
  text-transform: uppercase;
`;

export const Notice = styled.div`
  margin: 2rem 0;
  padding: 1.25rem;
  border: 1px solid #c89a5070;
  border-radius: 1rem;
  background: #fffaf0;
`;

export const Footer = styled.footer`
  padding: 2rem;
  color: #d7cdbf;
  background: var(--ink);
  text-align: center;
`;
