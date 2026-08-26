import React from 'react';
import { motion, HTMLMotionProps } from 'framer-motion';

interface GlowCardProps extends Omit<HTMLMotionProps<'div'>, 'children'> {
  children: React.ReactNode;
  className?: string;
  glowOnHover?: boolean;
  borderGradient?: boolean;
}

export const GlowCard: React.FC<GlowCardProps> = ({
  children,
  className = '',
  glowOnHover = true,
  borderGradient = false,
  ...props
}) => {
  return (
    <motion.div
      whileHover={glowOnHover ? { y: -4 } : undefined}
      transition={{ duration: 0.25, ease: 'easeOut' }}
      className={`relative rounded-2xl bg-white border border-surface-border transition-all duration-300 ${
        glowOnHover
          ? 'hover:border-violet-300 hover:shadow-card-hover'
          : 'shadow-card'
      } ${borderGradient ? 'shimmer-border' : ''} ${className}`}
      {...props}
    >
      {children}
    </motion.div>
  );
};
