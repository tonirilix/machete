type KeyPress = Pick<KeyboardEvent, 'code' | 'metaKey' | 'ctrlKey' | 'altKey' | 'shiftKey'>

// Accelerators name physical keys. `event.key` is the typed character instead, which
// Option, Shift, or a non-US layout turns into names Electron rejects (˚, Dead, ü, +).
const namedKeys: Record<string, string> = {
  Space: 'Space',
  Enter: 'Enter',
  NumpadEnter: 'Enter',
  Tab: 'Tab',
  Backspace: 'Backspace',
  Delete: 'Delete',
  Insert: 'Insert',
  Home: 'Home',
  End: 'End',
  PageUp: 'PageUp',
  PageDown: 'PageDown',
  ArrowUp: 'Up',
  ArrowDown: 'Down',
  ArrowLeft: 'Left',
  ArrowRight: 'Right',
  Minus: '-',
  Equal: '=',
  BracketLeft: '[',
  BracketRight: ']',
  Backslash: '\\',
  Semicolon: ';',
  Quote: "'",
  Comma: ',',
  Period: '.',
  Slash: '/',
  Backquote: '`',
}

function acceleratorKey(code: string): string | undefined {
  const letterOrDigit = /^(?:Key([A-Z])|Digit([0-9]))$/.exec(code)
  if (letterOrDigit) return letterOrDigit[1] ?? letterOrDigit[2]
  const numpad = /^Numpad([0-9])$/.exec(code)
  if (numpad) return `num${numpad[1]}`
  if (/^F(?:[1-9]|1[0-9]|2[0-4])$/.test(code)) return code
  return namedKeys[code]
}

/** The accelerator for a recorded key press, or undefined while it is incomplete. */
export function recordedShortcut(event: KeyPress): string | undefined {
  if (!event.metaKey && !event.ctrlKey && !event.altKey) return undefined
  const key = acceleratorKey(event.code)
  if (!key) return undefined
  const modifiers = [
    event.metaKey && 'CommandOrControl',
    event.ctrlKey && !event.metaKey && 'Control',
    event.altKey && 'Alt',
    event.shiftKey && 'Shift',
  ].filter(Boolean)
  return [...modifiers, key].join('+')
}
