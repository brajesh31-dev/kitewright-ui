export function normalizeLogLabel(value: unknown): string;
export class KitewrightFlightLog extends HTMLElement {
  open: boolean;
  value: boolean;
  label: string;
  addEventListener(type: 'kitewright-change', listener: (event: CustomEvent<{value: boolean}>) => void, options?: boolean | AddEventListenerOptions): void;
  addEventListener(type: string, listener: EventListenerOrEventListenerObject | null, options?: boolean | AddEventListenerOptions): void;
}
declare global { interface HTMLElementTagNameMap { 'kw-flight-log': KitewrightFlightLog; } }
