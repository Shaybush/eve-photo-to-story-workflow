'use client';

import { forwardRef, useState, type ComponentProps } from 'react';
import { Eye, EyeOff, CheckCircle2, XCircle } from 'lucide-react';
import { cn } from "./lib/utils";
import { AnimatePresence, motion } from 'framer-motion';
import { Input } from './input';

const PASSWORD_REGEX =
  /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%?&])[A-Za-z\d@$!%?&]{8,32}$/;

type PasswordInputProps = Omit<
  ComponentProps<typeof Input>,
  'type' | 'onChange'
> & {
  value: string;
  onChange: (value: string) => void;
	showValidationError?: boolean;
};

export const PasswordInput = forwardRef<HTMLInputElement, PasswordInputProps>(
  ({ value, onChange, error, placeholder = 'Password', className, showValidationError = true, ...props }, ref) => {
    const [show, setShow] = useState(false);
    const [touched, setTouched] = useState(false);

    const isValid = PASSWORD_REGEX.test(value);

    const requirements = [
      { label: '8–32 characters', test: value?.length >= 8 && value?.length <= 32 },
      { label: 'At least one uppercase', test: /[A-Z]/.test(value) },
      { label: 'At least one lowercase', test: /[a-z]/.test(value) },
      { label: 'At least one number', test: /\d/.test(value) },
      { label: 'At least one special (@$!%?&)', test: /[@$!%?&]/.test(value) },
    ];

    return (
      <div className="space-y-2">
        <div className="relative">
          <Input
            ref={ref}
            type={show ? 'text' : 'password'}
            value={value}
            placeholder={placeholder}
            className={cn(className, (touched && !isValid) || error && 'border-red-600')}
            onChange={(e) => onChange(e.target.value)}
            onBlur={() => setTouched(true)}
            {...props}
          />

          <button
            type="button"
            tabIndex={-1}
            onClick={() => setShow((s) => !s)}
            className="absolute inset-y-0 right-3 flex items-center text-gray-500"
          >
            {show ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        </div>

        {((error && !showValidationError) || (error && !touched)) && <p className="mt-2 text-xs text-red-600">{error}</p>}

        {showValidationError && !isValid && <AnimatePresence>
          {touched && (
            <motion.ul
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              className="space-y-1 text-xs"
            >
              {requirements.map((req) => (
                <li
                  key={req.label}
                  className={cn(
                    'flex items-center gap-2',
                    req.test ? 'text-green-600' : 'text-red-500'
                  )}
                >
                  {req.test ? (
                    <CheckCircle2 size={14} />
                  ) : (
                    <XCircle size={14} />
                  )}
                  {req.label}
                </li>
              ))}
            </motion.ul>
          )}
        </AnimatePresence>}
      </div>
    );
  }
);

PasswordInput.displayName = 'PasswordInput';
