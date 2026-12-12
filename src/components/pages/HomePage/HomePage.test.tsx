import { describe, expect, it } from 'bun:test';
import { render, screen } from '@testing-library/react';
import { HomePage } from '|components/pages/HomePage';

describe('HomePage', () => {
  it('renders title', () => {
    render(<HomePage />);
    expect(screen.getByText('React Template')).toBeInTheDocument();
  });
});
