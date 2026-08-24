import React from 'react';

export default function Logo({ className = "h-14 w-auto" }) {
  return (
    <img 
      src="/logo.png" 
      alt="DN Hospitality - Partnership | Trust | Scalability" 
      className={`object-contain ${className} hover:scale-105 transition-transform duration-200`}
    />
  );
}
