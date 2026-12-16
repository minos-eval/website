import { describe, expect, test } from 'vitest';
import { barHeightFor, collapseFrame, imageWidthFor, layoutFor, stackedCopyTop, wideHeroHeight } from '@/lib/collapse';

const desktop = { width: 1440, height: 900 };
const heroHeight = 784 * 0.743 + 80;
const distance = 0.8 * heroHeight;

describe('collapseFrame', () => {
  test('hero frame', () => {
    const frame = collapseFrame(0, desktop);
    expect(frame).toMatchObject({ progress: 0, imageScale: 1, barOpacity: 0, shadeOpacity: 0, copyOpacity: 1 });
    expect(frame.boxHeight).toBeCloseTo(heroHeight);
    expect(frame.imageWidth).toBeCloseTo(784);
    expect(frame.imageX).toBeCloseTo(58, 0);
    expect(frame.imageY).toBeCloseTo(-17, 0);
  });

  test('bar frame at 0.8 of the hero height', () => {
    const frame = collapseFrame(distance, desktop);
    expect(frame).toMatchObject({ progress: 1, boxHeight: 84, barOpacity: 1, shadeOpacity: 1, copyOpacity: 0 });
    expect(frame.imageScale).toBeCloseTo(0.78);
    expect(Math.abs(frame.imageX - -53)).toBeLessThan(1);
    expect(Math.abs(frame.imageY - -105)).toBeLessThan(1);
  });

  test('ramps match the spec', () => {
    expect(collapseFrame(distance * 0.55, desktop).barOpacity).toBeCloseTo(0);
    expect(collapseFrame(distance * 0.85, desktop).barOpacity).toBeCloseTo(1);
    expect(collapseFrame(distance * 0.4, desktop).shadeOpacity).toBeCloseTo(0);
    expect(collapseFrame(distance * 0.9, desktop).shadeOpacity).toBeCloseTo(1);
    expect(collapseFrame(distance * 0.36, desktop).copyOpacity).toBeLessThan(0.02);
  });

  test('progress does not run past either end', () => {
    expect(collapseFrame(-50, desktop).progress).toBe(0);
    expect(collapseFrame(99999, desktop).progress).toBe(1);
  });

  test('reduced motion has no in-between frames', () => {
    expect(collapseFrame(0, desktop, { reducedMotion: true }).progress).toBe(0);
    expect(collapseFrame(1, desktop, { reducedMotion: true }).progress).toBe(1);
  });

  test('reduced motion leaves the hero copy to scroll away by itself', () => {
    expect(collapseFrame(1, desktop, { reducedMotion: true }).copyOpacity).toBe(1);
  });

  test('the lower edge dissolves mid-collapse and is gone in the bar', () => {
    expect(collapseFrame(distance * 0.44, desktop).bottomFadeHeight).toBeGreaterThan(100);
    expect(collapseFrame(distance, desktop).bottomFadeHeight).toBe(0);
  });

  test('stacked painting ends where the copy starts, at every scroll position', () => {
    const phone = { width: 390, height: 844 };
    const copyTop = stackedCopyTop(phone);
    for (const scrollY of [0, 100, 220, 300]) {
      expect(collapseFrame(scrollY, phone).boxHeight).toBeCloseTo(Math.max(64, copyTop - scrollY));
    }
  });

  test('short stacked screens keep the copy within the first screen', () => {
    const landscape = { width: 844, height: 390 };
    expect(stackedCopyTop(landscape)).toBeCloseTo(234);
    expect(imageWidthFor(landscape)).toBeCloseTo(325);
  });

  test('stacked layout keeps the copy and uses the 64px bar', () => {
    const phone = { width: 390, height: 844 };
    expect(layoutFor(390)).toBe('stacked');
    expect(collapseFrame(0, phone).copyOpacity).toBe(1);
    expect(collapseFrame(9999, phone).copyOpacity).toBe(1);
    expect(collapseFrame(9999, phone).boxHeight).toBe(64);
  });

  test('layout switches at 1024', () => {
    expect(layoutFor(1023)).toBe('stacked');
    expect(layoutFor(1024)).toBe('wide');
    expect(barHeightFor('wide')).toBe(84);
    expect(barHeightFor('stacked')).toBe(64);
  });

  test('image stops growing with the content column on very wide screens', () => {
    expect(imageWidthFor({ width: 2560, height: 1440 })).toBe(784);
    expect(imageWidthFor({ width: 3840, height: 2160 })).toBe(784);
  });

  test('the painting keeps its place in the centred column at every wide size', () => {
    for (const width of [1440, 1920, 2560, 3840]) {
      const column = (width - 1120) / 2;
      expect(collapseFrame(0, { width, height: 1200 }).imageX - column).toBeCloseTo(-101.92);
    }
  });

  test('the hero ends just below the painting, but never grows past the screen or under its floor', () => {
    expect(wideHeroHeight(desktop)).toBeCloseTo(heroHeight);
    expect(wideHeroHeight({ width: 1920, height: 700 })).toBeCloseTo(602);
    expect(wideHeroHeight({ width: 1440, height: 500 })).toBe(520);
  });
});
