import { useEffect, useState } from 'react';
import { telemetry } from '@/lib/telemetry';

export function useScreenshotMode() {
  const [isScreenshotMode, setIsScreenshotMode] = useState(false);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'F10') {
        event.preventDefault();
        setIsScreenshotMode(prev => {
          const newMode = !prev;
          telemetry.screenshotMode(newMode);
          return newMode;
        });
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, []);

  return { isScreenshotMode };
}
