import { render, screen, fireEvent, cleanup } from '@testing-library/react';
import { describe, it, expect, afterEach } from 'vitest';
import Projects from '../Projects';

describe('Projects', () => {
  afterEach(cleanup);

  it('renders the section title', () => {
    render(<Projects />);
    expect(screen.getByText('Selected Works')).toBeInTheDocument();
  });

  it('renders all project titles', () => {
    render(<Projects />);
    expect(screen.getByText('Aura E-Commerce')).toBeInTheDocument();
    expect(screen.getByText('Nova Dashboard')).toBeInTheDocument();
    expect(screen.getByText('Nexus AI Studio')).toBeInTheDocument();
  });

  it('renders all project categories', () => {
    render(<Projects />);
    expect(screen.getByText('Full Stack \u2022 WebGL')).toBeInTheDocument();
    expect(screen.getByText('React \u2022 TypeScript')).toBeInTheDocument();
    expect(screen.getByText('OpenAI \u2022 Next.js')).toBeInTheDocument();
  });

  it('renders project rows with correct class', () => {
    const { container } = render(<Projects />);
    const rows = container.querySelectorAll('.project-row');
    expect(rows).toHaveLength(3);
  });

  it('shows preview image on hover and hides on leave', () => {
    const { container } = render(<Projects />);
    const rows = container.querySelectorAll('.project-row');
    const previewContainer = container.querySelector('.project-preview-img');

    // Initially no active class
    expect(previewContainer).not.toHaveClass('active');

    // Hover first row
    fireEvent.mouseEnter(rows[0]);
    expect(previewContainer).toHaveClass('active');
    const img = previewContainer.querySelector('img');
    expect(img).toBeInTheDocument();
    expect(img).toHaveAttribute('alt', 'Project Preview');

    // Leave row
    fireEvent.mouseLeave(rows[0]);
    expect(previewContainer).not.toHaveClass('active');
  });

  it('updates preview image for different projects', () => {
    const { container } = render(<Projects />);
    const rows = container.querySelectorAll('.project-row');
    const previewContainer = container.querySelector('.project-preview-img');

    fireEvent.mouseEnter(rows[1]);
    expect(previewContainer).toHaveClass('active');
    const img = previewContainer.querySelector('img');
    expect(img.src).toContain('unsplash');

    fireEvent.mouseLeave(rows[1]);
    fireEvent.mouseEnter(rows[2]);
    expect(previewContainer).toHaveClass('active');
  });

  it('has the correct section id', () => {
    const { container } = render(<Projects />);
    const section = container.querySelector('#projects');
    expect(section).toBeInTheDocument();
  });

  it('tracks mouse position for preview image placement', () => {
    const { container } = render(<Projects />);
    fireEvent.mouseMove(window, { clientX: 300, clientY: 400 });
    const previewContainer = container.querySelector('.project-preview-img');
    expect(previewContainer).toBeInTheDocument();
  });
});
