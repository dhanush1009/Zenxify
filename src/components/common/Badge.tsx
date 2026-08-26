import React from 'react';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'violet' | 'purple' | 'subtle' | 'emerald' | 'amber';
  size?: 'sm' | 'md';
  icon?: React.ReactNode;
  className?: string;
  dot?: boolean;
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = 'violet',
  size = 'md',
  icon,
  className = '',
  dot = false,
}) => {
  const variantStyles = {
    violet: 'bg-violet-50 text-violet-700 border-violet-200/70',
    purple: 'bg-purple-50 text-purple-700 border-purple-200/70',
    subtle: 'bg-zinc-100 text-zinc-700 border-zinc-200',
    emerald: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    amber: 'bg-amber-50 text-amber-700 border-amber-200',
  };

  const sizeStyles = {
    sm: 'text-[11px] px-2 py-0.5 font-medium gap-1',
    md: 'text-xs px-2.5 py-1 font-semibold gap-1.5',
  };

  return (
    <span
      className={`inline-flex items-center rounded-full border shadow-sm ${variantStyles[variant]} ${sizeStyles[size]} ${className}`}
    >
      {dot && (
        <span className="w-1.5 h-1.5 rounded-full bg-current animate-pulse" />
      )}
      {icon && <span className="flex-shrink-0">{icon}</span>}
      <span>{children}</span>
    </span>
  );
};
