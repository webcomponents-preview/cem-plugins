/// <reference lib="dom" />

/**
 * A base element that provides members to inherit
 */
export class BaseElement extends HTMLElement {
  /** The label that is inherited */
  label = 'Hello World!';

  /** A method that is inherited */
  focusInner(): void {
    this.focus();
  }
}

/**
 * A child element whose tag name is registered separately
 */
export class ChildElement extends BaseElement {
  /** The size of the child */
  size = 1;
}

customElements.define('child-element', ChildElement);
