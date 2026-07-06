import React from 'react';

type IconSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl';

interface IconProps {
  src: string | React.ComponentType<React.SVGProps<SVGSVGElement>>;
  size?: IconSize;
  className?: string;
  onClick?: () => void;
}

const sizeMap: Record<IconSize, string> = {
  xs: 'w-3 h-3',
  sm: 'w-4 h-4',
  md: 'w-5 h-5',
  lg: 'w-6 h-6',
  xl: 'w-8 h-8',
  '2xl': 'w-10 h-10',
};

const Icon = ({
  src,
  size = 'md',
  className = '',
  onClick,
}:IconProps) => {
  const sizeClass = sizeMap[size];
  const baseClasses = 'inline-block flex-shrink-0';
  const interactiveClasses = onClick ? 'cursor-pointer' : '';
  const combinedClasses = `${baseClasses} ${sizeClass} ${interactiveClasses} ${className}`.trim();

  if (typeof src === 'function') {
    const SvgComponent = src;
    return <SvgComponent className={combinedClasses} onClick={onClick} />;
  }

  return (
    <img
      src={src}
      className={combinedClasses}
      onClick={onClick}
      draggable={false}
    />
  );
};

export default Icon;