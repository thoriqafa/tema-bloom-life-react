import { useId } from 'react'

function Field({ label, hint, error, required, htmlFor, children }) {
  return (
    <div className="b-field">
      {label && (
        <label className="b-field__label" htmlFor={htmlFor}>
          {label}{required && <span aria-hidden="true"> *</span>}
        </label>
      )}
      {children}
      {error
        ? <span className="b-field__error" role="alert">{error}</span>
        : hint && <span className="b-field__hint">{hint}</span>}
    </div>
  )
}

/** Input with label, hint and error state. */
export function Input({ label, hint, error, required, id, ...props }) {
  const autoId = useId()
  const fieldId = id || autoId
  return (
    <Field label={label} hint={hint} error={error} required={required} htmlFor={fieldId}>
      <input id={fieldId} className="b-input" required={required} aria-invalid={error ? 'true' : undefined} {...props} />
    </Field>
  )
}

/** Select — options: [{ value, label }]. */
export function Select({ label, hint, error, required, id, options = [], placeholder, ...props }) {
  const autoId = useId()
  const fieldId = id || autoId
  return (
    <Field label={label} hint={hint} error={error} required={required} htmlFor={fieldId}>
      <select id={fieldId} className="b-select" required={required} aria-invalid={error ? 'true' : undefined} {...props}>
        {placeholder && <option value="">{placeholder}</option>}
        {options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
      </select>
    </Field>
  )
}

/** Textarea with label, hint and error state. */
export function Textarea({ label, hint, error, required, id, rows = 4, ...props }) {
  const autoId = useId()
  const fieldId = id || autoId
  return (
    <Field label={label} hint={hint} error={error} required={required} htmlFor={fieldId}>
      <textarea id={fieldId} className="b-textarea" rows={rows} required={required} aria-invalid={error ? 'true' : undefined} {...props} />
    </Field>
  )
}

/** Checkbox with visible label. */
export function Checkbox({ label, ...props }) {
  return (
    <label className="b-check">
      <input type="checkbox" {...props} />
      <span>{label}</span>
    </label>
  )
}

/** Switch (toggle) with visible label; uses native checkbox semantics. */
export function Switch({ label, ...props }) {
  return (
    <label className="b-check">
      <span className="b-switch">
        <input type="checkbox" role="switch" {...props} />
        <span className="b-switch__track" aria-hidden="true" />
      </span>
      <span>{label}</span>
    </label>
  )
}
