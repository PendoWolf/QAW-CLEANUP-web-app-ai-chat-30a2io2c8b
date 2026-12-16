// Pendo Track Events. The Pendo agent attaches the visitor and account to each event,
// so the properties only carry event context.
type TrackPropertyValue = string | number | boolean;

interface PendoAgent {
  track: (eventName: string, properties?: Record<string, TrackPropertyValue>) => void;
}

declare global {
  interface Window {
    pendo?: PendoAgent;
  }
}

/** Sends a Pendo Track Event when the Pendo agent is loaded. Tracking never breaks the app. */
export function trackEvent(eventName: string, properties?: Record<string, TrackPropertyValue>): void {
  try {
    window.pendo?.track(eventName, properties);
  } catch (e) {
    console.warn("Pendo track event failed", e);
  }
}

/** Whole days from the start date to the end date of a trip (inclusive), or 0 when the dates can't be read. */
export function tripLengthDays(startDate: string, endDate: string): number {
  const start = Date.parse(startDate);
  const end = Date.parse(endDate);
  if (Number.isNaN(start) || Number.isNaN(end)) return 0;
  return Math.max(0, Math.round((end - start) / 86_400_000) + 1);
}
