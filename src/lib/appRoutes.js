import { pagesConfig } from '../pages.config';

// Explicit routes registered in App.jsx (kept in sync manually).
const EXPLICIT_ROUTES = [
  '/',
  '/login',
  '/register',
  '/EggetSystemBeta',
  '/MobileOSBeta',
  '/TvOS',
  '/spotify-callback',
  '/status',
  '/DownloadAPK',
  '/DownloadEXE',
  '/profile',
  '/ServerDashboard',
  '/VR',
  '/VR10010101110',
  '/mobileweb',
  '/Mobile100010101110',
  '/desktopweb',
  '/Desktop100010101110'
];

// Computed lazily (not at module-load) to avoid a circular-import crash:
// pagesConfig imports OS pages → admin chain → DisabledRoutesTab → this module
// → pagesConfig. Evaluating pagesConfig.Pages at the top level would run while
// pagesConfig is still initializing (undefined) and throw. By the time this
// function is called at render time, pagesConfig is fully evaluated.
export const getAllRoutes = () => {
  const pageConfigRoutes = Object.keys(pagesConfig.Pages).map((key) => `/${key}`);
  return Array.from(new Set([...EXPLICIT_ROUTES, ...pageConfigRoutes])).sort();
};