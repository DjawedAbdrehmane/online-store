import { HelmetProvider } from 'react-helmet-async';
import AppRouter from './router/AppRouter';
import './styles/global.scss';

export default function App() {
  return (
    <HelmetProvider>
      <AppRouter />
    </HelmetProvider>
  );
}
