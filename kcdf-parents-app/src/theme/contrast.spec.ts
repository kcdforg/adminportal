describe('member app contrast tokens', () => {
  const styles = getComputedStyle(document.documentElement);

  it('defines dark text and primary controls on light surfaces', () => {
    expect(styles.getPropertyValue('--app-text').trim()).toBe('#20382b');
    expect(styles.getPropertyValue('--app-page').trim()).toBe('#f4f6f1');
    expect(styles.getPropertyValue('--app-surface').trim()).toBe('#ffffff');
    expect(styles.getPropertyValue('--app-primary').trim()).toBe('#244b36');
  });

  it('defines distinct focus, muted and danger colors', () => {
    expect(styles.getPropertyValue('--app-focus').trim()).toBe('#087a70');
    expect(styles.getPropertyValue('--app-text-muted').trim()).toBe('#52645a');
    expect(styles.getPropertyValue('--app-danger').trim()).toBe('#a33232');
  });
});
