export interface SeamSpan { low: number; high: number }
export declare function normalizeSpan(low: unknown, high: unknown, edge?: 'low'|'high'|'both'): SeamSpan;
export declare class SeamWindow extends HTMLElement {
  value: SeamSpan;
  low: number;
  high: number;
  disabled: boolean;
}
declare global { interface HTMLElementTagNameMap { 'kw-seam-window': SeamWindow } }
