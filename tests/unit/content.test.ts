import { describe, expect, test } from 'vitest';
import { content } from '@/content/site';

const locales = ['tr', 'en'] as const;

describe('site content', () => {
  test.each(locales)('%s has the fixed section shape', (locale) => {
    const c = content[locale];
    expect(c.nav.map((item) => item.id)).toEqual(['how', 'screens', 'start', 'diff', 'faq']);
    expect(c.how.steps).toHaveLength(7);
    expect(c.how.steps.findIndex((step) => step.human)).toBe(4);
    expect(c.demo.cases).toHaveLength(3);
    expect(c.trust.modes.map((m) => m.id)).toEqual(['off', 'suggest', 'auto']);
  });

  test('both locales line up item for item', () => {
    const shape = (value: unknown): unknown =>
      Array.isArray(value) ? value.map(shape) : value && typeof value === 'object' ? Object.fromEntries(Object.entries(value).map(([k, v]) => [k, shape(v)])) : typeof value;
    const { locale: _a, ...en } = content.en;
    const { locale: _b, ...tr } = content.tr;
    expect(shape(tr)).toEqual(shape(en));
  });

  test('hero lines are the approved ones', () => {
    expect([...content.en.hero.title, content.en.hero.accent].join(' ')).toBe('The evaluator and quality gate for your AI assistants.');
    expect(content.en.hero.motto).toBe('Every AI must face its judge.');
    expect(content.tr.hero.motto).toBe('Her yapay zekâ yargıcıyla yüzleşmek zorundadır.');
  });

  test.each(locales)('%s avoids banned claims and placeholders', (locale) => {
    const text = JSON.stringify(content[locale]).toLowerCase();
    for (const banned of ['black box', 'kara kutu', 'her llm', 'any llm', '0.7', '0,7', 'havayolu', 'airline', 'uçuş', 'flight', 'needs review', 'placeholder', 'before publishing', 'pricing', 'fiyat', 'infrastructure', 'altyapı']) {
      expect(text).not.toContain(banned);
    }
  });

  test.each(locales)('%s uses typographic apostrophes', (locale) => {
    expect(JSON.stringify(content[locale])).not.toContain("'");
  });

  test.each(locales)('%s credits the painter by the standard spelling', (locale) => {
    expect(content[locale].credit.mural).toContain('Eduard Lebiedzki');
  });

  test.each(locales)('%s labels every sample', (locale) => {
    const c = content[locale];
    for (const sample of [c.problem.sample, c.demo.sample, c.score.sample, c.turns.sample, c.models.sample, c.drift.sample, c.calibration.legend]) {
      expect(sample).toMatch(/sample|örnek/i);
    }
  });
});
