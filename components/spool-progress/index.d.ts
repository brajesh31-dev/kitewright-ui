export function progressState(value: unknown, max: unknown): { value: number; max: number; ratio: number };
export class KwSpoolProgress extends HTMLElement {
  value: number;
  max: number;
  label: string;
}
declare global {
  interface HTMLElementTagNameMap { 'kw-spool-progress': KwSpoolProgress }
}
