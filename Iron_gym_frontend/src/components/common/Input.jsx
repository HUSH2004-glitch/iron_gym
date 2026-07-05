import React from 'react';

const Input = React.forwardRef(({ 
  label, 
  error, 
  className = '', 
  id,
  ...props 
}, ref) => {
  const inputId = id || Math.random().toString(36).substring(7);

  return (
    <div className={`form-group ${className}`}>
      {label && <label htmlFor={inputId} className="form-label">{label}</label>}
      <input 
        id={inputId}
        ref={ref}
        className="w-full"
        style={{ width: '100%', borderColor: error ? 'var(--status-error)' : undefined }}
        {...props} 
      />
      {error && <span className="form-error">{error}</span>}
    </div>
  );
});

Input.displayName = 'Input';

export default Input;
