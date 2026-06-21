'use client';

import { cn } from "./lib/utils";
import PhoneInput from 'react-phone-input-2';
import 'react-phone-input-2/lib/style.css';

export type CountryData = {
  countryCode: string;
  dialCode: string;
  name: string;
};

type PhoneInputProps = {
  preferredCountry?: string;
  value?: string;
  onChange?: (value: string, data: CountryData) => void;
  inputClassName?: string;
  buttonClassName?: string;
  dropdownClassName?: string;
  error?: string;
};

export const PhoneNumberInput = ({
  preferredCountry,
  value,
  onChange,
  inputClassName,
  buttonClassName,
  dropdownClassName,
  error,
}: PhoneInputProps) => {
  return (
    <>
      <PhoneInput
        country={preferredCountry || 'us'}
        value={value}
        onChange={onChange}
        containerClass={cn("!w-full border rounded-lg h-10", error && '!border-red-600')}
        inputClass={cn(
          '!w-full !py-3 !px-14 text-black !border-none focus:!ring-0 focus:!outline-none',
          inputClassName      
        )}
        buttonClass={cn('!bg-gray-100', buttonClassName, error && '!border-r-red-600')}
        dropdownClass={cn('!bg-white !text-gray-700 !shadow-lg !z-[9999]', dropdownClassName)}
        dropdownStyle={{ position: 'absolute' }}
      />

      {error && <p className="text-xs text-red-600">{error}</p>}
    </>
  );
};
