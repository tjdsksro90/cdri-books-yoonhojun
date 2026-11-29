import type { ComponentProps } from 'react';

type ButtonVariant = 'primary' | 'gray' | 'outline';
type ButtonSize = 'sm' | 'md' | 'lg';

interface ButtonStyleProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
}

const VARIANT_STYLE: Record<ButtonVariant, string> = {
  primary: 'bg-primary text-white',
  gray: 'bg-light-gray text-text-secondary',
  outline: 'border border-text-subtitle text-text-subtitle',
};

const SIZE_STYLE: Record<ButtonSize, string> = {
  sm: 'px-2.5 py-[5px] text-body2 leading-6',
  md: 'h-9 px-4 text-body2',
  lg: 'h-12 px-5 text-caption',
};

function buttonStyles({ variant = 'primary', size = 'lg', className = '' }: ButtonStyleProps & { className?: string }) {
  return `inline-flex items-center justify-center whitespace-nowrap rounded-lg ${VARIANT_STYLE[variant]} ${SIZE_STYLE[size]} ${className}`;
}

function Button({ variant, size, className, type = 'button', ...props }: ComponentProps<'button'> & ButtonStyleProps) {
  return <button type={type} className={buttonStyles({ variant, size, className })} {...props} />;
}

export function ButtonLink({ variant, size, className, ...props }: ComponentProps<'a'> & ButtonStyleProps) {
  return <a className={buttonStyles({ variant, size, className })} {...props} />;
}

export default Button;
