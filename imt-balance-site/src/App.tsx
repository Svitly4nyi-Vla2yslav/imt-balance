import { ConceptPage } from './ConceptPage';
import { LegalPage } from './LegalPage';
import { GlobalStyle } from './styles';

export default function App() {
  const path = window.location.pathname.replace(/\/$/, '');
  if (path.endsWith('/impressum') || path.endsWith('/datenschutz')) {
    return <><GlobalStyle /><LegalPage kind={path.endsWith('/impressum') ? 'impressum' : 'datenschutz'} /></>;
  }
  return <ConceptPage />;
}
