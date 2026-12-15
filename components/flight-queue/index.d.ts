export type FlightId = 'dawn' | 'gull' | 'ember';
export function reorder<T>(value: readonly T[], from: number, to: number): readonly T[];
export class KwFlightQueue extends HTMLElement {
  get value(): FlightId[];
  set value(value: FlightId[] | string);
  disabled: boolean;
}
declare global {
  interface HTMLElementTagNameMap { 'kw-flight-queue': KwFlightQueue }
}
