import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import type { ReactNode } from 'react';
import { navigateToSection } from '../utils/scrollToSection';

interface KineticPillButtonProps {
  children: ReactNode;
  onClick?: () => void;
  href?: string;
  variant?: 'primary' | 'crimson' | 'outline' | 'surface';
  className?: string;
  type?: 'button' | 'submit';
  showArrow?: boolean;
  disabled?: boolean;
}

export function KineticPillButton({
  children,
  onClick,
  href,
  variant = 'primary',
  className = '',
  type = 'button',
  showArrow = true,
  disabled = false,
}: KineticPillButtonProps) {
  const hasCustomDisplay = /\b(hidden|flex|inline-flex|block|grid)\b/.test(className);
  const baseStyles = `relative overflow-hidden ${
    hasCustomDisplay ? '' : 'inline-flex '
  }items-center justify-center gap-2.5 sm:gap-3.5 rounded-full font-semibold text-[13.5px] sm:text-[15px] cursor-pointer group whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DF2734] transition-colors duration-200`;

  const variantStyles: Record<NonNullable<KineticPillButtonProps['variant']>, string> = {
    primary:
      'bg-[#0E1017] text-white hover:bg-[#1A1E2B] dark:bg-white dark:text-[#0E1017] dark:hover:bg-zinc-200 shadow-[0_14px_30px_-12px_rgba(14,16,23,0.45)] dark:shadow-[0_14px_30px_-12px_rgba(255,255,255,0.2)]',
    crimson:
      'bg-[#DF2734] text-white hover:bg-[#C41E2A] shadow-[0_16px_34px_-12px_rgba(223,39,52,0.5)]',
    outline:
      'bg-white text-[#111216] border border-black/10 hover:border-black/25 hover:bg-zinc-50 dark:bg-[#131620] dark:text-zinc-100 dark:border-white/15 dark:hover:border-white/30 dark:hover:bg-[#1A1E2B]',
    surface:
      'bg-white text-[#111216] border border-black/[0.07] shadow-[0_18px_40px_-14px_rgba(0,0,0,0.1)] hover:shadow-[0_24px_50px_-14px_rgba(0,0,0,0.16)] dark:bg-[#131620] dark:text-zinc-100 dark:border-white/10',
  };

  const arrowBadgeStyles: Record<NonNullable<KineticPillButtonProps['variant']>, string> = {
    primary:
      'bg-white/15 text-white dark:bg-black/10 dark:text-[#0E1017] group-hover:bg-[#DF2734] group-hover:text-white dark:group-hover:bg-[#DF2734] dark:group-hover:text-white',
    crimson: 'bg-black/20 text-white group-hover:bg-black/30',
    outline:
      'bg-zinc-100 text-[#111216] dark:bg-white/10 dark:text-white group-hover:bg-[#DF2734] group-hover:text-white',
    surface:
      'bg-zinc-100 border border-black/5 text-[#111216] dark:bg-white/10 dark:border-white/10 dark:text-white group-hover:bg-[#DF2734] group-hover:text-white group-hover:border-[#DF2734]',
  };

  const innerContent = (
    <>
      {/* Diagonal light sheen sweep on hover */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-out bg-gradient-to-r from-transparent via-white/20 to-transparent"
      />
      <span className="relative z-10">{children}</span>
      {showArrow && (
        <span
          className={`relative z-10 w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center overflow-hidden transition-colors duration-200 ${arrowBadgeStyles[variant]}`}
        >
          <ArrowRight
            className="w-3.5 h-3.5 sm:w-4 sm:h-4 transition-transform duration-300 ease-out group-hover:translate-x-6"
            aria-hidden="true"
          />
          <ArrowRight
            className="w-3.5 h-3.5 sm:w-4 sm:h-4 absolute -translate-x-6 transition-transform duration-300 ease-out group-hover:translate-x-0"
            aria-hidden="true"
          />
        </span>
      )}
    </>
  );

  if (href) {
    return (
      <motion.a
        href={href}
        onClick={(e) => {
          if (href.startsWith('#')) {
            navigateToSection(e, href);
          }
          onClick?.();
        }}
        whileHover={{ y: -2, scale: 1.02 }}
        whileTap={{ scale: 0.96 }}
        transition={{ type: 'spring', stiffness: 420, damping: 24 }}
        className={`${baseStyles} ${variantStyles[variant]} ${className}`}
      >
        {innerContent}
      </motion.a>
    );
  }

  return (
    <motion.button
      type={type}
      disabled={disabled}
      onClick={onClick}
      whileHover={disabled ? undefined : { y: -2, scale: 1.02 }}
      whileTap={disabled ? undefined : { scale: 0.96 }}
      transition={{ type: 'spring', stiffness: 420, damping: 24 }}
      className={`${baseStyles} ${variantStyles[variant]} ${disabled ? 'opacity-65 cursor-not-allowed' : ''} ${className}`}
    >
      {innerContent}
    </motion.button>
  );
}
