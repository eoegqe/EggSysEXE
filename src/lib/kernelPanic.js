import { createPageUrl } from '@/utils';
import { writeBootState } from '@/lib/bootState';

// Power down the system into a kernel panic screen. Stores the reason so the
// KernelPanic page can display it, then hard-navigates away from the OS route.
export function triggerKernelPanic(reason = 'a system operation did not succeed') {
  try { sessionStorage.setItem('eos_kernel_panic_reason', reason); } catch {}
  // Record the error state in the boot flag. Values 4+ are error states;
  // 4 = kernel error (kernel panic). The boot screen recognizes this on the
  // next load and re-shows the panic screen instead of booting normally.
  // Record the error state in the boot flag. Values 4–20 are error states;
  // 4 = kernel error (kernel panic). The boot screen recognizes this on the
  // next load and re-shows the panic screen instead of booting normally.
  writeBootState('4');
  window.location.href = createPageUrl('KernelPanic');
}