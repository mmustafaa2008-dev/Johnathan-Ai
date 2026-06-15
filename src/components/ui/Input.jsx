import React from 'react';

const Input = ({ label, type = 'text', placeholder, className = '', ...props }) => {
  return (
    <div className={`flex flex-col gap-2 ${className}`}>
      {label && <label className="text-xs font-black text-primary uppercase tracking-widest">{label}</label>}
      <input
        type={type}
        placeholder={placeholder}
        className="px-4 py-4 bg-white border border-gray-100 focus:border-secondary focus:outline-none transition-all rounded-sm text-primary font-medium text-sm placeholder:text-gray-400 shadow-sm focus:shadow-md"
        {...props}
      />
    </div>
  );
};

export const TextArea = ({ label, placeholder, className = '', ...props }) => {
  return (
    <div className={`flex flex-col gap-2 ${className}`}>
      {label && <label className="text-xs font-black text-primary uppercase tracking-widest">{label}</label>}
      <textarea
        placeholder={placeholder}
        rows={4}
        className="px-4 py-4 bg-white border border-gray-100 focus:border-secondary focus:outline-none transition-all rounded-sm text-primary font-medium text-sm placeholder:text-gray-400 shadow-sm focus:shadow-md resize-none"
        {...props}
      />
    </div>
  );
};

export default Input;
