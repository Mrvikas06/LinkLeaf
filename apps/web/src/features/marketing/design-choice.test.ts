import { describe, expect, it } from 'vitest';
import { buildSignupHref } from './design-choice';

describe('buildSignupHref', () => {
  it('encodes username and chosen appearance params into /signup URL', () => {
    expect(
      buildSignupHref({
        username: '  Maya_Lin ',
        theme: 'coastal-mist',
        font: 'geist-mono',
        corner: 'pill',
        layout: 'plain',
      }),
    ).toBe('/signup?username=maya_lin&theme=coastal-mist&font=geist-mono&corner=pill&layout=plain');
  });

  it('returns plain /signup when no choices are provided', () => {
    expect(buildSignupHref({})).toBe('/signup');
  });
});
