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
  disabled = false,
  className = '',
}: ButtonStyleProps & { className?: string; disabled?: boolean }) {
  const isHoverable = hover && !disabled;
  const cursorStyle = disabled ? 'cursor-not-allowed' : isHoverable ? 'cursor-pointer' : 'cursor-default';
  const hoverStyle = isHoverable ? `transition-colors ${VARIANT_HOVER_STYLE[variant]}` : '';
  return `inline-flex items-center justify-center whitespace-nowrap rounded-lg ${VARIANT_STYLE[variant]} ${SIZE_STYLE[size]} ${cursorStyle} ${hoverStyle} ${className}`;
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
  return (
    <button
      type={type}
      disabled={disabled}
      className={buttonStyles({ variant, size, hover, disabled, className })}
      {...props}
    />
  );
}

export function ButtonLink({ variant, size, hover, className, ...props }: ComponentProps<'a'> & ButtonStyleProps) {
  return <a className={buttonStyles({ variant, size, hover, className })} {...props} />;
}

export default Button;
