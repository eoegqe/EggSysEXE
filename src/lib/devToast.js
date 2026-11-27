import { toast as sonnerToast } from 'sonner';

// Centralized developer-mode gate for result/confirmation toasts.
// When Developer Options is disabled, all toast notifications are suppressed
// (the action still runs — only the visual feedback is hidden). Dismissal is
// always allowed so pending toasts can still be cleared.
const isDevMode = () => {
  try {
    return localStorage.getItem('eos_dev_options_enabled') === 'true';
  } catch {
    return false;
  }
};

const gate = (fn) => (...args) => (isDevMode() ? fn(...args) : undefined);

export const toast = Object.assign(gate(sonnerToast), {
  success: gate(sonnerToast.success),
  error: gate(sonnerToast.error),
  message: gate(sonnerToast.message),
  info: gate(sonnerToast.info),
  warning: gate(sonnerToast.warning),
  loading: gate(sonnerToast.loading),
  custom: gate(sonnerToast.custom),
  promise: gate(sonnerToast.promise),
  dismiss: sonnerToast.dismiss,
});

// Ungated pass-through for toasts that must always show regardless of
// Developer Mode (e.g. the "Developer Options enabled" confirmation itself).
export const toastUngated = sonnerToast;

export default toast;