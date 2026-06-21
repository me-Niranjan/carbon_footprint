import React from 'react';
import PropTypes from 'prop-types';
import { escapeHtml } from '../utils/security';

const FormInput = React.memo(({ label, id, type = 'number', value, onChange, min = 0, step = "any", helperText, options = [] }) => {
  return (
    <div className="input-group">
      <label htmlFor={id}>{label}</label>
      
      {type === 'select' ? (
        <select
          id={id}
          name={id}
          value={escapeHtml(value)}
          onChange={onChange}
          aria-describedby={helperText ? `${id}-help` : undefined}
        >
          {options.map(opt => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      ) : (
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
      )}
      
      {helperText && (
        <small id={`${id}-help`} style={{ color: 'var(--color-text-light)', marginTop: '0.25rem' }}>
          {helperText}
        </small>
      )}
    </div>
  );
});

FormInput.displayName = 'FormInput';

FormInput.propTypes = {
  label: PropTypes.string.isRequired,
  id: PropTypes.string.isRequired,
  type: PropTypes.string,
  value: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
  onChange: PropTypes.func.isRequired,
  min: PropTypes.number,
  step: PropTypes.string,
  helperText: PropTypes.string,
  options: PropTypes.arrayOf(
    PropTypes.shape({
      value: PropTypes.string.isRequired,
      label: PropTypes.string.isRequired,
    })
  )
};

export default FormInput;
