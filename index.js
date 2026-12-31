/**
 * Host half of the CMLL trainer bundle.
 *
 * The trainer is a pure Web-UI plugin: all state lives in the browser
 * (localStorage) and the rendering is owned by `exports["./client"]`.
 * This host body only exists so the bundle can be a Loader entry.
 */
export function apply() {}
