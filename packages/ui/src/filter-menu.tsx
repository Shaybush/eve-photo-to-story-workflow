'use client';

import { type ReactNode } from 'react';
import * as Popover from '@radix-ui/react-popover';
import { X } from 'lucide-react';
import { cn } from "./lib/utils";

interface FilterMenuProps {
  trigger?: ReactNode;
  title?: string;
  children: ReactNode;
  align?: 'start' | 'end' | 'center';
  side?: 'top' | 'right' | 'bottom' | 'left';
  className?: string;
}

export const FilterMenu = ({
  trigger,
  title = 'Filters',
  children,
  align = 'end',
  side = 'bottom',
  className,
}: FilterMenuProps) => {
  return (
    <Popover.Root>
      <Popover.Trigger asChild>
        {trigger ?? (
          <button
            className="inline-flex items-center justify-center rounded-md border px-3 py-2 hover:bg-gray-100 text-gray-700"
            aria-label="Open filters"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2}
              stroke="currentColor"
              className="w-5 h-5"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 4h18M6 12h12m-9 8h6" />
            </svg>
          </button>
        )}
      </Popover.Trigger>

      <Popover.Portal>
        <Popover.Content
          side={side}
          align={align}
          sideOffset={8}
          className={cn(
            'z-50 w-64 rounded-xl border bg-white p-3 shadow-md animate-in fade-in slide-in-from-top-2',
            className,
          )}
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-gray-800">{title}</span>
            <Popover.Close asChild>
              <button className="rounded p-1 hover:bg-gray-100">
                <X className="w-4 h-4" />
              </button>
            </Popover.Close>
          </div>

          <div className="flex flex-col gap-2">{children}</div>

          <Popover.Arrow className="fill-white stroke-gray-200" />
        </Popover.Content>
      </Popover.Portal>
    </Popover.Root>
  );
};
