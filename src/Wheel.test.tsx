import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import Wheel from './Wheel'

function renderLabel(label: string) {
  const svg = renderToStaticMarkup(
    <Wheel
      entries={[{ id: 'a', label }]}
      weights={[100]}
      rotation={0}
      animate={false}
      ariaLabel="Wheel"
      onSpinEnd={() => {}}
    />,
  )
  return svg.match(/<text[^>]*>(.*?)<\/text>/)?.[1]
}

describe('wheel labels', () => {
  it('retains the existing truncation boundary for plain text', () => {
    expect(renderLabel('12345678901234')).toBe('12345678901234')
    expect(renderLabel('123456789012345')).toBe('1234567890123…')
  })

  it('keeps a complete emoji ending at the cutoff', () => {
    expect(renderLabel('12345678901🎡abc')).toBe('12345678901🎡…')
  })

  it.each(['🎡', 'e\u0301', '👩‍💻'])('does not split %s at the cutoff', (character) => {
    expect(renderLabel('123456789012' + character + 'abc')).toBe('123456789012…')
  })
})
