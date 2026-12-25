import React, { useId } from 'react';
import type { ResponsiveValue } from '../utils/responsive';
import { getResponsiveClasses } from '../utils/responsive';
import { cn } from '../utils/cn';

/**
 * A toggle switch component.
 *
 * @example
 * // Basic toggle
 * <Toggle
 *   label="Enable Notifications"
 *   checked={enabled}
 *   onChange={setEnabled}
 * />
 *
 * @example
 * // Large accent toggle
 * <Toggle
 *   checked={isActive}
 *   onChange={toggle}
 *   size="lg"
 *   variant="accent"
 * />
 */
export interface ToggleProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size' | 'onChange'> {
  /** Optional label text to display next to the toggle */
  label?: string;
  /**
   * Size of the toggle.
   * @default 'md'
   */
  size?: ResponsiveValue<'sm' | 'md' | 'lg'>;
  /**
   * Visual style variant.
   * @default 'primary'
   */
  variant?: 'primary' | 'secondary' | 'accent';
  /** Optional custom class name */
  className?: string;
  /** Whether the toggle is currently checked */
  checked?: boolean;
  /** Callback fired when the toggle state changes */
  onChange?: (checked: boolean) => void;
}

/**
 * A futuristic cyberpunk-themed toggle switch with neon glow and smooth transitions.
 * 
 * @example
 * <Toggle 
 *   label="Night Mode" 
 *   checked={isDark} 
 *   onChange={setIsDark} 
 * />
 */
const Toggle: React.FC<ToggleProps> = ({
  label,
  size = 'md',
  variant = 'primary',
  className = '',
  checked = false,
  onChange,
  disabled = false,
  id,
  ...props
}) => {
  // Without an id the visible label isn't tied to the input, which then has no name.
  const generatedId = useId();
  const inputId = id || generatedId;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (disabled) return;
    if (onChange) {
      onChange(e.target.checked);
    }
  };

  const getSizeClasses = (size: ResponsiveValue<'sm' | 'md' | 'lg'>): string => {
    const sizeMap = {
      sm: 'w-10 h-5 after:h-4 after:w-4',
      md: 'w-14 h-7 after:h-6 after:w-6',
      lg: 'w-16 h-8 after:h-7 after:w-7'
    };
    return getResponsiveClasses(size, sizeMap);
  };

  const getVariantClasses = (variant: string, disabled: boolean): string => {
    if (disabled) {
      return 'bg-gray-600 peer-checked:bg-gray-500 opacity-50 cursor-not-allowed';
    }

    // The ring takes a colour the checked track doesn't have, so it still shows when on.
    const variants = {
      primary: 'bg-gray-600 peer-checked:bg-linear-135/srgb peer-checked:from-accent peer-checked:from-10% peer-checked:to-secondary peer-checked:to-90% peer-focus:ring-primary',
      secondary: 'bg-gray-600 peer-checked:bg-secondary peer-focus:ring-accent',
      accent: 'bg-gray-600 peer-checked:bg-accent peer-focus:ring-secondary'
    };

    return variants[variant as keyof typeof variants] || variants.primary;
  };

  const toggleClasses = cn(
    'inline-flex items-center',
    disabled ? 'cursor-not-allowed opacity-50' : 'cursor-pointer'
  );

  const sliderClasses = cn(
    // The knob is positioned against the track, so sizing or padding the label can't move it out.
    'relative',
    getSizeClasses(size),
    getVariantClasses(variant, disabled),
    'peer-focus:outline-none peer-focus-visible:ring-2 rounded-full peer',
    'peer-checked:after:translate-x-full peer-checked:after:border-white',
    'after:content-[\'\'] after:absolute after:top-[2px] after:left-[2px]',
    'after:bg-white after:rounded-full after:transition-all motion-reduce:after:transition-none',
    'transition-colors duration-300'
  );

  const containerClasses = cn('flex items-center justify-between', label && 'space-x-3', className);

  return (
    <div className={containerClasses}>
      {label && (
        <label
          htmlFor={inputId}
          className={`text-default font-medium ${disabled ? 'text-muted opacity-50' : 'cursor-pointer'}`}
        >
          {label}
        </label>
      )}
      <label className={toggleClasses}>
        <input
          type="checkbox"
          className="sr-only peer"
          checked={checked}
          onChange={handleChange}
          disabled={disabled}
          id={inputId}
          {...props}
        />
        <div className={sliderClasses}></div>
      </label>
    </div>
  );
};

Toggle.displayName = "CyberUI.Toggle";

export default Toggle;
