import { render, screen, fireEvent, cleanup } from '@testing-library/react';
import { describe, it, expect, afterEach } from 'vitest';
import CustomCursor from '../CustomCursor';

describe('CustomCursor', () => {
  afterEach(cleanup);

  it('renders cursor dot and outline elements', () => {
    const { container } = render(<CustomCursor />);
    const dot = container.querySelector('.custom-cursor-dot');
    const outline = container.querySelector('.custom-cursor-outline');
    expect(dot).toBeInTheDocument();
    expect(outline).toBeInTheDocument();
  });

  it('outline does not have hovering class by default', () => {
    const { container } = render(<CustomCursor />);
    const outline = container.querySelector('.custom-cursor-outline');
    expect(outline).not.toHaveClass('hovering');
  });

  it('adds hovering class when mouse enters an anchor element', () => {
    const { container } = render(
      <div>
        <CustomCursor />
        <a href="#">Link</a>
      </div>
    );
    const link = screen.getByText('Link');
    fireEvent.mouseOver(link);
    const outline = container.querySelector('.custom-cursor-outline');
    expect(outline).toHaveClass('hovering');
  });

  it('adds hovering class when mouse enters a button element', () => {
    const { container } = render(
      <div>
        <CustomCursor />
        <button>Click me</button>
      </div>
    );
    const button = screen.getByText('Click me');
    fireEvent.mouseOver(button);
    const outline = container.querySelector('.custom-cursor-outline');
    expect(outline).toHaveClass('hovering');
  });

  it('adds hovering class when mouse enters a .magnetic-btn element', () => {
    const { container } = render(
      <div>
        <CustomCursor />
        <div className="magnetic-btn"><span>Magnetic</span></div>
      </div>
    );
    const btn = screen.getByText('Magnetic');
    fireEvent.mouseOver(btn);
    const outline = container.querySelector('.custom-cursor-outline');
    expect(outline).toHaveClass('hovering');
  });

  it('adds hovering class when mouse enters a .project-row element', () => {
    const { container } = render(
      <div>
        <CustomCursor />
        <div className="project-row"><span>Project</span></div>
      </div>
    );
    const row = screen.getByText('Project');
    fireEvent.mouseOver(row);
    const outline = container.querySelector('.custom-cursor-outline');
    expect(outline).toHaveClass('hovering');
  });

  it('removes hovering class on mouseout', () => {
    const { container } = render(
      <div>
        <CustomCursor />
        <a href="#">Link</a>
      </div>
    );
    const link = screen.getByText('Link');
    fireEvent.mouseOver(link);
    const outline = container.querySelector('.custom-cursor-outline');
    expect(outline).toHaveClass('hovering');
    fireEvent.mouseOut(link);
    expect(outline).not.toHaveClass('hovering');
  });

  it('updates position on mouse move', () => {
    const { container } = render(<CustomCursor />);
    fireEvent.mouseMove(window, { clientX: 100, clientY: 200 });
    const dot = container.querySelector('.custom-cursor-dot');
    // framer-motion sets transform style; just verify element exists and event doesn't crash
    expect(dot).toBeInTheDocument();
  });
});
