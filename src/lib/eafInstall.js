import { base44 } from '@/api/base44Client';
import { getDeviceId } from '@/lib/deviceId';
import { offloadReactZip } from '@/lib/reactZipStorage';

// Core EAF install: offload any React ZIP payload, then create the
// InstalledApp record scoped to this device. Shared by the standard
// EAF Installer flow, the "install_open" direct-open mode, and the
// custom installer's EggSys.install() callback.
//
// Does NOT invalidate the installed-apps query — callers do that so the
// right hooks refresh. Throws on failure so callers can surface errors.
export async function installEafApp(parsedApp) {
  const stored = await offloadReactZip(parsedApp);
  return base44.entities.InstalledApp.create({
    name: parsedApp.name,
    app_id: parsedApp.app_id,
    version: parsedApp.version,
    description: parsedApp.description || 'No description',
    icon: parsedApp.icon || 'Package',
    color: parsedApp.color || 'from-gray-500 to-slate-500',
    html_content: parsedApp.html_content || '',
    app_data: stored,
    permissions: {},
    device_id: getDeviceId(),
  });
}