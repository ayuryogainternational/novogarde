import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { SITE_CONFIG } from './config/site';
import { Home } from './pages/Home';

export function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path={SITE_CONFIG.routes.home} element={<Home />} />
        {/* Future standalone pages prepared in scalable router architecture */}
        <Route
          path={SITE_CONFIG.routes.aboutPlaceholder}
          element={<Navigate to={SITE_CONFIG.routes.home} replace />}
        />
        <Route
          path={SITE_CONFIG.routes.insurancePlaceholder}
          element={<Navigate to={SITE_CONFIG.routes.home} replace />}
        />
        <Route
          path={SITE_CONFIG.routes.partnersPlaceholder}
          element={<Navigate to={SITE_CONFIG.routes.home} replace />}
        />
        <Route
          path={SITE_CONFIG.routes.contactPlaceholder}
          element={<Navigate to={SITE_CONFIG.routes.home} replace />}
        />
        <Route
          path={SITE_CONFIG.routes.loginPlaceholder}
          element={<Navigate to={SITE_CONFIG.routes.home} replace />}
        />
        <Route
          path={SITE_CONFIG.routes.privacyPlaceholder}
          element={<Navigate to={SITE_CONFIG.routes.home} replace />}
        />
        <Route
          path={SITE_CONFIG.routes.termsPlaceholder}
          element={<Navigate to={SITE_CONFIG.routes.home} replace />}
        />
        <Route
          path="*"
          element={<Navigate to={SITE_CONFIG.routes.home} replace />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
