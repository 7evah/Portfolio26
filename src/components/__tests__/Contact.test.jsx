import { render, screen, fireEvent, cleanup } from '@testing-library/react';
import { describe, it, expect, afterEach } from 'vitest';
import Contact from '../Contact';

describe('Contact', () => {
  afterEach(cleanup);

  it('renders the section title', () => {
    render(<Contact />);
    expect(screen.getByText("Let's Talk.")).toBeInTheDocument();
  });

  it('renders the call-to-action heading', () => {
    render(<Contact />);
    expect(screen.getByText('Ready to build something amazing?')).toBeInTheDocument();
  });

  it('renders the description paragraph', () => {
    render(<Contact />);
    expect(screen.getByText(/Drop me a line/)).toBeInTheDocument();
  });

  it('renders Email Me and Book a Call links', () => {
    render(<Contact />);
    expect(screen.getByText('Email Me')).toBeInTheDocument();
    expect(screen.getByText('Book a Call')).toBeInTheDocument();
  });

  it('renders a form with name, email, and message fields', () => {
    render(<Contact />);
    expect(screen.getByPlaceholderText("What's your name?")).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Your email address?')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Tell me about your project...')).toBeInTheDocument();
  });

  it('renders the submit button', () => {
    render(<Contact />);
    expect(screen.getByText('Send Message')).toBeInTheDocument();
  });

  it('form fields are required', () => {
    render(<Contact />);
    expect(screen.getByPlaceholderText("What's your name?")).toBeRequired();
    expect(screen.getByPlaceholderText('Your email address?')).toBeRequired();
    expect(screen.getByPlaceholderText('Tell me about your project...')).toBeRequired();
  });

  it('email field has type="email"', () => {
    render(<Contact />);
    const emailInput = screen.getByPlaceholderText('Your email address?');
    expect(emailInput).toHaveAttribute('type', 'email');
  });

  it('form submit calls preventDefault', () => {
    render(<Contact />);
    const form = screen.getByPlaceholderText("What's your name?").closest('form');
    const submitEvent = new Event('submit', { bubbles: true, cancelable: true });
    const prevented = !form.dispatchEvent(submitEvent);
    expect(prevented).toBe(true);
  });

  it('has the correct section id', () => {
    const { container } = render(<Contact />);
    const section = container.querySelector('#contact');
    expect(section).toBeInTheDocument();
  });
});
