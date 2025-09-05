import React from 'react';
import { getButtonClassName } from './utils';

export type ButtonVariant = 'primary' | 'secondary' | 'control' | 'file-upload';
export type ButtonSize = 'sm' | 'md' | 'lg';
export type ButtonIcon = 'undo' | 'redo' | 'submit' | 'submitting' | 'file' | 'sample' | 'none';

interface ButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  disabled?: boolean;
  variant?: ButtonVariant;
  size?: ButtonSize;
  icon?: ButtonIcon;
  className?: string;
  title?: string;
  type?: 'button' | 'submit' | 'reset';
}

const Button: React.FC<ButtonProps> = ({
  children,
  onClick,
  disabled = false,
  variant = 'primary',
  size = 'md',
  icon = 'none',
  className = '',
  title,
  type = 'button'
}) => {
  const baseClasses = 'font-medium transition-all duration-200 transform hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-offset-2';
  const variantClasses = getButtonClassName(variant);
  const sizeClasses = getSizeClasses(size);
  
  const combinedClasses = `${baseClasses} ${variantClasses} ${sizeClasses} ${className}`.trim();
  const iconElement = getIconElement(icon);

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={combinedClasses}
      title={title}
    >
      {icon !== 'none' ? (
        <span className="flex items-center justify-center space-x-1.5">
          <span className="text-lg group-hover:scale-110 transition-transform">
            {iconElement}
          </span>
          <span>{children}</span>
        </span>
      ) : (
        children
      )}
    </button>
  );
};

const getSizeClasses = (size: ButtonSize): string => {
  switch (size) {
    case 'sm':
      return 'px-3 py-1.5 text-sm';
    case 'md':
      return 'px-4 py-2 text-sm';
    case 'lg':
      return 'px-6 py-3 text-base';
    default:
      return 'px-4 py-2 text-sm';
  }
};

const getIconElement = (icon: ButtonIcon): string => {
  switch (icon) {
    case 'undo':
      return '↩️';
    case 'redo':
      return '↪️';
    case 'submit':
      return '💾';
    case 'submitting':
      return '⏳';
    case 'file':
      return '📁';
    case 'sample':
      return '📄';
    case 'none':
    default:
      return '';
  }
};

export default Button;
