import React from 'react';

const EGGSYS_LOGO_URL = 'https://media.base44.com/images/public/6946b759fb67abb9152e7314/c697387e9_file_000000006d3481f5be81064990edc01f.png';

export default function EggSysIcon({ className, size, ...props }) {
  return (
    <div className="w-full h-full bg-black flex items-center justify-center overflow-hidden rounded-[inherit]">
      <img src={EGGSYS_LOGO_URL} alt="EggetSystem" className="w-full h-full object-contain" draggable={false} {...props} />
    </div>
  );
}
