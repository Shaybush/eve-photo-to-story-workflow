'use client';

import { forwardRef, type ComponentProps } from 'react';

import { cn } from "./lib/utils";

type InputProps = ComponentProps<'input'> & {
  error?: string;
};

const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, type, error, ...props }, ref) => {

    return (
      <>
        <input
          type={type}
          className={cn(
            'flex text-black h-10 w-full rounded-lg border border-input px-3 py-2 text-base file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary disabled:cursor-not-allowed disabled:opacity-50 md:text-sm',
            className,
            error && 'border-red-600'
          )}
          ref={ref}
          {...props}
        />
        {error && <span className="text-xs text-red-600">{error}</span>}
      </>
    );
  }
);
Input.displayName = 'Input';

export { Input };
