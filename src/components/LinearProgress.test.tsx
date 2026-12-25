import { render, screen } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import LinearProgress from './LinearProgress';

describe('LinearProgress', () => {
  it('renders a progressbar role', () => {
    render(<LinearProgress progress={50} />);
    expect(screen.getByRole('progressbar')).toBeInTheDocument();
  });

  it('sets aria-valuenow to the progress value', () => {
    render(<LinearProgress progress={75} />);
    expect(screen.getByRole('progressbar')).toHaveAttribute('aria-valuenow', '75');
  });

  it('sets aria-valuemin and aria-valuemax', () => {
    render(<LinearProgress progress={50} />);
    const bar = screen.getByRole('progressbar');
    expect(bar).toHaveAttribute('aria-valuemin', '0');
    expect(bar).toHaveAttribute('aria-valuemax', '100');
  });

  it('applies progress width via inline style', () => {
    render(<LinearProgress progress={40} />);
    const inner = screen.getByRole('progressbar').firstChild as HTMLElement;
    expect(inner.style.width).toBe('40%');
  });

  it('applies custom className', () => {
    render(<LinearProgress progress={50} className="w-full" />);
    expect(screen.getByRole('progressbar')).toHaveClass('w-full');
  });

  describe('default width (fixed by size, className replaces it)', () => {
    const WIDTH_CLASSES = ['w-48', 'w-80', 'w-96'];

    it('uses the md width and height by default', () => {
      render(<LinearProgress progress={50} />);
      const bar = screen.getByRole('progressbar');
      expect(bar).toHaveClass('w-80', 'h-3', 'bg-surface', 'rounded-full');
      expect(bar).not.toHaveClass('w-full');
    });

    it.each([
      ['sm', 'w-48', 'h-1.5'],
      ['md', 'w-80', 'h-3'],
      ['lg', 'w-96', 'h-4'],
    ] as const)('size="%s" sets %s and %s', (size, width, height) => {
      render(<LinearProgress progress={50} size={size} />);
      const bar = screen.getByRole('progressbar');
      expect(bar).toHaveClass(width, height);
      for (const c of WIDTH_CLASSES.filter((w) => w !== width)) expect(bar).not.toHaveClass(c);
    });

    it('applies responsive size as width and height classes', () => {
      render(<LinearProgress progress={60} size={{ base: 'sm', md: 'lg' }} />);
      expect(screen.getByRole('progressbar')).toHaveClass('w-48', 'md:w-96', 'h-1.5', 'md:h-4');
    });

    it('replaces the size-based width when any className is passed', () => {
      render(<LinearProgress progress={50} size="lg" className="my-4" />);
      const bar = screen.getByRole('progressbar');
      expect(bar).toHaveClass('my-4', 'h-4');
      for (const c of WIDTH_CLASSES) expect(bar).not.toHaveClass(c);
      expect(bar).not.toHaveClass('w-full');
    });

    it('uses the className width in place of the size width', () => {
      render(<LinearProgress progress={50} className="w-64" />);
      const bar = screen.getByRole('progressbar');
      expect(bar).toHaveClass('w-64');
      expect(bar).not.toHaveClass('w-80');
    });
  });

  describe('fullWidth', () => {
    const WIDTH_CLASSES = ['w-48', 'w-80', 'w-96'];

    it('is w-full with no size-based width', () => {
      render(<LinearProgress progress={50} fullWidth />);
      const bar = screen.getByRole('progressbar');
      expect(bar).toHaveClass('w-full');
      for (const c of WIDTH_CLASSES) expect(bar).not.toHaveClass(c);
    });

    it.each(['sm', 'md', 'lg'] as const)('keeps w-full and no fixed width for size="%s"', (size) => {
      render(<LinearProgress progress={50} size={size} fullWidth />);
      const bar = screen.getByRole('progressbar');
      expect(bar).toHaveClass('w-full');
      for (const c of WIDTH_CLASSES) expect(bar).not.toHaveClass(c);
    });

    it('size changes the height only', () => {
      const heights = { sm: 'h-1.5', md: 'h-3', lg: 'h-4' } as const;
      for (const size of ['sm', 'md', 'lg'] as const) {
        const { unmount } = render(<LinearProgress progress={50} size={size} fullWidth />);
        expect(screen.getByRole('progressbar')).toHaveClass(heights[size], 'w-full');
        unmount();
      }
    });

    it('applies responsive size as height classes and keeps w-full', () => {
      render(<LinearProgress progress={60} size={{ base: 'sm', md: 'lg' }} fullWidth />);
      const bar = screen.getByRole('progressbar');
      expect(bar).toHaveClass('h-1.5', 'md:h-4', 'w-full');
      expect(bar).not.toHaveClass('md:w-96');
    });

    it('adds className without dropping w-full', () => {
      render(<LinearProgress progress={50} fullWidth className="my-4" />);
      const bar = screen.getByRole('progressbar');
      expect(bar).toHaveClass('my-4', 'w-full', 'bg-surface', 'rounded-full');
    });

    it('lets a className width class override w-full', () => {
      render(<LinearProgress progress={50} fullWidth className="w-64" />);
      const bar = screen.getByRole('progressbar');
      expect(bar).toHaveClass('w-64');
      expect(bar).not.toHaveClass('w-full');
    });

    it('behaves like the default when fullWidth={false}', () => {
      render(<LinearProgress progress={50} fullWidth={false} />);
      const bar = screen.getByRole('progressbar');
      expect(bar).toHaveClass('w-80');
      expect(bar).not.toHaveClass('w-full');
    });
  });

  it('renders without crashing with responsive size', () => {
    render(<LinearProgress progress={60} size={{ base: 'sm', md: 'md' }} />);
    expect(screen.getByRole('progressbar')).toBeInTheDocument();
  });

  it('warns when progress is above 100', () => {
    const warnSpy = vi.spyOn(console, 'warn').mockImplementation(() => {});
    render(<LinearProgress progress={150} />);
    expect(warnSpy).toHaveBeenCalledWith(expect.stringContaining('outside the 0-100 range'));
    warnSpy.mockRestore();
  });

  it('warns when progress is negative', () => {
    const warnSpy = vi.spyOn(console, 'warn').mockImplementation(() => {});
    render(<LinearProgress progress={-10} />);
    expect(warnSpy).toHaveBeenCalledWith(expect.stringContaining('outside the 0-100 range'));
    warnSpy.mockRestore();
  });

  it('does not warn for in-range progress', () => {
    const warnSpy = vi.spyOn(console, 'warn').mockImplementation(() => {});
    render(<LinearProgress progress={55} />);
    expect(warnSpy).not.toHaveBeenCalled();
    warnSpy.mockRestore();
  });

  describe('animate', () => {
    const innerBar = () => screen.getByRole('progressbar').firstChild as HTMLElement;
    const TRANSITION_CLASSES = ['transition-all', 'duration-500', 'ease-out', 'motion-reduce:transition-none'];

    it('has the transition classes by default', () => {
      render(<LinearProgress progress={40} />);
      const classes = Array.from(innerBar().classList);
      for (const c of TRANSITION_CLASSES) expect(classes).toContain(c);
    });

    it('has the transition classes when animate={true}', () => {
      render(<LinearProgress progress={40} animate />);
      const classes = Array.from(innerBar().classList);
      for (const c of TRANSITION_CLASSES) expect(classes).toContain(c);
    });

    it('has no transition-related classes when animate={false}', () => {
      render(<LinearProgress progress={40} animate={false} />);
      const classes = Array.from(innerBar().classList);
      for (const c of TRANSITION_CLASSES) expect(classes).not.toContain(c);
      expect(classes.some((c) => c.startsWith('transition'))).toBe(false);
      expect(classes.some((c) => c.startsWith('duration-'))).toBe(false);
      expect(classes.some((c) => c.startsWith('ease-'))).toBe(false);
      expect(classes.some((c) => c.includes('motion-reduce'))).toBe(false);
    });

    it('keeps the visual classes when animate={false}', () => {
      render(<LinearProgress progress={40} animate={false} />);
      const classes = Array.from(innerBar().classList);
      expect(classes).toContain('bg-gradient-to-r');
      expect(classes).toContain('rounded-full');
    });

    it('applies the same width style in both modes', () => {
      const { rerender } = render(<LinearProgress progress={40} />);
      expect(innerBar().style.width).toBe('40%');
      rerender(<LinearProgress progress={40} animate={false} />);
      expect(innerBar().style.width).toBe('40%');
      rerender(<LinearProgress progress={85} animate={false} />);
      expect(innerBar().style.width).toBe('85%');
    });
  });
});

describe('LinearProgress accessible name', () => {
  it('is named by ariaLabel, or by the element ariaLabelledBy points at', () => {
    const { rerender } = render(<LinearProgress progress={40} fullWidth ariaLabel="Upload" />);
    expect(screen.getByRole('progressbar', { name: 'Upload' })).toBeInTheDocument();
    rerender(
      <>
        <span id="heading">Neural sync</span>
        <LinearProgress progress={40} fullWidth ariaLabel="Upload" ariaLabelledBy="heading" />
      </>
    );
    expect(screen.getByRole('progressbar', { name: 'Neural sync' })).toBeInTheDocument();
  });
});
