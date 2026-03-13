import { ReactNode } from 'react';

interface ButtonProps {
  children: ReactNode;
  onClick?: () => void;
  variant?: 'primary' | 'secondary' | 'success' | 'danger' | 'warning' | 'ghost';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  disabled?: boolean;
  className?: string;
  fullWidth?: boolean;
}

const variants = {
  primary:   'bg-violet-500 hover:bg-violet-400 active:bg-violet-600 text-white shadow-lg shadow-violet-500/40',
  secondary: 'bg-white/20 hover:bg-white/30 active:bg-white/10 text-white shadow-lg',
  success:   'bg-emerald-500 hover:bg-emerald-400 active:bg-emerald-600 text-white shadow-lg shadow-emerald-500/40',
  danger:    'bg-red-500 hover:bg-red-400 active:bg-red-600 text-white shadow-lg shadow-red-500/40',
  warning:   'bg-amber-400 hover:bg-amber-300 active:bg-amber-500 text-amber-900 shadow-lg shadow-amber-400/40',
  ghost:     'bg-transparent hover:bg-white/10 active:bg-white/5 text-white border-2 border-white/30',
};

const sizes = {
  sm:  'px-3 py-1.5 text-sm rounded-xl font-bold',
  md:  'px-5 py-2.5 text-base rounded-2xl font-bold',
  lg:  'px-7 py-3.5 text-lg rounded-2xl font-extrabold',
  xl:  'px-10 py-4 text-xl rounded-3xl font-extrabold',
};

export function Button({ children, onClick, variant = 'primary', size = 'md', disabled, className = '', fullWidth }: ButtonProps) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`
        ${variants[variant]} ${sizes[size]}
        ${fullWidth ? 'w-full' : ''}
        transition-all duration-150 transform
        hover:scale-105 active:scale-95
        disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100
        select-none cursor-pointer
        ${className}
      `}
    >
      {children}
    </button>
  );
}
