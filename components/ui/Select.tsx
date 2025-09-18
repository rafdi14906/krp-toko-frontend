import React from 'react';
import { FiChevronDown } from 'react-icons/fi';

export interface SelectOption {
  label: string | number
  value: string | number
}

export interface SelectProps {
  options: SelectOption[]
  value: string | number
  onChange: (value: string | number) => void
  placeholder?: string
  disabled?: boolean
  className?: string
}

const Select: React.FC<SelectProps> = ({
  options,
  value,
  onChange,
  placeholder = 'Select an option',
  disabled = false,
  className = '',
  ...props
}: SelectProps) => {
  return (
    <div className="relative w-full">
      <select
        {...props}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        disabled={disabled}
        className={`${className} cursor-pointer w-full px-2 pr-10 py-2 bg-gray-800 border border-gray-700 text-gray-100 rounded-md appearance-none focus:ring-2 focus:ring-[#00a0e9] focus:border-[#00a0e9] text-gray-100`}
      >
        <option value="">{placeholder}</option>
        {options?.map((option, index) => (
          <option
            key={index}
            value={option.value}
            className="px-2"
          >
            {option.label}
          </option>
        ))}
      </select>
      <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3 text-gray-400">
        <FiChevronDown className="w-5 h-5" />
      </div>
    </div>
  );
};

export default Select;