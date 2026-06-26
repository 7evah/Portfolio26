import { render, screen, fireEvent, cleanup } from '@testing-library/react';
import { describe, it, expect, afterEach } from 'vitest';
import Footer from '../Footer';

describe('Footer', () => {
  afterEach(cleanup);

  it('renders the copyright text with current year', () => {
    render(<Footer />);
    const year = new Date().getFullYear();
    expect(screen.getByText(`\u00A9 ${year} 7eva. All rights reserved.`)).toBeInTheDocument();
  });

  it('renders social media links', () => {
    const { container } = render(<Footer />);
    const links = container.querySelectorAll('footer a');
    expect(links).toHaveLength(3);
  });

  it('renders the footer element', () => {
    const { container } = render(<Footer />);
    const footer = container.querySelector('footer');
    expect(footer).toBeInTheDocument();
    expect(footer).toHaveClass('footer');
  });

  it('social links have correct initial color style', () => {
    const { container } = render(<Footer />);
    const links = container.querySelectorAll('footer a');
    links.forEach(link => {
      expect(link.style.color).toBe('var(--text-secondary)');
    });
  });

  it('social link changes color on hover', () => {
    const { container } = render(<Footer />);
    const links = container.querySelectorAll('footer a');
    links.forEach(link => {
      fireEvent.mouseOver(link);
      expect(link.style.color).toBe('var(--text-primary)');
      fireEvent.mouseOut(link);
      expect(link.style.color).toBe('var(--text-secondary)');
    });
  });
});
