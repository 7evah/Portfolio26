import { render, screen, cleanup } from '@testing-library/react';
import { describe, it, expect, afterEach } from 'vitest';
import Hero from '../Hero';

describe('Hero', () => {
  afterEach(cleanup);

  it('renders the hero section with correct id', () => {
    const { container } = render(<Hero />);
    const section = container.querySelector('#home');
    expect(section).toBeInTheDocument();
    expect(section).toHaveClass('hero');
  });

  it('renders the CREATIVE title characters', () => {
    const { container } = render(<Hero />);
    const titleLines = container.querySelectorAll('.hero-title-line');
    expect(titleLines).toHaveLength(2);
    const firstLine = titleLines[0];
    expect(firstLine.textContent).toBe('CREATIVE');
  });

  it('renders the DEVELOPER title characters', () => {
    const { container } = render(<Hero />);
    const titleLines = container.querySelectorAll('.hero-title-line');
    const secondLine = titleLines[1];
    expect(secondLine.textContent).toBe('DEVELOPER');
    expect(secondLine).toHaveClass('text-gradient-accent');
  });

  it('renders individual letters as separate spans for animation', () => {
    const { container } = render(<Hero />);
    const titleLines = container.querySelectorAll('.hero-title-line');
    // CREATIVE = 8 chars, DEVELOPER = 9 chars
    const firstLineSpans = titleLines[0].querySelectorAll('span');
    const secondLineSpans = titleLines[1].querySelectorAll('span');
    expect(firstLineSpans).toHaveLength(8);
    expect(secondLineSpans).toHaveLength(9);
  });

  it('renders the subtitle text', () => {
    render(<Hero />);
    expect(screen.getByText(/I build digital experiences/)).toBeInTheDocument();
  });

  it('renders the CTA link to contact section', () => {
    const { container } = render(<Hero />);
    const ctaLink = container.querySelector('a[href="#contact"]');
    expect(ctaLink).toBeInTheDocument();
    expect(ctaLink).toHaveClass('magnetic-btn');
  });

  it('renders the collaborate text in CTA', () => {
    render(<Hero />);
    expect(screen.getByText(/Let's collaborate/)).toBeInTheDocument();
  });

  it('renders floating icons', () => {
    const { container } = render(<Hero />);
    const floatingIcons = container.querySelectorAll('.hero-floating-icon');
    expect(floatingIcons).toHaveLength(2);
  });
});
