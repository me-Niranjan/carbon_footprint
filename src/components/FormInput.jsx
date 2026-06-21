import React from 'react';
import { escapeHtml } from '../utils/security';

const FormInput = ({ label, id, type = 'number', value, onChange, min = 0, step = "any", helperText }) => {
  return (
    <div className="input-group">
      <label htmlFor={id}>{label}</label>
      <input
        type={type}
        id={id}
        name={id}
        value={escapeHtml(value)}
        onChange={onChange}
        min={min}
        step={step}
        aria-describedby={helperText ? `${id}-help` : undefined}
      />
      {helperText && (
        <small id={`${id}-help`} style={{ color: 'var(--color-text-light)', marginTop: '0.25rem' }}>
          {helperText}
        </small>
      )}
    </div>
  );
};

export default FormInput;
