import { confirmAction, alertAction } from '@/components/os/ConfirmDialog';
import { isOsOwned } from '@/lib/osOwnership';

// Gate deleting a required system file behind Trusted Installer. A user who
// has NOT claimed device ownership is blocked — Trusted Installer refuses the
// request. The device owner can grant themselves permission (confirm) to
// uninstall it. Returns true only when the owner confirmed.
export async function confirmSystemFileDelete(file) {
  if (!isOsOwned()) {
    await alertAction(
      `Trusted Installer blocked the request.\n\n"${file.name}" is a required system file. Only the device owner can grant permission to uninstall it.`,
      { title: 'Trusted Installer', okText: 'OK' }
    );
    return false;
  }
  const message = `You're the device owner, so permission comes from yourself.\n\n"${file.name}" is a required system file. Deleting it may break the feature that depends on it.`;
  return confirmAction(message, { title: 'Permission from yourself', confirmText: 'Uninstall', cancelText: 'Cancel', danger: true });
}