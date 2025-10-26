import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { HotdogWillow } from '@/assets/svg/HotdogWillow';
import { GameButton } from '@/components/ui/GameButton';
import { BackgroundGalaxy } from '@/components/BackgroundGalaxy';
import { GlitchText } from '@/components/GlitchText';
import { MenuCarousel } from '@/components/MenuCarousel';
import { useBuild } from '@/state/useBuild';
import { useSettings } from '@/state/useSettings';
import { useScreenshotMode } from '@/hooks/useScreenshotMode';
import { getDailyBuildNumber } from '@/lib/versionUtils';
import { telemetry } from '@/lib/telemetry';

export function TitleScreen() {
  const nav = useNavigate();
  const { channel, getChannelColor, getChannelDot } = useBuild();
  const { reduceMotion, contrast } = useSettings();
  const { isScreenshotMode } = useScreenshotMode();
  const [idleTime, setIdleTime] = useState(0);
  const [showAttractEvent, setShowAttractEvent] = useState(false);
  const buildNumber = getDailyBuildNumber();

  // Idle attract event after 25 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setIdleTime(prev => {
        const newTime = prev + 1;
        if (newTime === 25 && !showAttractEvent) {
          setShowAttractEvent(true);
          telemetry.idleDetected();
          // Hide after 2 seconds
          setTimeout(() => setShowAttractEvent(false), 2000);
        }
        return newTime;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [showAttractEvent]);

  // Reset idle time on user interaction
  useEffect(() => {
    const resetIdle = () => {
      setIdleTime(0);
      setShowAttractEvent(false);
    };

    document.addEventListener('mousemove', resetIdle);
    document.addEventListener('keydown', resetIdle);
    document.addEventListener('click', resetIdle);

    return () => {
      document.removeEventListener('mousemove', resetIdle);
      document.removeEventListener('keydown', resetIdle);
      document.removeEventListener('click', resetIdle);
    };
  }, []);

  // Track screen view
  useEffect(() => {
    telemetry.screenView('title');
  }, []);

  return (
    <div className={`relative min-h-screen text-fairyTale overflow-hidden bg-eerieBlack ${contrast === 'high' ? 'high-contrast' : ''}`}>
      {/* Animated Galaxy Background */}
      <BackgroundGalaxy />
      
      {/* Scanlines overlay */}
      <div className="absolute inset-0 scanlines" />
      
      {/* Game Background Image */}
      <div
        className="absolute inset-0 bg-center bg-cover opacity-20"
        style={{
          backgroundImage: showAttractEvent
            ? "url(/img/hero_1080.png)"
            : "url(/img/hero_1080.png)",
          imageRendering: "pixelated"
        }}
      />

      {/* Game Title */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen">
        <motion.div
          className="text-center mb-16"
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={reduceMotion ? { duration: 0 } : { duration: 1 }}
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={reduceMotion ? { duration: 0 } : { duration: 1.2, delay: 0.3 }}
          >
            <GlitchText 
              className="text-8xl md:text-9xl font-black tracking-widest drop-shadow-2xl pixelate"
              delay={2000}
            >
              MYSTERIOUS TRAVIS
            </GlitchText>
          </motion.div>
          
          <motion.div
            className="mt-4 text-2xl text-amaranthPink font-mono"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={reduceMotion ? { duration: 0 } : { duration: 0.8, delay: 0.8 }}
          >
            GLIZZY DANGER AWAITS
          </motion.div>
        </motion.div>

        <motion.div
          className="flex flex-col items-center"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={reduceMotion ? { duration: 0 } : { duration: 0.8, delay: 1 }}
        >
          <MenuCarousel
              cards={[
                {
                  id: 'play',
                  title: 'START GAME',
                  subtitle: 'Begin your mysterious journey',
                  icon: '🎮',
                  iconPath: '/assets/icons/icon_play.png',
                  animationType: 'radial-pulse',
                  variant: 'primary',
                  action: () => nav('/play')
                },
                {
                  id: 'continue',
                  title: 'CONTINUE',
                  subtitle: 'Resume your adventure',
                  icon: '📁',
                  iconPath: '/assets/icons/icon_back.png',
                  animationType: 'orbital-pulse',
                  variant: 'secondary',
                  disabled: true,
                  action: () => {}
                },
                {
                  id: 'settings',
                  title: 'SETTINGS',
                  subtitle: 'Configure your experience',
                  icon: '⚙️',
                  iconPath: '/assets/icons/icon_settings.png',
                  animationType: 'pendulum-wave',
                  variant: 'ghost',
                  action: () => nav('/settings')
                },
                {
                  id: 'news',
                  title: 'NEWS',
                  subtitle: 'Latest updates',
                  icon: '📰',
                  iconPath: '/assets/icons/icon_news.png',
                  animationType: 'pulse-wave',
                  variant: 'ghost',
                  action: () => nav('/news')
                },
                {
                  id: 'patches',
                  title: 'PATCHES',
                  subtitle: 'Version history',
                  icon: '🔧',
                  iconPath: '/assets/icons/icon_patch.png',
                  animationType: 'concentric-rings',
                  variant: 'ghost',
                  action: () => nav('/patch')
                }
              ]}
              className="mt-8"
            />
        </motion.div>

        {/* Build Info */}
        <motion.div
          className="absolute bottom-8 left-8 text-sm text-amaranthPink2 font-mono"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={reduceMotion ? { duration: 0 } : { duration: 0.8, delay: 1.5 }}
        >
          <div className="flex items-center gap-2">
            <span style={{ color: getChannelColor() }}>{getChannelDot()}</span>
            v0.1.0-early ({buildNumber}) [{channel.toUpperCase()}]
          </div>
        </motion.div>

        {/* News Ticker */}
        <motion.div
          className="absolute bottom-8 right-8 w-96 overflow-hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={reduceMotion ? { duration: 0 } : { duration: 0.8, delay: 1.5 }}
        >
          <motion.div
            className="text-sm text-lavenderPink font-mono whitespace-nowrap"
            initial={{ x: '100%' }}
            animate={{ x: '-100%' }}
            transition={reduceMotion ? { duration: 0 } : { duration: 20, repeat: Infinity, ease: 'linear' }}
          >
            LOCAL MENACE STRIKES AGAIN • UNKNOWN STRING ART FOUND IN ALLEY • WEEPING WILLOW? OR WEEPING BUNS? • AUTHORITIES BAFFLED •
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}