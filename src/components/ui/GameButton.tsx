import { motion } from 'framer-motion';
import { clsx } from 'clsx';

interface GameButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  className?: string;
}

export const GameButton: React.FC<GameButtonProps> = ({ 
  children, 
  onClick, 
  variant = 'primary', 
  size = 'md',
  disabled = false,
  className 
}) => {
  const baseClasses = "font-mono font-bold tracking-wider border-2 transition-all duration-200 pixelate";
  
  const sizeClasses = {
    sm: "px-4 py-2 text-sm",
    md: "px-8 py-4 text-lg",
    lg: "px-12 py-6 text-xl"
  };
  
  const variantClasses = {
    primary: "bg-tickleMePink text-eerieBlack border-tickleMePink hover:bg-amaranthPink hover:border-amaranthPink shadow-lg hover:shadow-xl",
    secondary: "bg-raisinBlack text-fairyTale border-amaranthPink hover:bg-amaranthPink hover:text-eerieBlack",
    ghost: "bg-transparent text-amaranthPink2 border-lavenderPink hover:bg-lavenderPink hover:text-eerieBlack"
  };
  
  const disabledClasses = "opacity-50 cursor-not-allowed hover:transform-none";
  
  return (
    <motion.button
      onClick={disabled ? undefined : onClick}
      disabled={disabled}
      className={clsx(
        baseClasses,
        sizeClasses[size],
        variantClasses[variant],
        disabled && disabledClasses,
        className
      )}
      whileHover={disabled ? {} : { scale: 1.05, y: -2 }}
      whileTap={disabled ? {} : { scale: 0.95 }}
      style={{
        textShadow: variant === 'primary' ? '0 0 10px rgba(255, 141, 189, 0.5)' : 'none',
        boxShadow: variant === 'primary' ? '0 0 20px rgba(255, 141, 189, 0.3)' : 'none'
      }}
    >
      {children}
    </motion.button>
  );
};
