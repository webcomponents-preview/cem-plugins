/// <reference lib="dom" />

/**
 * An element with multiple tagged examples
 *
 * @example
 * # First example
 *
 * See {@link TaggedElement} for details.
 *
 * ```html
 * <tagged-element></tagged-element>
 * ```
 *
 * @example # Second example
 * @slot - The default slot
 */
export class TaggedElement extends HTMLElement {}

customElements.define('tagged-element', TaggedElement);

export class PlainElement extends HTMLElement {}

customElements.define('plain-element', PlainElement);
