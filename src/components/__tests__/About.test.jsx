import { render, screen, cleanup } from '@testing-library/react';
import { describe, it, expect, afterEach } from 'vitest';
import About from '../About';

describe('About', () => {
  afterEach(cleanup);

  it('renders the section title', () => {
    render(<About />);
    expect(screen.getByText('Overview')).toBeInTheDocument();
  });

  it('renders the bio title', () => {
    render(<About />);
    expect(screen.getByText('The Architect')).toBeInTheDocument();
  });

  it('renders the bio description', () => {
    render(<About />);
    expect(screen.getByText(/I craft high-end web applications/)).toBeInTheDocument();
  });

  it('renders the experience stat', () => {
    render(<About />);
    expect(screen.getByText('5+')).toBeInTheDocument();
    expect(screen.getByText('Years Exp')).toBeInTheDocument();
  });

  it('renders the Arsenal section with tech stack', () => {
    render(<About />);
    expect(screen.getByText('Arsenal')).toBeInTheDocument();
    expect(screen.getByText('React & Next.js')).toBeInTheDocument();
    expect(screen.getByText('Framer Motion')).toBeInTheDocument();
    expect(screen.getByText('Node.js & TS')).toBeInTheDocument();
    expect(screen.getByText('WebGL & Three.js')).toBeInTheDocument();
  });

  it('renders the Philosophy section', () => {
    render(<About />);
    expect(screen.getByText('Philosophy')).toBeInTheDocument();
    expect(screen.getByText(/Design is not just what it looks like/)).toBeInTheDocument();
  });

  it('renders the location section', () => {
    render(<About />);
    expect(screen.getByText('San Francisco')).toBeInTheDocument();
    expect(screen.getByText('CA, USA')).toBeInTheDocument();
  });

  it('has the correct section id', () => {
    const { container } = render(<About />);
    const section = container.querySelector('#about');
    expect(section).toBeInTheDocument();
  });

  it('renders bento grid items', () => {
    const { container } = render(<About />);
    const bentoItems = container.querySelectorAll('.bento-item');
    expect(bentoItems).toHaveLength(5);
  });

  it('has wide and tall bento variants', () => {
    const { container } = render(<About />);
    expect(container.querySelector('.bento-wide')).toBeInTheDocument();
    expect(container.querySelector('.bento-tall')).toBeInTheDocument();
  });
});
