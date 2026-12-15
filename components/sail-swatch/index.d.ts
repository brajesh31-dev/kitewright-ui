export type SailFinish = 'persimmon' | 'indigo' | 'mulberry' | 'pine';
export declare const sails: readonly Readonly<{id:SailFinish; name:string; paper:string; light:string; shadow:string; thread:string; room:string}>[];
export declare function validSail(value: unknown): SailFinish;
export declare class SailSwatch extends HTMLElement {
  value: SailFinish;
  disabled: boolean;
}
declare global { interface HTMLElementTagNameMap { 'kw-sail-swatch': SailSwatch } }
