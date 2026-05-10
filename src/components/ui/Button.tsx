import React from 'react';
import { Loader2 } from 'lucide-react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  isLoading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'primary',
  size = 'md',
  isLoading = false,
  leftIcon,
  rightIcon,
  className = '',
  disabled,
  ...props
}) => {
  const variantClass = variant === 'primary' ? 'btn-primary' : 'btn-secondary';
  const sizeStyle = size === 'lg' ? { padding: '14px 28px', fontSize: '1.1rem' } : 
                    size === 'sm' ? { padding: '8px 16px', fontSize: '0.875rem' } : {};

  
  return (
    <button
      className={`btn ${variantClass} ${className}`}
      disabled={disabled || isLoading}
      style={{ ...sizeStyle, ...props.style }}
      {...props}
    >

      {isLoading ? (
        <Loader2 className="animate-spin w-5 h-5" />
      ) : (
        <>
          {leftIcon}
          {children}
          {rightIcon}
        </>
      )}
    </button>
  );
};
