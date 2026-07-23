import React, { forwardRef } from 'react';

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helperText?: string;
  containerClassName?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(({
  label,
  error,
  helperText,
  containerClassName = '',
  className = '',
  type = 'text',
  id,
  ...props
}, ref) => {
  const inputId = id || Math.random().toString(36).substring(2, 9);
  
  return (
    <div className={`flex flex-col gap-1.5 ${containerClassName}`}>
      {label && (
        <label htmlFor={inputId} className="text-xs font-semibold text-gray-400">
          {label}
        </label>
      )}
      <input
        ref={ref}
        id={inputId}
        type={type}
        className={`w-full bg-[#0d0d11]/80 border ${
          error ? 'border-rose-500/50 focus:ring-rose-500/20' : 'border-white/5 focus:border-purple-500/40 focus:ring-purple-500/10'
        } hover:border-white/10 rounded-xl px-3.5 py-2 text-sm text-gray-200 placeholder:text-gray-600 focus:outline-none focus:ring-2 transition-all duration-200 ${className}`}
        {...props}
      />
      {error ? (
        <p className="text-xs text-rose-400 font-medium mt-0.5">{error}</p>
      ) : helperText ? (
        <p className="text-xs text-gray-500 mt-0.5">{helperText}</p>
      ) : null}
    </div>
  );
});

Input.displayName = 'Input';

export interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  error?: string;
  helperText?: string;
  options: { value: string; label: string }[];
  containerClassName?: string;
}

export const Select = forwardRef<HTMLSelectElement, SelectProps>(({
  label,
  error,
  helperText,
  options,
  containerClassName = '',
  className = '',
  id,
  ...props
}, ref) => {
  const selectId = id || Math.random().toString(36).substring(2, 9);
  
  return (
    <div className={`flex flex-col gap-1.5 ${containerClassName}`}>
      {label && (
        <label htmlFor={selectId} className="text-xs font-semibold text-gray-400">
          {label}
        </label>
      )}
      <div className="relative">
        <select
          ref={ref}
          id={selectId}
          className={`w-full bg-[#0d0d11]/80 border ${
            error ? 'border-rose-500/50 focus:ring-rose-500/20' : 'border-white/5 focus:border-purple-500/40 focus:ring-purple-500/10'
          } hover:border-white/10 rounded-xl px-3.5 py-2 text-sm text-gray-200 focus:outline-none focus:ring-2 transition-all duration-200 appearance-none cursor-pointer ${className}`}
          {...props}
        >
          {options.map((opt) => (
            <option key={opt.value} value={opt.value} className="bg-[#121217] text-gray-300">
              {opt.label}
            </option>
          ))}
        </select>
        <div className="absolute inset-y-0 right-3.5 flex items-center pointer-events-none text-gray-500 text-xs">
          ▼
        </div>
      </div>
      {error ? (
        <p className="text-xs text-rose-400 font-medium mt-0.5">{error}</p>
      ) : helperText ? (
        <p className="text-xs text-gray-500 mt-0.5">{helperText}</p>
      ) : null}
    </div>
  );
});

Select.displayName = 'Select';

export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
  helperText?: string;
  containerClassName?: string;
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(({
  label,
  error,
  helperText,
  containerClassName = '',
  className = '',
  id,
  ...props
}, ref) => {
  const areaId = id || Math.random().toString(36).substring(2, 9);
  
  return (
    <div className={`flex flex-col gap-1.5 ${containerClassName}`}>
      {label && (
        <label htmlFor={areaId} className="text-xs font-semibold text-gray-400">
          {label}
        </label>
      )}
      <textarea
        ref={ref}
        id={areaId}
        className={`w-full min-h-[100px] bg-[#0d0d11]/80 border ${
          error ? 'border-rose-500/50 focus:ring-rose-500/20' : 'border-white/5 focus:border-purple-500/40 focus:ring-purple-500/10'
        } hover:border-white/10 rounded-xl px-3.5 py-2 text-sm text-gray-200 placeholder:text-gray-600 focus:outline-none focus:ring-2 transition-all duration-200 resize-y ${className}`}
        {...props}
      />
      {error ? (
        <p className="text-xs text-rose-400 font-medium mt-0.5">{error}</p>
      ) : helperText ? (
        <p className="text-xs text-gray-500 mt-0.5">{helperText}</p>
      ) : null}
    </div>
  );
});

Textarea.displayName = 'Textarea';
