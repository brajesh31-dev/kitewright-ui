export declare function isCheckedAttribute(attribute: string | null): boolean;
export declare class LanternSwitch extends HTMLElement {
  checked: boolean;
  value: boolean;
  disabled: boolean;
}
declare global { interface HTMLElementTagNameMap { 'kw-lantern-switch': LanternSwitch } }
