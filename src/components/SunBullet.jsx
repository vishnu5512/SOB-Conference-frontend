import React from 'react';

export default function SunBullet({ className = "w-3.5 h-3.5 shrink-0 mt-1 object-contain" }) {
  return (
    <img
      src="/images/sun-bullet.png"
      alt="•"
      className={className}
    />
  );
}
