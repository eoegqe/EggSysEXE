import React from 'react';
import { Check } from 'lucide-react';

// Twitter/X-style verified checkmark: a small blue circle with a white check.
// Sits inline right after a username, independent of any role badge.
export default function VerifiedBadge({ size = 14, className = '' }) {
  return (
    <span
      className={`inline-flex items-center justify-center rounded-full bg-blue-500 text-white shrink-0 ${className}`}
      style={{ width: size, height: size }}
      title="Verified"
      aria-label="Verified"
    >
      <Check strokeWidth={4} style={{ width: size * 0.68, height: size * 0.68 }} />
    </span>
  );
}