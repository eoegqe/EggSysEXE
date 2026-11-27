import React, { useState } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { Server as ServerIcon, ChevronDown, Check, Globe } from 'lucide-react';
import { getJoinedServers, getActiveServer, setActiveServer } from '@/lib/serverContext';

export default function ServerPicker({ onPick }) {
  const [open, setOpen] = useState(false);
  const queryClient = useQueryClient();
  const { data: servers = [] } = useQuery({ queryKey: ['joined-servers'], queryFn: getJoinedServers });

  if (!servers.length) return null;

  const active = getActiveServer();
  const activeName = active?.name || 'Default';

  const pick = (server) => {
    setActiveServer(server);
    setOpen(false);
    queryClient.invalidateQueries({ queryKey: ['active-server'] });
    if (onPick) onPick(server);
  };

  return (
    <div className="relative">
      <button
        onClick={() => setOpen((o) => !o)}
        className="flex items-center gap-2 px-3 py-2 rounded-xl bg-white/15 hover:bg-white/25 backdrop-blur-md border border-white/20 text-white text-sm font-medium transition-all"
      >
        {active ? <ServerIcon className="w-4 h-4" /> : <Globe className="w-4 h-4" />}
        <span className="max-w-[120px] truncate">{activeName}</span>
        <ChevronDown className="w-4 h-4 opacity-70" />
      </button>

      {open && (
        <>
          <div className="fixed inset-0 z-40" onClick={() => setOpen(false)} />
          <div className="absolute bottom-full mb-2 left-0 z-50 w-56 bg-gray-900/95 backdrop-blur-xl border border-white/15 rounded-xl shadow-2xl overflow-hidden">
            <button
              onClick={() => pick(null)}
              className="w-full flex items-center justify-between gap-2 px-3 py-2.5 text-left text-sm text-white hover:bg-white/10 transition-colors"
            >
              <span className="flex items-center gap-2">
                <Globe className="w-4 h-4 text-white/60" />
                Default
              </span>
              {!active && <Check className="w-4 h-4 text-green-400" />}
            </button>
            <div className="border-t border-white/10" />
            {servers.map((s) => (
              <button
                key={s.id}
                onClick={() => pick(s)}
                className="w-full flex items-center justify-between gap-2 px-3 py-2.5 text-left text-sm text-white hover:bg-white/10 transition-colors"
              >
                <span className="flex items-center gap-2 min-w-0">
                  <ServerIcon className="w-4 h-4 text-amber-400 shrink-0" />
                  <span className="truncate">{s.name}</span>
                </span>
                {active?.id === s.id && <Check className="w-4 h-4 text-green-400 shrink-0" />}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}