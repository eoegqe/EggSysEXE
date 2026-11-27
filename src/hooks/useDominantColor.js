import { useEffect, useState } from 'react';
import { getDominantColor } from '@/lib/colorSampler';

// Returns the dominant vibrant color of an image URL (or null while loading /
// if the image can't be sampled). Re-runs when the URL changes.
export function useDominantColor(url) {
  const [color, setColor] = useState(null);
  useEffect(() => {
    let cancelled = false;
    if (!url) { setColor(null); return; }
    getDominantColor(url).then((c) => { if (!cancelled) setColor(c); });
    return () => { cancelled = true; };
  }, [url]);
  return color;
}