import type { ComponentProps } from 'react';

type ButtonVariant = 'primary' | 'gray' | 'outline';
type ButtonSize = 'sm' | 'md' | 'lg';

interface ButtonStyleProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  hover?: boolean;
}

const VARIANT_STYLE: Record<ButtonVariant, string> = {
  primary: 'bg-primary text-white',
  gray: 'bg-light-gray text-text-secondary',
  outline: 'border border-text-subtitle text-text-subtitle',
};

const VARIANT_HOVER_STYLE: Record<ButtonVariant, string> = {
  primary: 'hover:bg-primary/90',
  gray: 'hover:bg-gray',
  outline: 'hover:bg-light-gray',
};

const SIZE_STYLE: Record<ButtonSize, string> = {
  sm: 'px-2.5 py-[5px] text-body2 leading-6',
  md: 'h-9 px-4 text-body2',
  lg: 'h-12 px-5 text-caption',
};

function buttonStyles({
  variant = 'primary',
  size = 'lg',
  hover = true,
  className = '',
}: ButtonStyleProps & { className?: string }) {
  const hoverStyle = hover ? `cursor-pointer transition-colors ${VARIANT_HOVER_STYLE[variant]}` : '';
  return `inline-flex items-center justify-center whitespace-nowrap rounded-lg ${VARIANT_STYLE[variant]} ${SIZE_STYLE[size]} ${hoverStyle} ${className}`;
}

function Button({
  variant,
  size,
  hover,
  className,
  type = 'button',
  disabled,
  ...props
}: ComponentProps<'button'> & ButtonStyleProps) {
  const isHoverable = hover !== false && !disabled;
  const disabledStyle = disabled ? 'cursor-not-allowed' : '';

  return (
    <button
      type={type}
      disabled={disabled}
      className={`${buttonStyles({ variant, size, hover: isHoverable, className })} ${disabledStyle}`}
      {...props}
    />
  );
}

export function ButtonLink({ variant, size, hover, className, ...props }: ComponentProps<'a'> & ButtonStyleProps) {
  return <a className={buttonStyles({ variant, size, hover, className })} {...props} />;
}

export default Button;
