import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

const css = readFileSync(join(process.cwd(), 'src/index.css'), 'utf8');

// A second, unlayered copy of these used to win over the token-based ones, so
// overriding a colour token didn't reach the glow (#124).
describe('colour animations follow the colour tokens', () => {
  it.each(['rgbCycle', 'rgbStroke', 'rgbBorder', 'rgbGlow', 'rgbBackground'])('%s is defined once, without literal colours', (name) => {
    const blocks = [...css.matchAll(new RegExp(`@keyframes ${name} \\{([\\s\\S]*?)\\n\\s*\\}\\n(?=\\n|\\})`, 'g'))];
    expect(blocks).toHaveLength(1);
    expect(blocks[0][1]).toContain('var(--color-');
    expect(blocks[0][1]).not.toMatch(/rgb\(|#[0-9a-f]{3}/i);
  });
});
