import { motion } from 'framer-motion';
import { telemetry } from '@/lib/telemetry';
import { useState } from 'react';

interface MenuCard {
  id: string;
  title: string;
  subtitle: string;
  icon: string;
  iconPath?: string;
  animationType?: string;
  action: () => void;
  disabled?: boolean;
  variant: 'primary' | 'secondary' | 'ghost';
}

interface MenuCarouselProps {
  cards: MenuCard[];
  className?: string;
}

export const MenuCarousel: React.FC<MenuCarouselProps> = ({ cards, className = '' }) => {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const getVariantStyles = (variant: string, disabled: boolean) => {
    if (disabled) {
      return {
        bg: 'rgba(26, 24, 29, 0.6)',
        border: '#BB889F',
        text: '#BB889F',
        hover: 'rgba(26, 24, 29, 0.6)',
      };
    }

    switch (variant) {
      case 'primary':
        return {
          bg: 'rgba(255, 141, 189, 0.1)',
          border: '#FF8DBD',
          text: '#FF8DBD',
          hover: 'rgba(255, 141, 189, 0.2)',
        };
      case 'secondary':
        return {
          bg: 'rgba(221, 139, 174, 0.1)',
          border: '#DD8BAE',
          text: '#DD8BAE',
          hover: 'rgba(221, 139, 174, 0.2)',
        };
      default:
        return {
          bg: 'rgba(232, 197, 213, 0.05)',
          border: '#E8C5D5',
          text: '#E8C5D5',
          hover: 'rgba(232, 197, 213, 0.1)',
        };
    }
  };

  return (
    <div className={`flex flex-col items-center gap-3 ${className}`}>
      {cards.map((card, index) => {
        const styles = getVariantStyles(card.variant, card.disabled || false);
        const isHovered = hoveredIndex === index;

        return (
          <motion.button
            key={card.id}
            className="relative group"
            style={{
              width: '420px',
              padding: '16px 24px',
              backgroundColor: isHovered ? styles.hover : styles.bg,
              border: `2px solid ${styles.border}`,
              borderRadius: '4px',
              cursor: card.disabled ? 'not-allowed' : 'pointer',
              transition: 'all 0.2s ease',
              opacity: card.disabled ? 0.5 : 1,
            }}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1, duration: 0.4 }}
            onMouseEnter={() => !card.disabled && setHoveredIndex(index)}
            onMouseLeave={() => setHoveredIndex(null)}
            onClick={() => {
              if (!card.disabled) {
                telemetry.menuClick(card.id);
                card.action();
              }
            }}
            whileHover={!card.disabled ? { scale: 1.02 } : {}}
            whileTap={!card.disabled ? { scale: 0.98 } : {}}
          >
            <div className="flex items-center gap-4">
              {card.iconPath && (
                <div className="w-10 h-10 flex-shrink-0">
                  <img
                    src={card.iconPath}
                    alt={card.title}
                    className="w-full h-full object-contain pixelate"
                    style={{ imageRendering: 'pixelated' }}
                  />
                </div>
              )}
              <div className="flex-1 text-left">
                <h3
                  className="text-lg font-bold tracking-wider mb-1"
                  style={{
                    color: styles.text,
                    fontFamily: 'monospace',
                    textTransform: 'uppercase',
                    letterSpacing: '0.1em'
                  }}
                >
                  {card.title}
                </h3>
                <p
                  className="text-sm opacity-70"
                  style={{
                    color: styles.text,
                    fontFamily: 'monospace'
                  }}
                >
                  {card.subtitle}
                </p>
              </div>
              {isHovered && !card.disabled && (
                <motion.div
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  style={{ color: styles.text }}
                >
                  ▶
                </motion.div>
              )}
            </div>
          </motion.button>
        );
      })}
    </div>
  );
};
