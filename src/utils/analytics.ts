import { AnalyticsEvent, AnalyticsEventType } from '../types';

type EventListener = (event: AnalyticsEvent) => void;

class AnalyticsTracker {
  private events: AnalyticsEvent[] = [];
  private listeners: Set<EventListener> = new Set();

  constructor() {
    // Load from sessionStorage if exists
    if (typeof window !== 'undefined') {
      try {
        const stored = window.sessionStorage.getItem('ceo_loo_analytics_events');
        if (stored) {
          this.events = JSON.parse(stored);
        }
      } catch {
        // ignore
      }
    }
  }

  public track(event: AnalyticsEventType, metadata?: Record<string, any>): void {
    const record: AnalyticsEvent = {
      event,
      timestamp: new Date().toISOString(),
      metadata,
    };

    this.events.push(record);

    // Persist to session
    if (typeof window !== 'undefined') {
      try {
        window.sessionStorage.setItem('ceo_loo_analytics_events', JSON.stringify(this.events));
      } catch {
        // ignore
      }
    }

    // Modern styled console logging
    console.info(
      `%c[CEO LOO Analytics]%c ${event}`,
      'background: #10B981; color: #000; font-weight: bold; padding: 2px 6px; border-radius: 4px;',
      'color: #34D399; font-weight: bold;',
      metadata || {}
    );

    // Notify listeners (for any UI indicators or developer inspector)
    this.listeners.forEach((listener) => listener(record));
  }

  public getEvents(): AnalyticsEvent[] {
    return [...this.events];
  }

  public subscribe(listener: EventListener): () => void {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }
}

export const analytics = new AnalyticsTracker();
