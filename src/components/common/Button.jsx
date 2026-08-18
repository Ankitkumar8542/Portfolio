import { forwardRef } from 'react';

const VARIANTS = {
  primary: 'bg-accent-green text-[#08130c] hover:brightness-110 border-transparent',
  secondary: 'bg-transparent text-text-primary border-border hover:border-accent-green/60',
  ghost: 'bg-transparent text-text-secondary border-transparent hover:text-text-primary',
};

export const Button = forwardRef(function Button(
  { as: Component = 'button', variant = 'primary', className = '', children, ...props },
  ref
) {
  return (
    <Component
      ref={ref}
      className={`inline-flex items-center justify-center gap-2 rounded-md border px-5 py-2.5 text-sm font-semibold transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-accent-green disabled:cursor-not-allowed disabled:opacity-50 ${VARIANTS[variant]} ${className}`}
      {...props}
    >
      {children}
    </Component>
  );
});
