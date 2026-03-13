import React from 'react';

// ============ SMALL UTILITY ICONS ============
export function BackIcon({ size = 24 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path d="M20 12H4M4 12L10 6M4 12L10 18" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}
export function SoundIcon({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path d="M11 5L6 9H2V15H6L11 19V5Z" fill="currentColor"/>
      <path d="M15.54 8.46C16.48 9.4 17 10.67 17 12C17 13.33 16.48 14.6 15.54 15.54" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
      <path d="M19.07 4.93C20.97 6.83 22 9.35 22 12C22 14.65 20.97 17.17 19.07 19.07" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
    </svg>
  );
}
export function LightbulbIcon({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path d="M12 2C8.13 2 5 5.13 5 9C5 11.38 6.19 13.47 8 14.74V17C8 17.55 8.45 18 9 18H15C15.55 18 16 17.55 16 17V14.74C17.81 13.47 19 11.38 19 9C19 5.13 15.87 2 12 2Z" fill="currentColor" opacity="0.9"/>
      <rect x="9" y="19" width="6" height="1.5" rx="0.75" fill="currentColor" opacity="0.7"/>
    </svg>
  );
}
export function CheckIcon({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="10" fill="url(#cc)"/>
      <path d="M7 12L10 15L17 8" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
      <defs><linearGradient id="cc" x1="2" y1="2" x2="22" y2="22" gradientUnits="userSpaceOnUse"><stop stopColor="#34D399"/><stop offset="1" stopColor="#059669"/></linearGradient></defs>
    </svg>
  );
}
export function WrongIcon({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="10" fill="url(#wc)"/>
      <path d="M8 8L16 16M16 8L8 16" stroke="white" strokeWidth="2.5" strokeLinecap="round"/>
      <defs><linearGradient id="wc" x1="2" y1="2" x2="22" y2="22" gradientUnits="userSpaceOnUse"><stop stopColor="#F87171"/><stop offset="1" stopColor="#DC2626"/></linearGradient></defs>
    </svg>
  );
}
export function StarIcon({ size = 24, filled = true }: { size?: number; filled?: boolean }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none">
      <path d="M16 2 L19.5 11.5 L30 11.5 L21.8 17.8 L24.8 27.5 L16 21.5 L7.2 27.5 L10.2 17.8 L2 11.5 L12.5 11.5 Z"
        fill={filled ? 'url(#sf)' : 'none'} stroke={filled ? 'none' : 'rgba(255,255,255,0.3)'} strokeWidth="1.5"/>
      {filled && <ellipse cx="13" cy="10" rx="3" ry="1.5" fill="white" opacity="0.35" transform="rotate(-20 13 10)" />}
      {filled && <defs><linearGradient id="sf" x1="2" y1="2" x2="30" y2="30" gradientUnits="userSpaceOnUse"><stop stopColor="#FDE68A"/><stop offset="0.5" stopColor="#FCD34D"/><stop offset="1" stopColor="#D97706"/></linearGradient></defs>}
    </svg>
  );
}
export function CoinIcon({ size = 24 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none">
      <ellipse cx="16" cy="17" rx="13" ry="5" fill="#B45309" opacity="0.4" />
      <circle cx="16" cy="15" r="13" fill="url(#cg)"/>
      <circle cx="16" cy="15" r="10" fill="url(#cf)"/>
      <text x="16" y="20" textAnchor="middle" fill="#92400E" fontSize="11" fontWeight="900" fontFamily="serif">$</text>
      <ellipse cx="12" cy="10" rx="4" ry="2" fill="white" opacity="0.3" transform="rotate(-20 12 10)"/>
      <defs>
        <linearGradient id="cg" x1="4" y1="4" x2="28" y2="28" gradientUnits="userSpaceOnUse"><stop stopColor="#FCD34D"/><stop offset="1" stopColor="#D97706"/></linearGradient>
        <radialGradient id="cf" cx="14" cy="12" r="10" gradientUnits="userSpaceOnUse"><stop stopColor="#FDE68A"/><stop offset="1" stopColor="#F59E0B"/></radialGradient>
      </defs>
    </svg>
  );
}
export function TrophyIcon({ size = 32 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
      <rect x="20" y="54" width="24" height="5" rx="2.5" fill="url(#tb)"/>
      <rect x="24" y="49" width="16" height="6" rx="2" fill="url(#tb)"/>
      <path d="M16 8 H48 L44 40 Q32 46 20 40 Z" fill="url(#tc)"/>
      <path d="M16 8 H48 L44 40 Q32 46 20 40 Z" fill="url(#ts)"/>
      <path d="M16 12 Q6 12 6 22 Q6 32 16 34" stroke="url(#th)" strokeWidth="4" fill="none" strokeLinecap="round"/>
      <path d="M48 12 Q58 12 58 22 Q58 32 48 34" stroke="url(#th)" strokeWidth="4" fill="none" strokeLinecap="round"/>
      <path d="M32 18 L34 24 L40 24 L35 28 L37 34 L32 30 L27 34 L29 28 L24 24 L30 24 Z" fill="url(#tstar)"/>
      <ellipse cx="26" cy="16" rx="5" ry="3" fill="white" opacity="0.35" transform="rotate(-10 26 16)"/>
      <defs>
        <linearGradient id="tc" x1="16" y1="8" x2="48" y2="46" gradientUnits="userSpaceOnUse"><stop stopColor="#FCD34D"/><stop offset="1" stopColor="#B45309"/></linearGradient>
        <linearGradient id="ts" x1="16" y1="8" x2="16" y2="26" gradientUnits="userSpaceOnUse"><stop stopColor="white" stopOpacity="0.3"/><stop offset="1" stopColor="transparent"/></linearGradient>
        <linearGradient id="tb" x1="0" y1="0" x2="1" y2="0" gradientUnits="objectBoundingBox"><stop stopColor="#D97706"/><stop offset="1" stopColor="#92400E"/></linearGradient>
        <linearGradient id="th" x1="0" y1="0" x2="1" y2="1" gradientUnits="objectBoundingBox"><stop stopColor="#FCD34D"/><stop offset="1" stopColor="#D97706"/></linearGradient>
        <linearGradient id="tstar" x1="0" y1="0" x2="0" y2="1" gradientUnits="objectBoundingBox"><stop stopColor="white" stopOpacity="0.9"/><stop offset="1" stopColor="#FDE68A"/></linearGradient>
      </defs>
    </svg>
  );
}
export function FireIcon({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path d="M12 2C12 2 14 6 14 9C14 9 16 7 16 5C16 5 20 9 20 14C20 17.87 16.42 21 12 21C7.58 21 4 17.87 4 14C4 9 8 5 8 5C8 5 8 9 10 9C10 6 12 2 12 2Z" fill="url(#fg)"/>
      <path d="M12 14C12 14 13 16 12 18C11 20 10 18 10 16C10 14 12 14 12 14Z" fill="white" opacity="0.6"/>
      <defs><linearGradient id="fg" x1="4" y1="2" x2="20" y2="21" gradientUnits="userSpaceOnUse"><stop stopColor="#FCD34D"/><stop offset="0.5" stopColor="#F97316"/><stop offset="1" stopColor="#DC2626"/></linearGradient></defs>
    </svg>
  );
}
export function ShieldIcon({ size = 32 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
      <path d="M32 4 L54 14 L54 34 Q54 52 32 60 Q10 52 10 34 L10 14 Z" fill="url(#shg)"/>
      <path d="M32 10 L48 18 L48 34 Q48 48 32 54 Q16 48 16 34 L16 18 Z" fill="url(#shi)"/>
      <path d="M22 32 L28 38 L42 24" stroke="white" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
      <defs>
        <linearGradient id="shg" x1="10" y1="4" x2="54" y2="60" gradientUnits="userSpaceOnUse"><stop stopColor="#10B981"/><stop offset="1" stopColor="#065F46"/></linearGradient>
        <linearGradient id="shi" x1="16" y1="10" x2="48" y2="54" gradientUnits="userSpaceOnUse"><stop stopColor="#059669"/><stop offset="1" stopColor="#064E3B"/></linearGradient>
      </defs>
    </svg>
  );
}
export function ShopIcon({ size = 24 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path d="M4 7H20L19 18C19 18.55 18.55 19 18 19H6C5.45 19 5 18.55 5 18L4 7Z" fill="currentColor" opacity="0.9"/>
      <path d="M2 7H22" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
      <path d="M9 7V5C9 3.9 9.9 3 11 3H13C14.1 3 15 3.9 15 5V7" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
      <path d="M12 11V16M9.5 13.5H14.5" stroke="white" strokeWidth="1.5" strokeLinecap="round" opacity="0.6"/>
    </svg>
  );
}
export function UserIcon({ size = 24 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="8" r="4" fill="currentColor" opacity="0.9"/>
      <path d="M4 20C4 16.13 7.58 13 12 13C16.42 13 20 16.13 20 20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" fill="none" opacity="0.8"/>
    </svg>
  );
}
export function RepeatIcon({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path d="M1 4V10H7" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M23 20V14H17" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M20.49 9C19.7 6.91 18.16 5.19 16.17 4.15C14.19 3.1 11.88 2.82 9.72 3.36C7.55 3.89 5.65 5.21 4.36 7.07C3.07 8.93 2.49 11.2 2.73 13.47" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"/>
      <path d="M3.51 15C4.29 17.09 5.83 18.81 7.82 19.85C9.8 20.9 12.11 21.18 14.28 20.64C16.44 20.1 18.34 18.79 19.63 16.93C20.92 15.07 21.5 12.8 21.27 10.53" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"/>
    </svg>
  );
}
export function HorizontalIcon({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <rect x="2" y="4" width="20" height="16" rx="3" stroke="currentColor" strokeWidth="2" fill="none"/>
      <line x1="12" y1="4" x2="12" y2="20" stroke="currentColor" strokeWidth="1.5" strokeDasharray="2 2"/>
      <rect x="3" y="5" width="8" height="14" rx="2" fill="currentColor" opacity="0.3"/>
    </svg>
  );
}
export function VerticalIcon({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <rect x="4" y="2" width="16" height="20" rx="3" stroke="currentColor" strokeWidth="2" fill="none"/>
      <line x1="4" y1="12" x2="20" y2="12" stroke="currentColor" strokeWidth="1.5" strokeDasharray="2 2"/>
      <rect x="5" y="3" width="14" height="8" rx="2" fill="currentColor" opacity="0.3"/>
    </svg>
  );
}
export function LockIcon({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <rect x="5" y="11" width="14" height="10" rx="2" fill="currentColor" opacity="0.7"/>
      <path d="M8 11V7C8 4.79 9.79 3 12 3C14.21 3 16 4.79 16 7V11" stroke="currentColor" strokeWidth="2" strokeLinecap="round" fill="none"/>
      <circle cx="12" cy="16" r="1.5" fill="white" opacity="0.8"/>
    </svg>
  );
}
export function HomeIcon({ size = 24 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path d="M3 9.5L12 3L21 9.5V20C21 20.55 20.55 21 20 21H15V15H9V21H4C3.45 21 3 20.55 3 20V9.5Z" fill="currentColor" opacity="0.9"/>
    </svg>
  );
}

// ============ GAME CATEGORY ICONS (small, for wrapper/header) ============
function MathSmall({ size = 24 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none">
      <rect x="4" y="6" width="32" height="28" rx="5" fill="url(#ms1)"/>
      <text x="20" y="15" textAnchor="middle" fill="white" fontSize="5" fontFamily="monospace" fontWeight="bold">2+3=5</text>
      {[0,1,2,3].map(c=>[0,1,2].map(r=>(
        <rect key={`${c}${r}`} x={6+c*7} y={18+r*6} width="5" height="4" rx="1" fill="white" opacity={c===3?0.8:0.4}/>
      )))}
      <defs><linearGradient id="ms1" x1="4" y1="6" x2="36" y2="34" gradientUnits="userSpaceOnUse"><stop stopColor="#3B82F6"/><stop offset="1" stopColor="#1D4ED8"/></linearGradient></defs>
    </svg>
  );
}
function LettersSmall({ size = 24 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none">
      <rect x="3" y="5" width="30" height="26" rx="3" fill="url(#ls1)"/>
      <rect x="3" y="5" width="30" height="26" rx="3" fill="url(#ls2)"/>
      <rect x="18" y="5" width="2" height="26" fill="url(#lsp)"/>
      <rect x="20" y="7" width="11" height="22" rx="1" fill="url(#lp)"/>
      <text x="12" y="23" textAnchor="middle" fill="white" fontSize="12" fontFamily="Fredoka One, serif" fontWeight="bold">A</text>
      <text x="26" y="23" textAnchor="middle" fill="#EC4899" fontSize="12" fontFamily="Fredoka One, serif" fontWeight="bold">B</text>
      <defs>
        <linearGradient id="ls1" x1="3" y1="5" x2="33" y2="31" gradientUnits="userSpaceOnUse"><stop stopColor="#EC4899"/><stop offset="1" stopColor="#9D174D"/></linearGradient>
        <linearGradient id="ls2" x1="3" y1="5" x2="3" y2="18" gradientUnits="userSpaceOnUse"><stop stopColor="#F9A8D4" stopOpacity="0.35"/><stop offset="1" stopColor="transparent"/></linearGradient>
        <linearGradient id="lsp" x1="18" y1="5" x2="20" y2="31" gradientUnits="userSpaceOnUse"><stop stopColor="#BE185D"/><stop offset="1" stopColor="#831843"/></linearGradient>
        <linearGradient id="lp" x1="20" y1="7" x2="31" y2="29" gradientUnits="userSpaceOnUse"><stop stopColor="#FFF7ED"/><stop offset="1" stopColor="#FEF3C7"/></linearGradient>
      </defs>
    </svg>
  );
}
function ColorsSmall({ size = 24 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none">
      <path d="M6 20 C6 10 11 4 20 4 C29 4 34 10 34 20 C34 26 29 31 24 31L22 31C20 31 18 29 18 27C18 25 20 23 22 23" fill="url(#colP)"/>
      <circle cx="14" cy="13" r="4" fill="url(#cr)"/>
      <circle cx="21" cy="9" r="4" fill="url(#cy)"/>
      <circle cx="28" cy="13" r="4" fill="url(#cb)"/>
      <circle cx="30" cy="21" r="4" fill="url(#cg)"/>
      <circle cx="11" cy="21" r="4" fill="url(#cp)"/>
      <defs>
        <radialGradient id="colP" cx="20" cy="20" r="16" gradientUnits="userSpaceOnUse"><stop stopColor="#FEF3C7"/><stop offset="1" stopColor="#F59E0B"/></radialGradient>
        <radialGradient id="cr"><stop stopColor="#F87171"/><stop offset="1" stopColor="#DC2626"/></radialGradient>
        <radialGradient id="cy"><stop stopColor="#FCD34D"/><stop offset="1" stopColor="#D97706"/></radialGradient>
        <radialGradient id="cb"><stop stopColor="#60A5FA"/><stop offset="1" stopColor="#2563EB"/></radialGradient>
        <radialGradient id="cg"><stop stopColor="#4ADE80"/><stop offset="1" stopColor="#16A34A"/></radialGradient>
        <radialGradient id="cp"><stop stopColor="#C084FC"/><stop offset="1" stopColor="#7C3AED"/></radialGradient>
      </defs>
    </svg>
  );
}
function AnimalsSmall({ size = 24 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none">
      <circle cx="20" cy="22" r="14" fill="url(#am)"/>
      <circle cx="20" cy="22" r="11" fill="url(#af)"/>
      <ellipse cx="14" cy="19" rx="2.5" ry="3" fill="white"/>
      <ellipse cx="26" cy="19" rx="2.5" ry="3" fill="white"/>
      <circle cx="14.5" cy="19" r="1.5" fill="#1E3A8A"/>
      <circle cx="26.5" cy="19" r="1.5" fill="#1E3A8A"/>
      <ellipse cx="20" cy="25" rx="3.5" ry="2.5" fill="url(#an)"/>
      <path d="M17 27 Q20 29.5 23 27" stroke="#92400E" strokeWidth="1" strokeLinecap="round" fill="none"/>
      <defs>
        <radialGradient id="am" cx="20" cy="20" r="14" gradientUnits="userSpaceOnUse"><stop stopColor="#D97706"/><stop offset="1" stopColor="#78350F"/></radialGradient>
        <radialGradient id="af" cx="20" cy="18" r="11" gradientUnits="userSpaceOnUse"><stop stopColor="#FDE68A"/><stop offset="1" stopColor="#F59E0B"/></radialGradient>
        <radialGradient id="an"><stop stopColor="#F9A8D4"/><stop offset="1" stopColor="#EC4899"/></radialGradient>
      </defs>
    </svg>
  );
}
function MemorySmall({ size = 24 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none">
      <rect x="4" y="11" width="15" height="20" rx="3" fill="url(#mc1)"/>
      <rect x="21" y="11" width="15" height="20" rx="3" fill="url(#mc2)"/>
      <path d="M11.5 15 L13 20 L17 20 L13.8 22.5 L15 27 L11.5 24.5 L8 27 L9.2 22.5 L6 20 L10 20 Z" fill="url(#mstar)"/>
      <path d="M28.5 15 L30 20 L34 20 L30.8 22.5 L32 27 L28.5 24.5 L25 27 L26.2 22.5 L23 20 L27 20 Z" fill="url(#mstar)"/>
      <circle cx="20" cy="13" r="2" fill="#FCD34D"/>
      <defs>
        <linearGradient id="mc1" x1="4" y1="11" x2="19" y2="31" gradientUnits="userSpaceOnUse"><stop stopColor="#7C3AED"/><stop offset="1" stopColor="#4C1D95"/></linearGradient>
        <linearGradient id="mc2" x1="21" y1="11" x2="36" y2="31" gradientUnits="userSpaceOnUse"><stop stopColor="#7C3AED"/><stop offset="1" stopColor="#4C1D95"/></linearGradient>
        <linearGradient id="mstar" x1="0" y1="0" x2="0" y2="1" gradientUnits="objectBoundingBox"><stop stopColor="#FCD34D"/><stop offset="1" stopColor="#F59E0B"/></linearGradient>
      </defs>
    </svg>
  );
}
function NumbersSmall({ size = 24 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none">
      <circle cx="20" cy="20" r="16" fill="url(#ns1)"/>
      <text x="20" y="27" textAnchor="middle" fill="white" fontSize="18" fontFamily="Fredoka One, serif" fontWeight="bold">12</text>
      <circle cx="20" cy="20" r="16" fill="url(#ns2)"/>
      <defs>
        <linearGradient id="ns1" x1="4" y1="4" x2="36" y2="36" gradientUnits="userSpaceOnUse"><stop stopColor="#06B6D4"/><stop offset="1" stopColor="#0E7490"/></linearGradient>
        <linearGradient id="ns2" x1="4" y1="4" x2="4" y2="22" gradientUnits="userSpaceOnUse"><stop stopColor="white" stopOpacity="0.2"/><stop offset="1" stopColor="transparent"/></linearGradient>
      </defs>
    </svg>
  );
}
function VocabSmall({ size = 24 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none">
      <rect x="4" y="6" width="32" height="28" rx="4" fill="url(#vs1)"/>
      <text x="20" y="18" textAnchor="middle" fill="white" fontSize="8" fontFamily="Fredoka One, serif">ABC</text>
      <line x1="8" y1="22" x2="32" y2="22" stroke="white" strokeWidth="0.8" opacity="0.4"/>
      <text x="20" y="30" textAnchor="middle" fill="#FDE68A" fontSize="7" fontFamily="Fredoka One, serif">DEF</text>
      <defs><linearGradient id="vs1" x1="4" y1="6" x2="36" y2="34" gradientUnits="userSpaceOnUse"><stop stopColor="#A855F7"/><stop offset="1" stopColor="#6D28D9"/></linearGradient></defs>
    </svg>
  );
}
function ShapesSmall({ size = 24 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none">
      <circle cx="28" cy="26" r="10" fill="url(#shps1)"/>
      <rect x="4" y="16" width="16" height="16" rx="2" fill="url(#shps2)"/>
      <path d="M20 4 L32 18 L8 18 Z" fill="url(#shps3)"/>
      <defs>
        <linearGradient id="shps1" x1="18" y1="16" x2="38" y2="36" gradientUnits="userSpaceOnUse"><stop stopColor="#F97316"/><stop offset="1" stopColor="#EA580C"/></linearGradient>
        <linearGradient id="shps2" x1="4" y1="16" x2="20" y2="32" gradientUnits="userSpaceOnUse"><stop stopColor="#3B82F6"/><stop offset="1" stopColor="#1D4ED8"/></linearGradient>
        <linearGradient id="shps3" x1="8" y1="4" x2="32" y2="18" gradientUnits="userSpaceOnUse"><stop stopColor="#4ADE80"/><stop offset="1" stopColor="#16A34A"/></linearGradient>
      </defs>
    </svg>
  );
}
function GeographySmall({ size = 24 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none">
      <circle cx="20" cy="20" r="16" fill="url(#geo1)"/>
      <ellipse cx="20" cy="20" rx="8" ry="16" stroke="url(#geo2)" strokeWidth="1" fill="none"/>
      <line x1="4" y1="20" x2="36" y2="20" stroke="white" strokeWidth="0.7" opacity="0.4"/>
      <line x1="5" y1="14" x2="35" y2="14" stroke="white" strokeWidth="0.5" opacity="0.25"/>
      <line x1="5" y1="26" x2="35" y2="26" stroke="white" strokeWidth="0.5" opacity="0.25"/>
      <defs>
        <linearGradient id="geo1" x1="4" y1="4" x2="36" y2="36" gradientUnits="userSpaceOnUse"><stop stopColor="#0EA5E9"/><stop offset="0.6" stopColor="#2563EB"/><stop offset="1" stopColor="#1E40AF"/></linearGradient>
        <linearGradient id="geo2" x1="0" y1="0" x2="1" y2="1" gradientUnits="objectBoundingBox"><stop stopColor="white" stopOpacity="0.5"/><stop offset="1" stopColor="white" stopOpacity="0.1"/></linearGradient>
      </defs>
    </svg>
  );
}
function ScienceSmall({ size = 24 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none">
      <circle cx="20" cy="20" r="10" fill="url(#sci1)"/>
      <ellipse cx="20" cy="20" rx="18" ry="6" stroke="url(#sci2)" strokeWidth="1.5" fill="none"/>
      <ellipse cx="20" cy="20" rx="18" ry="6" stroke="url(#sci2)" strokeWidth="1.5" fill="none" transform="rotate(60 20 20)"/>
      <ellipse cx="20" cy="20" rx="18" ry="6" stroke="url(#sci2)" strokeWidth="1.5" fill="none" transform="rotate(-60 20 20)"/>
      <circle cx="20" cy="20" r="3" fill="white"/>
      <defs>
        <radialGradient id="sci1" cx="20" cy="20" r="10" gradientUnits="userSpaceOnUse"><stop stopColor="#FDE68A"/><stop offset="1" stopColor="#F59E0B"/></radialGradient>
        <linearGradient id="sci2" x1="0" y1="0" x2="1" y2="1" gradientUnits="objectBoundingBox"><stop stopColor="#60A5FA"/><stop offset="1" stopColor="#7C3AED"/></linearGradient>
      </defs>
    </svg>
  );
}
function FoodSmall({ size = 24 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none">
      <path d="M20 6 C12 6 6 13 8 22 C10 30 16 35 20 35 C24 35 30 30 32 22 C34 13 28 6 20 6Z" fill="url(#food1)"/>
      <path d="M20 4 L20 10" stroke="url(#fs)" strokeWidth="2" strokeLinecap="round"/>
      <path d="M17 5 L19 9" stroke="url(#fl)" strokeWidth="1.5" strokeLinecap="round"/>
      <path d="M23 5 L21 9" stroke="url(#fl)" strokeWidth="1.5" strokeLinecap="round"/>
      <circle cx="16" cy="24" r="2" fill="white" opacity="0.6"/>
      <circle cx="24" cy="20" r="1.5" fill="white" opacity="0.5"/>
      <defs>
        <radialGradient id="food1" cx="20" cy="22" r="15" gradientUnits="userSpaceOnUse"><stop stopColor="#4ADE80"/><stop offset="0.6" stopColor="#16A34A"/><stop offset="1" stopColor="#15803D"/></radialGradient>
        <linearGradient id="fs" x1="20" y1="4" x2="20" y2="10" gradientUnits="userSpaceOnUse"><stop stopColor="#4ADE80"/><stop offset="1" stopColor="#16A34A"/></linearGradient>
        <linearGradient id="fl" x1="0" y1="0" x2="0" y2="1" gradientUnits="objectBoundingBox"><stop stopColor="#86EFAC"/><stop offset="1" stopColor="#16A34A"/></linearGradient>
      </defs>
    </svg>
  );
}
function TimeSmall({ size = 24 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none">
      <circle cx="20" cy="21" r="15" fill="url(#time1)"/>
      <circle cx="20" cy="21" r="13" fill="url(#time2)"/>
      <line x1="20" y1="21" x2="20" y2="12" stroke="#1E40AF" strokeWidth="2" strokeLinecap="round"/>
      <line x1="20" y1="21" x2="27" y2="25" stroke="#1E40AF" strokeWidth="1.5" strokeLinecap="round"/>
      <circle cx="20" cy="21" r="2" fill="#1E40AF"/>
      <line x1="20" y1="8" x2="20" y2="10" stroke="white" strokeWidth="1.5" opacity="0.6"/>
      <line x1="20" y1="32" x2="20" y2="34" stroke="white" strokeWidth="1.5" opacity="0.6"/>
      <line x1="8" y1="21" x2="10" y2="21" stroke="white" strokeWidth="1.5" opacity="0.6"/>
      <line x1="30" y1="21" x2="32" y2="21" stroke="white" strokeWidth="1.5" opacity="0.6"/>
      <rect x="15" y="4" width="10" height="4" rx="2" fill="url(#time1)"/>
      <defs>
        <linearGradient id="time1" x1="5" y1="6" x2="35" y2="36" gradientUnits="userSpaceOnUse"><stop stopColor="#F59E0B"/><stop offset="1" stopColor="#B45309"/></linearGradient>
        <radialGradient id="time2" cx="20" cy="18" r="13" gradientUnits="userSpaceOnUse"><stop stopColor="#FEF9EE"/><stop offset="1" stopColor="#FEF3C7"/></radialGradient>
      </defs>
    </svg>
  );
}
function MusicSmall({ size = 24 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none">
      <path d="M24 6 L34 4 L34 14 L24 16 Z" fill="url(#mus1)"/>
      <line x1="24" y1="16" x2="24" y2="28" stroke="url(#mus1)" strokeWidth="2" strokeLinecap="round"/>
      <line x1="34" y1="14" x2="34" y2="26" stroke="url(#mus1)" strokeWidth="2" strokeLinecap="round"/>
      <circle cx="22" cy="28" r="4" fill="url(#mus2)"/>
      <circle cx="32" cy="26" r="4" fill="url(#mus2)"/>
      <defs>
        <linearGradient id="mus1" x1="24" y1="4" x2="34" y2="28" gradientUnits="userSpaceOnUse"><stop stopColor="#A855F7"/><stop offset="1" stopColor="#7C3AED"/></linearGradient>
        <radialGradient id="mus2"><stop stopColor="#C084FC"/><stop offset="1" stopColor="#6D28D9"/></radialGradient>
      </defs>
    </svg>
  );
}
function SportsSmall({ size = 24 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none">
      <circle cx="20" cy="20" r="15" fill="url(#spo1)"/>
      <path d="M14 8 Q20 14 26 8" stroke="white" strokeWidth="1.5" fill="none" opacity="0.7"/>
      <path d="M5 17 Q12 20 9 27" stroke="white" strokeWidth="1.5" fill="none" opacity="0.7"/>
      <path d="M35 17 Q28 20 31 27" stroke="white" strokeWidth="1.5" fill="none" opacity="0.7"/>
      <path d="M14 32 Q20 26 26 32" stroke="white" strokeWidth="1.5" fill="none" opacity="0.7"/>
      <defs><radialGradient id="spo1" cx="20" cy="18" r="15" gradientUnits="userSpaceOnUse"><stop stopColor="#F9FAFB"/><stop offset="0.4" stopColor="#E5E7EB"/><stop offset="1" stopColor="#9CA3AF"/></radialGradient></defs>
    </svg>
  );
}
function EmotionsSmall({ size = 24 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none">
      <circle cx="20" cy="20" r="15" fill="url(#emo1)"/>
      <circle cx="15" cy="17" r="2" fill="#1C1917"/>
      <circle cx="25" cy="17" r="2" fill="#1C1917"/>
      <circle cx="15.5" cy="16.5" r="0.8" fill="white"/>
      <circle cx="25.5" cy="16.5" r="0.8" fill="white"/>
      <path d="M13 24 Q20 30 27 24" stroke="#1C1917" strokeWidth="2" strokeLinecap="round" fill="none"/>
      <defs><radialGradient id="emo1" cx="20" cy="18" r="15" gradientUnits="userSpaceOnUse"><stop stopColor="#FDE68A"/><stop offset="1" stopColor="#F59E0B"/></radialGradient></defs>
    </svg>
  );
}

// Avatar illustrations
export function FoxAvatar({ size = 48 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 80 80" fill="none">
      <circle cx="40" cy="45" r="28" fill="url(#foxB)"/>
      <path d="M22 25 L16 8 L32 20 Z" fill="#F97316"/>
      <path d="M58 25 L64 8 L48 20 Z" fill="#F97316"/>
      <path d="M22 24 L18 12 L30 21 Z" fill="#FEF3C7"/>
      <path d="M58 24 L62 12 L50 21 Z" fill="#FEF3C7"/>
      <circle cx="40" cy="45" r="26" fill="url(#foxF)"/>
      <ellipse cx="33" cy="40" rx="4" ry="4.5" fill="white"/>
      <ellipse cx="47" cy="40" rx="4" ry="4.5" fill="white"/>
      <circle cx="34" cy="40" r="2.5" fill="#1C1917"/>
      <circle cx="48" cy="40" r="2.5" fill="#1C1917"/>
      <circle cx="35" cy="39" r="1" fill="white"/>
      <circle cx="49" cy="39" r="1" fill="white"/>
      <ellipse cx="40" cy="50" rx="8" ry="5" fill="#FEF3C7"/>
      <ellipse cx="40" cy="47" rx="3" ry="2" fill="#1C1917"/>
      <path d="M37 50 Q40 53 43 50" stroke="#7C3AED" strokeWidth="1.5" fill="none" strokeLinecap="round"/>
      <defs>
        <radialGradient id="foxB" cx="40" cy="40" r="28" gradientUnits="userSpaceOnUse"><stop stopColor="#FB923C"/><stop offset="1" stopColor="#C2410C"/></radialGradient>
        <radialGradient id="foxF" cx="40" cy="38" r="26" gradientUnits="userSpaceOnUse"><stop stopColor="#FED7AA"/><stop offset="0.7" stopColor="#FB923C"/><stop offset="1" stopColor="#EA580C"/></radialGradient>
      </defs>
    </svg>
  );
}
export function LionAvatar({ size = 48 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 80 80" fill="none">
      <circle cx="40" cy="42" r="28" fill="url(#lionM)"/>
      <circle cx="40" cy="42" r="20" fill="url(#lionF)"/>
      <ellipse cx="33" cy="38" rx="4" ry="4.5" fill="white"/>
      <ellipse cx="47" cy="38" rx="4" ry="4.5" fill="white"/>
      <circle cx="34" cy="38" r="2.5" fill="#1E3A8A"/>
      <circle cx="48" cy="38" r="2.5" fill="#1E3A8A"/>
      <circle cx="35" cy="37" r="1" fill="white"/>
      <circle cx="49" cy="37" r="1" fill="white"/>
      <ellipse cx="40" cy="46" rx="5" ry="3.5" fill="url(#lionN)"/>
      <path d="M36 49 Q40 53 44 49" stroke="#92400E" strokeWidth="1.5" strokeLinecap="round" fill="none"/>
      <defs>
        <radialGradient id="lionM" cx="40" cy="42" r="28" gradientUnits="userSpaceOnUse"><stop stopColor="#D97706"/><stop offset="1" stopColor="#78350F"/></radialGradient>
        <radialGradient id="lionF" cx="40" cy="38" r="20" gradientUnits="userSpaceOnUse"><stop stopColor="#FDE68A"/><stop offset="1" stopColor="#F59E0B"/></radialGradient>
        <radialGradient id="lionN"><stop stopColor="#F9A8D4"/><stop offset="1" stopColor="#EC4899"/></radialGradient>
      </defs>
    </svg>
  );
}
export function RocketAvatar({ size = 48 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 80 80" fill="none">
      <path d="M32 62 Q40 74 48 62 Q44 58 40 64 Q36 58 32 62Z" fill="url(#rflame)"/>
      <path d="M40 10 Q55 20 58 42 L40 50 L22 42 Q25 20 40 10Z" fill="url(#rbody)"/>
      <path d="M40 10 Q55 20 58 42 L40 50 L22 42 Q25 20 40 10Z" fill="url(#rshine)"/>
      <path d="M22 42 L12 56 L26 50 Z" fill="url(#rwing)"/>
      <path d="M58 42 L68 56 L54 50 Z" fill="url(#rwing)"/>
      <circle cx="40" cy="32" r="9" fill="url(#rwindow)"/>
      <circle cx="40" cy="32" r="7" fill="url(#rwi)"/>
      <defs>
        <linearGradient id="rbody" x1="22" y1="10" x2="58" y2="50" gradientUnits="userSpaceOnUse"><stop stopColor="#C084FC"/><stop offset="1" stopColor="#7C3AED"/></linearGradient>
        <linearGradient id="rshine" x1="22" y1="10" x2="22" y2="35" gradientUnits="userSpaceOnUse"><stop stopColor="white" stopOpacity="0.3"/><stop offset="1" stopColor="transparent"/></linearGradient>
        <linearGradient id="rwing" x1="0" y1="0" x2="1" y2="1" gradientUnits="objectBoundingBox"><stop stopColor="#6D28D9"/><stop offset="1" stopColor="#4C1D95"/></linearGradient>
        <linearGradient id="rwindow" x1="32" y1="24" x2="48" y2="40" gradientUnits="userSpaceOnUse"><stop stopColor="#BAE6FD"/><stop offset="1" stopColor="#0284C7"/></linearGradient>
        <radialGradient id="rwi" cx="38" cy="30" r="7" gradientUnits="userSpaceOnUse"><stop stopColor="#E0F2FE"/><stop offset="1" stopColor="#0369A1"/></radialGradient>
        <linearGradient id="rflame" x1="32" y1="62" x2="48" y2="74" gradientUnits="userSpaceOnUse"><stop stopColor="#FCD34D"/><stop offset="0.5" stopColor="#F97316"/><stop offset="1" stopColor="#DC2626"/></linearGradient>
      </defs>
    </svg>
  );
}
export function RobotAvatar({ size = 48 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 80 80" fill="none">
      <rect x="16" y="20" width="48" height="44" rx="8" fill="url(#robB)"/>
      <rect x="20" y="24" width="40" height="36" rx="6" fill="url(#robF)"/>
      <rect x="26" y="28" width="28" height="16" rx="4" fill="url(#robScreen)"/>
      <circle cx="32" cy="36" r="4" fill="url(#robEye)"/>
      <circle cx="48" cy="36" r="4" fill="url(#robEye)"/>
      <circle cx="32" cy="36" r="2" fill="white"/>
      <circle cx="48" cy="36" r="2" fill="white"/>
      <rect x="28" y="49" width="24" height="6" rx="3" fill="url(#robMouth)"/>
      <rect x="10" y="30" width="8" height="14" rx="4" fill="url(#robArm)"/>
      <rect x="62" y="30" width="8" height="14" rx="4" fill="url(#robArm)"/>
      <rect x="34" y="10" width="12" height="12" rx="6" fill="url(#robH)"/>
      <circle cx="40" cy="14" r="3" fill="#60A5FA" opacity="0.8"/>
      <defs>
        <linearGradient id="robB" x1="16" y1="20" x2="64" y2="64" gradientUnits="userSpaceOnUse"><stop stopColor="#64748B"/><stop offset="1" stopColor="#334155"/></linearGradient>
        <linearGradient id="robF" x1="20" y1="24" x2="60" y2="60" gradientUnits="userSpaceOnUse"><stop stopColor="#94A3B8"/><stop offset="1" stopColor="#475569"/></linearGradient>
        <linearGradient id="robScreen" x1="26" y1="28" x2="54" y2="44" gradientUnits="userSpaceOnUse"><stop stopColor="#0F172A"/><stop offset="1" stopColor="#1E293B"/></linearGradient>
        <radialGradient id="robEye"><stop stopColor="#38BDF8"/><stop offset="1" stopColor="#0284C7"/></radialGradient>
        <linearGradient id="robMouth" x1="28" y1="49" x2="52" y2="55" gradientUnits="userSpaceOnUse"><stop stopColor="#34D399"/><stop offset="1" stopColor="#059669"/></linearGradient>
        <linearGradient id="robArm" x1="0" y1="0" x2="1" y2="1" gradientUnits="objectBoundingBox"><stop stopColor="#64748B"/><stop offset="1" stopColor="#334155"/></linearGradient>
        <linearGradient id="robH" x1="34" y1="10" x2="46" y2="22" gradientUnits="userSpaceOnUse"><stop stopColor="#94A3B8"/><stop offset="1" stopColor="#475569"/></linearGradient>
      </defs>
    </svg>
  );
}
export function DragonAvatar({ size = 48 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 80 80" fill="none">
      <path d="M20 15 L10 5 L28 18 Z" fill="url(#dragW)"/>
      <path d="M60 15 L70 5 L52 18 Z" fill="url(#dragW)"/>
      <circle cx="40" cy="45" r="26" fill="url(#dragB)"/>
      <circle cx="40" cy="42" r="20" fill="url(#dragF)"/>
      <ellipse cx="33" cy="38" rx="4.5" ry="5" fill="#FDE68A"/>
      <ellipse cx="47" cy="38" rx="4.5" ry="5" fill="#FDE68A"/>
      <circle cx="34" cy="38" r="3" fill="#DC2626"/>
      <circle cx="48" cy="38" r="3" fill="#DC2626"/>
      <circle cx="35" cy="37" r="1.2" fill="white"/>
      <circle cx="49" cy="37" r="1.2" fill="white"/>
      <path d="M32 50 Q40 56 48 50" stroke="#7F1D1D" strokeWidth="2" strokeLinecap="round" fill="none"/>
      <defs>
        <linearGradient id="dragW" x1="0" y1="0" x2="1" y2="1" gradientUnits="objectBoundingBox"><stop stopColor="#4ADE80"/><stop offset="1" stopColor="#16A34A"/></linearGradient>
        <radialGradient id="dragB" cx="40" cy="42" r="26" gradientUnits="userSpaceOnUse"><stop stopColor="#4ADE80"/><stop offset="1" stopColor="#15803D"/></radialGradient>
        <radialGradient id="dragF" cx="40" cy="38" r="20" gradientUnits="userSpaceOnUse"><stop stopColor="#86EFAC"/><stop offset="1" stopColor="#4ADE80"/></radialGradient>
      </defs>
    </svg>
  );
}
export function UnicornAvatar({ size = 48 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 80 80" fill="none">
      <path d="M40 8 L44 22 L40 20 L36 22 Z" fill="url(#unicH)"/>
      <circle cx="40" cy="45" r="26" fill="url(#unicB)"/>
      <circle cx="40" cy="42" r="20" fill="url(#unicF)"/>
      <path d="M20 28 Q14 16 22 12 Q28 20 26 28 Z" fill="url(#unicMane)"/>
      <ellipse cx="33" cy="38" rx="4" ry="4.5" fill="white"/>
      <ellipse cx="47" cy="38" rx="4" ry="4.5" fill="white"/>
      <circle cx="34" cy="38" r="2.5" fill="#7C3AED"/>
      <circle cx="48" cy="38" r="2.5" fill="#7C3AED"/>
      <circle cx="35" cy="37" r="1" fill="white"/>
      <circle cx="49" cy="37" r="1" fill="white"/>
      <path d="M34 50 Q40 54 46 50" stroke="#EC4899" strokeWidth="1.5" strokeLinecap="round" fill="none"/>
      <defs>
        <linearGradient id="unicH" x1="36" y1="8" x2="44" y2="22" gradientUnits="userSpaceOnUse"><stop stopColor="#FCD34D"/><stop offset="1" stopColor="#F59E0B"/></linearGradient>
        <radialGradient id="unicB" cx="40" cy="42" r="26" gradientUnits="userSpaceOnUse"><stop stopColor="#F9A8D4"/><stop offset="1" stopColor="#EC4899"/></radialGradient>
        <radialGradient id="unicF" cx="40" cy="38" r="20" gradientUnits="userSpaceOnUse"><stop stopColor="#FDF2F8"/><stop offset="1" stopColor="#FBCFE8"/></radialGradient>
        <linearGradient id="unicMane" x1="14" y1="12" x2="28" y2="28" gradientUnits="userSpaceOnUse"><stop stopColor="#C084FC"/><stop offset="1" stopColor="#7C3AED"/></linearGradient>
      </defs>
    </svg>
  );
}

export function getAvatarSVG(avatarKey: string, size = 48): React.ReactElement {
  const map: Record<string, React.ReactElement> = {
    fox:     <FoxAvatar size={size} />,
    lion:    <LionAvatar size={size} />,
    rocket:  <RocketAvatar size={size} />,
    robot:   <RobotAvatar size={size} />,
    dragon:  <DragonAvatar size={size} />,
    unicorn: <UnicornAvatar size={size} />,
  };
  return map[avatarKey] || <FoxAvatar size={size} />;
}

// Icon getter function (returns a small icon component)
export function getGameIcon(iconKey: string): React.FC<{ size?: number }> {
  const map: Record<string, React.FC<{ size?: number }>> = {
    math:      MathSmall,
    letters:   LettersSmall,
    colors:    ColorsSmall,
    animals:   AnimalsSmall,
    memory:    MemorySmall,
    numbers:   NumbersSmall,
    vocab:     VocabSmall,
    shapes:    ShapesSmall,
    geography: GeographySmall,
    science:   ScienceSmall,
    food:      FoodSmall,
    time:      TimeSmall,
    music:     MusicSmall,
    sports:    SportsSmall,
    emotions:  EmotionsSmall,
  };
  return map[iconKey] || MathSmall;
}

// Large card icon (for game cards in HomeScreen)
export function GameCardIcon({ iconKey, size = 64 }: { iconKey: string; size?: number }) {
  const Icon = getGameIcon(iconKey);
  return <Icon size={size} />;
}
