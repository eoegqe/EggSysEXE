// Determines whether a built-in app should crash because its linked service is unavailable.
// Returns { serviceName } when the app should crash, or null otherwise.
export function getAppServiceCrash(appId, eggSysApps, installedApps, disabledServices) {
  if (!appId || !Array.isArray(eggSysApps) || !eggSysApps.length) return null;
  const appRecord = eggSysApps.find(a => a.app_id === appId && a.app_type === 'app');
  if (!appRecord || !appRecord.depends_on_service) return null;
  if (appRecord.runs_without_service === true) return null;

  const serviceId = appRecord.depends_on_service;
  const serviceRecord = eggSysApps.find(a => a.app_id === serviceId && a.app_type === 'service');
  const serviceName = serviceRecord?.name || serviceId;

  const disabled = Array.isArray(disabledServices) && disabledServices.includes(serviceId);
  const uninstalled = Array.isArray(installedApps) && installedApps.some(ia => ia.app_id === serviceId && ia.is_uninstalled === true);

  if (disabled || uninstalled) return { serviceName };
  return null;
}