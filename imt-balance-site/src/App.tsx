import { HomePage } from './HomePage';
import { LegalPage } from './LegalPage';
import { GlobalStyle } from './styles';

export default function App() {
  const path = window.location.pathname.replace(/\/$/, '');
  const page = path.endsWith('/impressum') ? <LegalPage kind="impressum" /> : path.endsWith('/datenschutz') ? <LegalPage kind="datenschutz" /> : <HomePage />;
  return <><GlobalStyle />{page}</>;
}
