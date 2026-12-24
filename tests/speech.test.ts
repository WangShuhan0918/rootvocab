import { describe, expect, it } from 'vitest';

import {
  buildReadAloudUrl,
  isMobileWebUserAgent,
  READ_ALOUD_MAX_CHARS,
} from '../src/lib/read-aloud';

describe('buildReadAloudUrl', () => {
  it('us → tl=en-US，uk → tl=en-GB，都走免费端点', () => {
    const us = buildReadAloudUrl('congenital', 'us');
    expect(us).toContain('translate_tts');
    expect(us).toContain('tl=en-US');
    expect(us).toContain('client=tw-ob');

    const uk = buildReadAloudUrl('congenital', 'uk');
    expect(uk).toContain('tl=en-GB');
    expect(uk).toContain('client=tw-ob');
  });

  it('文本按 query 组件编码（空格 → %20，不留裸空格）', () => {
    const url = buildReadAloudUrl('The pianist rejected orthodox training.', 'us');
    expect(url).not.toContain(' ');
    expect(url).toContain('q=The%20pianist%20rejected%20orthodox%20training.');
  });

  it('ampersand 等 query 危险字符也编码', () => {
    const url = buildReadAloudUrl('a & b?c=d', 'us');
    expect(url).not.toContain(' & ');
    expect(url).toContain('%26');
  });
});

describe('isMobileWebUserAgent', () => {
  it('iPhone / Android / iPad 手机 UA 判 true', () => {
    expect(
      isMobileWebUserAgent(
        'Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15',
      ),
    ).toBe(true);
    expect(
      isMobileWebUserAgent(
        'Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 Chrome/129 Mobile Safari/537.36',
      ),
    ).toBe(true);
    expect(
      isMobileWebUserAgent(
        'Mozilla/5.0 (iPad; CPU OS 17_0 like Mac OS X) AppleWebKit/605.1.15',
      ),
    ).toBe(true);
  });

  it('桌面 UA 判 false（桌面维持钉选音色 TTS 路径）', () => {
    expect(
      isMobileWebUserAgent(
        'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 Chrome/129 Safari/537.36',
      ),
    ).toBe(false);
    expect(isMobileWebUserAgent('')).toBe(false);
  });
});

describe('READ_ALOUD_MAX_CHARS', () => {
  it('覆盖全库最长例句/题干（实测 136 字符）并留余量', () => {
    expect(READ_ALOUD_MAX_CHARS).toBeGreaterThan(136);
  });
});
