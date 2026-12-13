import { describe, expect, it } from 'vitest'
import { recordedShortcut } from '../src/renderer/src/lib/shortcut-recording'

const press = (
  code: string,
  modifiers: Partial<Record<'meta' | 'ctrl' | 'alt' | 'shift', boolean>>,
) => ({
  code,
  metaKey: Boolean(modifiers.meta),
  ctrlKey: Boolean(modifiers.ctrl),
  altKey: Boolean(modifiers.alt),
  shiftKey: Boolean(modifiers.shift),
})

describe('recordedShortcut', () => {
  it('records the default shortcut', () => {
    expect(recordedShortcut(press('Space', { meta: true, shift: true }))).toBe(
      'CommandOrControl+Shift+Space',
    )
  })

  it('names letters and digits by physical key when Option or Shift changes the character', () => {
    // On macOS, ⌥⌘K types "˚", ⌥⌘E is a dead key, and ⇧⌘1 types "!".
    expect(recordedShortcut(press('KeyK', { meta: true, alt: true }))).toBe(
      'CommandOrControl+Alt+K',
    )
    expect(recordedShortcut(press('KeyE', { meta: true, alt: true }))).toBe(
      'CommandOrControl+Alt+E',
    )
    expect(recordedShortcut(press('Digit1', { meta: true, shift: true }))).toBe(
      'CommandOrControl+Shift+1',
    )
  })

  it('uses accelerator names for arrows, punctuation, and other keys', () => {
    expect(recordedShortcut(press('ArrowUp', { meta: true }))).toBe('CommandOrControl+Up')
    expect(recordedShortcut(press('Equal', { meta: true, shift: true }))).toBe(
      'CommandOrControl+Shift+=',
    )
    expect(recordedShortcut(press('Backslash', { ctrl: true }))).toBe('Control+\\')
    expect(recordedShortcut(press('Numpad5', { alt: true }))).toBe('Alt+num5')
    expect(recordedShortcut(press('F12', { meta: true }))).toBe('CommandOrControl+F12')
  })

  it('waits for a non-modifier key and at least one of Command, Control, or Option', () => {
    expect(recordedShortcut(press('ShiftLeft', { meta: true, shift: true }))).toBeUndefined()
    expect(recordedShortcut(press('MetaLeft', { meta: true }))).toBeUndefined()
    expect(recordedShortcut(press('KeyK', { shift: true }))).toBeUndefined()
    expect(recordedShortcut(press('IntlBackslash', { meta: true }))).toBeUndefined()
  })
})
