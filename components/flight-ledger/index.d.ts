export function parseDate(value: unknown): string;
export class KwFlightLedger extends HTMLElement {
  value: string;
  min: string;
  max: string;
  disabled: boolean;
  required: boolean;
  readonly validity: ValidityState;
  readonly validationMessage: string;
  checkValidity(): boolean;
  reportValidity(): boolean;
}
declare global {
  interface HTMLElementTagNameMap { 'kw-flight-ledger': KwFlightLedger }
}
