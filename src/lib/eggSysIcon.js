import { getEggSysIcon as baseGetEggSysIcon } from '@/lib/eggSysIconMap';
import SpotifyIcon from '@/components/os/SpotifyIcon';
import EggSysIcon from '@/components/os/EggSysIcon';

// Brand icons that aren't part of lucide are injected here so the EggSysApps
// `icon` string field can reference real brand logos (e.g. "Spotify", "EggSys").
export function getEggSysIcon(name) {
  if (name === 'Spotify') return SpotifyIcon;
  if (name === 'EggSys') return EggSysIcon;
  return baseGetEggSysIcon(name);
}