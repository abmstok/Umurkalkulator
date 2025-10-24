
import React from 'react';

interface DateInputProps {
    label: string;
    value: string;
    onChange: (value: string) => void;
    placeholder: string;
}

export const DateInput: React.FC<DateInputProps> = ({ label, value, onChange, placeholder }) => {
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const val = e.target.value.replace(/[^0-9]/g, '');
        onChange(val);
    };

    return (
        <div className="flex flex-col">
            <label htmlFor={label.toLowerCase()} className="mb-2 font-semibold text-gray-400">
                {label}
            </label>
            <input
                id={label.toLowerCase()}
                type="text"
                inputMode="numeric"
                value={value}
                onChange={handleChange}
                placeholder={placeholder}
                className="w-full h-12 px-4 bg-gray-800 border-2 border-gray-700 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 focus:ring-0 transition-colors"
            />
        </div>
    );
};
