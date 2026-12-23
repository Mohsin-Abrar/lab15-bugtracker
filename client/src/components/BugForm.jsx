import { useState } from 'react';
import { SEVERITIES, STATUSES } from '../constants';

const blank = { title: '', description: '', severity: 'medium', status: 'open', assignee: '', sprint: 1 };

function Field({ name, label, error, children }) {
  return (
    <div className="field">
      <label htmlFor={name}>{label}</label>
      {children}
      {error && <span className="error" role="alert">{error}</span>}
    </div>
  );
}

/** Used for both creating and editing. Validation is done by the server. */
export default function BugForm({ initial = blank, submitLabel, onSubmit }) {
  const [values, setValues] = useState({ ...blank, ...initial });
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(null);
  const errors = error?.fieldErrors ?? {};

  const bind = (name) => ({
    id: name,
    name,
    value: values[name],
    'aria-invalid': Boolean(errors[name]),
    onChange: (e) => setValues((v) => ({ ...v, [name]: e.target.value })),
  });

  async function handleSubmit(event) {
    event.preventDefault();
    setSaving(true);
    setError(null);
    try {
      await onSubmit({ ...values, sprint: Number(values.sprint) });
    } catch (err) {
      setError(err);
      setSaving(false);
    }
  }

  return (
    <form className="form" onSubmit={handleSubmit} noValidate>
      <Field name="title" label="Title" error={errors.title}>
        <input {...bind('title')} />
      </Field>
      <Field name="description" label="Description" error={errors.description}>
        <textarea rows="4" {...bind('description')} />
      </Field>
      <Field name="severity" label="Severity" error={errors.severity}>
        <select {...bind('severity')}>
          {SEVERITIES.map((s) => <option key={s} value={s}>{s}</option>)}
        </select>
      </Field>
      <Field name="status" label="Status" error={errors.status}>
        <select {...bind('status')}>
          {STATUSES.map((s) => <option key={s.key} value={s.key}>{s.label}</option>)}
        </select>
      </Field>
      <Field name="assignee" label="Assignee" error={errors.assignee}>
        <input {...bind('assignee')} />
      </Field>
      <Field name="sprint" label="Sprint" error={errors.sprint}>
        <input type="number" min="1" max="52" {...bind('sprint')} />
      </Field>
      {error && !Object.keys(errors).length && <p className="error" role="alert">{error.message}</p>}
      <button type="submit" className="btn primary" disabled={saving}>
        {saving ? 'Saving…' : submitLabel}
      </button>
    </form>
  );
}
