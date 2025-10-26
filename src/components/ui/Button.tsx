import { motion } from 'framer-motion';
import { play } from '@/state/useAudio';
import { clsx } from 'clsx';
import { telemetry } from '@/lib/telemetry';

export function UIButton({
  children,
  onClick,
  variant = 'primary',
  className,
}: {
  children: React.ReactNode;
  onClick?: () => void;
  variant?: 'primary' | 'ghost';
  className?: string;
}) {
  return (
    <motion.button
      onHoverStart={() => play('hover')}
      onClick={() => {
        play('accept');
        telemetry.buttonClick(children?.toString() || 'unknown');
        onClick?.();
      }}
      className={clsx(
        'px-6 py-3 rounded-md font-ui text-sm tracking-wide',
        variant === 'primary' && 'bg-primary text-onBackground hover:bg-primaryVariant shadow-lg',
        variant === 'ghost' && 'bg-transparent text-secondary hover:text-onBackground border border-border hover:border-secondary',
        'transition-all duration-200',
        className
      )}
      whileTap={{ scale: 0.98 }}
      whileHover={{ y: -1 }}
    >
      {children}
    </motion.button>
  );
}