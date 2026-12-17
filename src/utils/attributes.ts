/**
 * Attributes that Firefox 140+ (Zotero 11) treats as boolean XUL attributes:
 * the element matches on the attribute's presence alone, so `hidden="false"`
 * hides the element.
 */
const BOOLEAN_ATTRIBUTES = new Set([
  "hidden",
  "collapsed",
  "selected",
  "disabled",
  "checked",
]);

export function isBooleanAttribute(name: string) {
  return BOOLEAN_ATTRIBUTES.has(name);
}

/**
 * Set an attribute. For boolean attributes, `false`, `null` and `"false"`
 * remove it and any other value adds it.
 */
export function setElementAttribute(elem: Element, name: string, value: any) {
  if (isBooleanAttribute(name)) {
    elem.toggleAttribute(
      name,
      !(value === false || value === null || value === "false"),
    );
  } else {
    elem.setAttribute(name, String(value));
  }
}

/**
 * Read an attribute. Boolean attributes are read as `true` or `false`.
 */
export function getElementAttribute(elem: Element, name: string) {
  if (isBooleanAttribute(name)) {
    return elem.hasAttribute(name);
  }
  return elem.getAttribute(name);
}
