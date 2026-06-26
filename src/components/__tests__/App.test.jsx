import { render, screen, cleanup } from '@testing-library/react';
import { describe, it, expect, afterEach } from 'vitest';
import App from '../../App';

describe('App', () => {
  afterEach(cleanup);

  it('renders the app container', () => {
    const { container } = render(<App />);
    expect(container.querySelector('.app-container')).toBeInTheDocument();
  });

  it('renders the noise overlay', () => {
    const { container } = render(<App />);
    expect(container.querySelector('.noise-overlay')).toBeInTheDocument();
  });

  it('renders the gradient background', () => {
    const { container } = render(<App />);
    expect(container.querySelector('.gradient-bg')).toBeInTheDocument();
  });

  it('renders the Header component', () => {
    render(<App />);
    expect(screen.getByText('7eva.')).toBeInTheDocument();
  });

  it('renders the Hero component', () => {
    const { container } = render(<App />);
    expect(container.querySelector('#home')).toBeInTheDocument();
  });

  it('renders the About component', () => {
    render(<App />);
    expect(screen.getByText('Overview')).toBeInTheDocument();
  });

  it('renders the Projects component', () => {
    render(<App />);
    expect(screen.getByText('Selected Works')).toBeInTheDocument();
  });

  it('renders the Contact component', () => {
    render(<App />);
    expect(screen.getByText("Let's Talk.")).toBeInTheDocument();
  });

  it('renders the Footer component', () => {
    const { container } = render(<App />);
    expect(container.querySelector('footer')).toBeInTheDocument();
  });

  it('renders the CustomCursor component', () => {
    const { container } = render(<App />);
    expect(container.querySelector('.custom-cursor-dot')).toBeInTheDocument();
  });

  it('renders main element wrapping content sections', () => {
    const { container } = render(<App />);
    const main = container.querySelector('main');
    expect(main).toBeInTheDocument();
    expect(main.querySelector('#home')).toBeInTheDocument();
    expect(main.querySelector('#about')).toBeInTheDocument();
    expect(main.querySelector('#projects')).toBeInTheDocument();
    expect(main.querySelector('#contact')).toBeInTheDocument();
  });
});
