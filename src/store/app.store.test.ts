import { describe, expect, it } from 'bun:test';
import { useAppStore } from '|store';

describe('useAppStore', () => {
  it('toggles theme', () => {
    useAppStore.setState({ theme: 'light' });
    useAppStore.getState().toggleTheme();
    expect(useAppStore.getState().theme).toBe('dark');
  });
});
