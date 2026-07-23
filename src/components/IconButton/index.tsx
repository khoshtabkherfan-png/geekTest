import Icon from '@/components/Icon';
import React from 'react';

type ButtonSize = 'sm' | 'md' | 'lg';

interface IconButtonProps {
  label: string;
  icon?: string | React.ComponentType<React.SVGProps<SVGSVGElement>>;
  onClick?: () => void;
  iconSize?: ButtonSize;
  disabled?: boolean;
  className?: string;
}

const sizeStyles: Record<
  ButtonSize,
  { button: string; icon: 'xs' | 'sm' | 'md' | 'lg' }
> = {
  sm: { button: 'px-3 py-1.5 text-sm', icon: 'sm' },
  md: { button: 'px-4 py-2 text-base', icon: 'md' },
  lg: { button: 'px-5 py-3 text-lg', icon: 'lg' },
};

const IconButton = ({
  label = 'تست',
  icon,
  onClick,
  iconSize = 'md',
  disabled = false,
  className = '',
}: IconButtonProps) => {
  const sizeClass = sizeStyles[iconSize];

  const disabledClasses = disabled
    ? 'opacity-50 cursor-not-allowed'
    : 'cursor-pointer';

  const buttonClasses =
    `  ${sizeClass.button} ${disabledClasses} ${className}`.trim();

  const handleClick = () => {
    if (!disabled && onClick) {
      onClick();
    }
  };

  return (
    <button
      className={`flex justify-between ${buttonClasses}`}
      onClick={handleClick}
      disabled={disabled}
      type="button"
    >
      <span className="flex items-center justify-center">{label}</span>
      {icon && <Icon src={icon} size={sizeClass.icon} />}
    </button>
  );
};

export default IconButton;
