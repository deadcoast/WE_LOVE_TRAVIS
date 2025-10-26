import { api } from './apiClient';

export type TelemetryEvent = {
  ev: string;
  id?: string;
  timestamp?: number;
  data?: Record<string, any>;
};

const telemetryQueue: TelemetryEvent[] = [];
const MAX_QUEUE_SIZE = 100;

export function trackEvent(event: TelemetryEvent) {
  const enrichedEvent = {
    ...event,
    timestamp: Date.now(),
  };

  // Add to queue
  telemetryQueue.push(enrichedEvent);
  
  // Keep queue size manageable
  if (telemetryQueue.length > MAX_QUEUE_SIZE) {
    telemetryQueue.shift();
  }

  // Fire and forget - don't wait for response
  sendTelemetry(enrichedEvent).catch(() => {
    // Silently fail - telemetry should never break the app
    console.log('Telemetry failed to send:', enrichedEvent);
  });
}

async function sendTelemetry(event: TelemetryEvent) {
  try {
    await api.post('/telemetry', event);
    console.log('Telemetry sent:', event);
  } catch (error) {
    // Silently fail
  }
}

// Common telemetry events
export const telemetry = {
  menuClick: (id: string) => trackEvent({ ev: 'menu_click', id }),
  screenView: (screen: string) => trackEvent({ ev: 'screen_view', id: screen }),
  buttonClick: (button: string) => trackEvent({ ev: 'button_click', id: button }),
  settingChange: (setting: string, value: any) => trackEvent({ ev: 'setting_change', id: setting, data: { value } }),
  buildChannelChange: (channel: string) => trackEvent({ ev: 'build_channel_change', id: channel }),
  keybindChange: (action: string, key: string) => trackEvent({ ev: 'keybind_change', id: action, data: { key } }),
  playFlowStart: () => trackEvent({ ev: 'play_flow_start' }),
  playFlowError: (code: string) => trackEvent({ ev: 'play_flow_error', id: code }),
  idleDetected: () => trackEvent({ ev: 'idle_detected' }),
  screenshotMode: (enabled: boolean) => trackEvent({ ev: 'screenshot_mode', data: { enabled } }),
};
