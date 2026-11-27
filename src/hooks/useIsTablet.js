import { useState } from 'react';

// Tablet detection shared by the mobile OS and its built-in apps. The value is
// set by MobileOS into localStorage ("eos_is_tablet") based on screen size.
export function isTabletDevice() {
  try { return localStorage.getItem('eos_is_tablet') === 'true'; } catch { return false; }
}

export function useIsTablet() {
  const [isTablet] = useState(isTabletDevice);
  return isTablet;
}