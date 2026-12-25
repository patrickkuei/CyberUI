import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import Toggle from './Toggle';

describe('Toggle Component', () => {
  it('renders with label', () => {
    render(<Toggle label="Cybernetic Link" />);
    expect(screen.getByText('Cybernetic Link')).toBeInTheDocument();
  });

  it('handles change events', () => {
    const handleChange = vi.fn();
    render(<Toggle label="System Power" onChange={handleChange} />);
    
    const input = screen.getByRole('checkbox');
    fireEvent.click(input);
    
    expect(handleChange).toHaveBeenCalledWith(true);
  });

  it('respects the checked prop', () => {
    render(<Toggle label="Status" checked={true} readOnly />);
    const input = screen.getByRole('checkbox') as HTMLInputElement;
    expect(input.checked).toBe(true);
  });

  it('can be disabled', () => {
    const handleChange = vi.fn();
    render(<Toggle label="Locked" disabled onChange={handleChange} />);
    
    const input = screen.getByRole('checkbox');
    expect(input).toBeDisabled();
    
    fireEvent.click(input);
    expect(handleChange).not.toHaveBeenCalled();
  });

  it('applies custom className', () => {
    const { container } = render(<Toggle label="Test" className="custom-glitch" />);
    expect(container.firstChild).toHaveClass('custom-glitch');
  });
});

describe('Toggle accessible name (#120)', () => {
  it('is named by its label when no id is passed', () => {
    render(<Toggle label="Enable Notifications" checked={false} onChange={() => {}} />);
    expect(screen.getByRole('checkbox', { name: 'Enable Notifications' })).toBeInTheDocument();
  });

  it('gives each toggle its own id, so two labels do not cross', () => {
    const onFirst = vi.fn();
    const onSecond = vi.fn();
    render(
      <>
        <Toggle label="Shields" onChange={onFirst} />
        <Toggle label="Cloak" onChange={onSecond} />
      </>
    );
    fireEvent.click(screen.getByText('Cloak'));
    expect(onSecond).toHaveBeenCalledWith(true);
    expect(onFirst).not.toHaveBeenCalled();
  });

  it('keeps an id passed by the consumer', () => {
    render(<Toggle id="night" label="Night Mode" />);
    expect(screen.getByRole('checkbox', { name: 'Night Mode' })).toHaveAttribute('id', 'night');
  });
});

describe('Toggle keyboard focus (#126)', () => {
  it.each([
    ['primary', 'peer-focus:ring-primary'],
    ['secondary', 'peer-focus:ring-accent'],
    ['accent', 'peer-focus:ring-secondary'],
  ] as const)('draws a 2px ring on the %s track, in a colour the checked track lacks', (variant, ring) => {
    const { container } = render(<Toggle label="Shields" variant={variant} />);
    const track = container.querySelector('input.peer')!.nextElementSibling;
    expect(track).toHaveClass('peer-focus-visible:ring-2', ring);
  });
});

describe('Toggle reduced motion', () => {
  it('moves the knob without sliding under prefers-reduced-motion', () => {
    const { container } = render(<Toggle label="Stealth Mode" />);
    const track = container.querySelector('input.peer')!.nextElementSibling as HTMLElement;
    expect(track.className).toContain('motion-reduce:after:transition-none');
  });
});

describe('Toggle knob position (#135)', () => {
  it('positions the knob against the track, not the label', () => {
    const { container } = render(<Toggle label="Shields" />);
    const track = container.querySelector('input.peer')!.nextElementSibling!;
    expect(track).toHaveClass('relative');
    expect(track.parentElement).not.toHaveClass('relative');
  });
});
