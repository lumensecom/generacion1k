import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg font-display font-bold tracking-tight transition-colors duration-150 disabled:pointer-events-none disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-purpleLight/50',
  {
    variants: {
      variant: {
        primary:
          'bg-gradient-to-b from-[#8B5CF6] to-[#6D28D9] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.28),0_0_0_1px_rgba(109,40,217,0.9),0_8px_20px_-8px_rgba(124,58,237,0.65)] hover:brightness-110',
        gold:
          'bg-brand-yellow text-black shadow-[inset_0_1px_0_rgba(255,255,255,0.35),0_1px_2px_rgba(0,0,0,0.4)] hover:bg-brand-yellowHover',
        ghost:
          'border border-border-strong text-white hover:border-brand-purpleLight/60 hover:bg-white/[0.03]',
        subtle: 'bg-bg-raised text-white border border-border hover:border-border-strong',
        danger: 'bg-brand-danger/15 text-brand-danger border border-brand-danger/40 hover:bg-brand-danger/25',
        link: 'text-brand-purpleLight underline-offset-4 hover:underline p-0 h-auto font-medium',
      },
      size: {
        default: 'h-12 px-6 text-sm',
        sm: 'h-10 px-4 text-xs',
        lg: 'h-14 px-8 text-base',
        icon: 'h-10 w-10',
      },
    },
    defaultVariants: { variant: 'primary', size: 'default' },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => (
    <button ref={ref} className={cn(buttonVariants({ variant, size }), className)} {...props} />
  )
);
Button.displayName = 'Button';

export { Button, buttonVariants };
