import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  rightElement?: React.ReactNode;
}

export const Input: React.FC<InputProps> = ({ label, error, rightElement, className = '', ...props }) => {
  return (
    <div className="flex flex-col gap-1.5 w-full">
      {label && <label className="text-xs font-semibold uppercase tracking-wider text-brand-500 ml-1">{label}</label>}
      <div className="relative">
        <input 
          className={`w-full p-3 bg-white border ${error ? 'border-red-500' : 'border-brand-200'} rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-900/20 focus:border-brand-900 transition-all text-brand-900 placeholder:text-brand-300 ${className}`}
          {...props}
        />
        {rightElement && (
          <div className="absolute right-3 top-1/2 -translate-y-1/2 text-brand-400">
            {rightElement}
          </div>
        )}
      </div>
      {error && <p className="text-red-500 text-xs ml-1">{error}</p>}
    </div>
  );
};