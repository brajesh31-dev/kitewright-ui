export type KitewrightRouteId = 'ridge' | 'canal' | 'orchard';
export function routeId(value: unknown): KitewrightRouteId;
export class KitewrightRouteTabs extends HTMLElement {
  value: KitewrightRouteId;
  addEventListener(type: 'kitewright-change', listener: (event: CustomEvent<{value: KitewrightRouteId}>) => void, options?: boolean | AddEventListenerOptions): void;
  addEventListener(type: string, listener: EventListenerOrEventListenerObject | null, options?: boolean | AddEventListenerOptions): void;
}
declare global { interface HTMLElementTagNameMap { 'kw-route-tabs': KitewrightRouteTabs; } }
