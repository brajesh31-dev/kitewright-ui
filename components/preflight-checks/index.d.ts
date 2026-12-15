export type KitewrightCheckId = 'sail' | 'bridle' | 'clearance' | 'retrieval';
export const checkIds: readonly KitewrightCheckId[];
export function normalizeChecks(value: unknown): KitewrightCheckId[];
export class KitewrightPreflightChecks extends HTMLElement {
  get value(): KitewrightCheckId[];
  set value(input: readonly KitewrightCheckId[] | string);
  addEventListener(type: 'kitewright-change', listener: (event: CustomEvent<{value: KitewrightCheckId[]}>) => void, options?: boolean | AddEventListenerOptions): void;
  addEventListener(type: string, listener: EventListenerOrEventListenerObject | null, options?: boolean | AddEventListenerOptions): void;
}
declare global { interface HTMLElementTagNameMap { 'kw-preflight-checks': KitewrightPreflightChecks; } }
