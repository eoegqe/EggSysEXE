import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import RegistryEditor from '@/components/os/apps/RegistryEditor';

export function requestRegistryEditor() { window.dispatchEvent(new CustomEvent('eggsys_show_registry_editor')); }
export default function RegistryEditorLayer() {
  const [open, setOpen] = useState(false);
  const [target, setTarget] = useState(() => document.fullscreenElement || document.body);
  useEffect(() => {
    const updateTarget = () => setTarget(document.fullscreenElement || document.body);
    const show = async () => { if (document.fullscreenElement?.tagName === 'IFRAME') await document.exitFullscreen(); updateTarget(); setOpen(true); };
    window.addEventListener('eggsys_show_registry_editor', show);
    document.addEventListener('fullscreenchange', updateTarget);
    return () => { window.removeEventListener('eggsys_show_registry_editor', show); document.removeEventListener('fullscreenchange', updateTarget); };
  }, []);
  if (!open) return null;
  return createPortal(<RegistryEditor onClose={() => setOpen(false)} />, target);
}