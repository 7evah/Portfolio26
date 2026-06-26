import { render, screen, cleanup } from '@testing-library/react';
import { describe, it, expect, afterEach } from 'vitest';
import Header from '../Header';

describe('Header', () => {
  afterEach(cleanup);

  it('renders the logo text', () => {
    render(<Header />);
    expect(screen.getByText('7eva.')).toBeInTheDocument();
  });

  it('logo links to top of page', () => {
    render(<Header />);
    const logoLink = screen.getByText('7eva.');
    expect(logoLink).toHaveAttribute('href', '#');
  });

  it('renders navigation links', () => {
    render(<Header />);
    expect(screen.getByText('About')).toBeInTheDocument();
    expect(screen.getByText('Work')).toBeInTheDocument();
    expect(screen.getByText('Contact')).toBeInTheDocument();
  });

  it('nav links have correct href attributes', () => {
    render(<Header />);
    expect(screen.getByText('About')).toHaveAttribute('href', '#about');
    expect(screen.getByText('Work')).toHaveAttribute('href', '#projects');
    expect(screen.getByText('Contact')).toHaveAttribute('href', '#contact');
  });

  it('renders the header element', () => {
    const { container } = render(<Header />);
    const header = container.querySelector('header');
    expect(header).toBeInTheDocument();
    expect(header).toHaveClass('header');
  });

  it('renders nav list items', () => {
    const { container } = render(<Header />);
    const listItems = container.querySelectorAll('.nav-links li');
    expect(listItems).toHaveLength(3);
  });
});
