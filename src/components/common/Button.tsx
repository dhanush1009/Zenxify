import React from 'react';
import { motion, HTMLMotionProps } from 'framer-motion';

type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'glass' | 'accent' | 'outline';
type ButtonSize = 'sm' | 'md' | 'lg';

interface ButtonProps extends Omit<HTMLMotionProps<'button'>, 'children'> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  children: React.ReactNode;
  icon?: React.ReactNode;
  iconRight?: React.ReactNode;
  className?: string;
  glow?: boolean;
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  children,
  icon,
  iconRight,
  className = '',
  glow = false,
  ...props
}) => {
  const sizeStyles: Record<ButtonSize, string> = {
    sm: 'px-3.5 py-1.5 text-xs font-medium gap-1.5 rounded-lg',
    md: 'px-5 py-2.5 text-sm font-semibold gap-2 rounded-xl',
    lg: 'px-7 py-3.5 text-base font-semibold gap-2.5 rounded-2xl',
  };

  const variantStyles: Record<ButtonVariant, string> = {
    primary:
      'bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-700 hover:to-purple-700 text-white shadow-md shadow-violet-500/20 border border-violet-500/30 active:scale-[0.98]',
    secondary:
      'bg-violet-50 hover:bg-violet-100 text-violet-900 border border-violet-200/80 active:scale-[0.98]',
    ghost:
      'bg-transparent hover:bg-violet-50/60 text-surface-muted hover:text-surface-text active:scale-[0.98]',
    glass:
      'bg-white/80 hover:bg-white text-surface-text border border-surface-border backdrop-blur-md shadow-sm hover:shadow-card active:scale-[0.98]',
    accent:
      'bg-surface-text hover:bg-zinc-800 text-white shadow-sm active:scale-[0.98]',
    outline:
      'bg-transparent border border-surface-border hover:border-violet-300 text-surface-text hover:bg-violet-50/40 active:scale-[0.98]',
  };

  return (
    <motion.button
      whileHover={{ y: -1 }}
      whileTap={{ scale: 0.98 }}
      className={`inline-flex items-center justify-center transition-all duration-200 cursor-pointer ${sizeStyles[size]} ${variantStyles[variant]} ${glow ? 'shadow-glow-sm hover:shadow-glow' : ''} ${className}`}
      {...props}
    >
      {icon && <span className="flex-shrink-0">{icon}</span>}
      <span>{children}</span>
      {iconRight && <span className="flex-shrink-0">{iconRight}</span>}
    </motion.button>
  );
};
