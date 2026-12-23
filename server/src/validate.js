import { SEVERITIES, STATUSES } from './constants.js';

const isText = (value, max) => typeof value === 'string' && value.trim().length <= max;

const rules = {
  title: {
    check: (v) => isText(v, 100) && v.trim().length >= 5,
    message: 'Title must be 5-100 characters',
  },
  description: {
    check: (v) => isText(v, 500),
    message: 'Description must be text of at most 500 characters',
  },
  severity: {
    check: (v) => SEVERITIES.includes(v),
    message: `Severity must be one of: ${SEVERITIES.join(', ')}`,
  },
  status: {
    check: (v) => STATUSES.includes(v),
    message: `Status must be one of: ${STATUSES.join(', ')}`,
  },
  assignee: {
    check: (v) => isText(v, 50),
    message: 'Assignee must be text of at most 50 characters',
  },
  sprint: {
    check: (v) => Number.isInteger(v) && v >= 1 && v <= 52,
    message: 'Sprint must be a whole number from 1 to 52',
  },
};

const defaults = { description: '', severity: 'medium', status: 'open', assignee: '', sprint: 1 };

// Fields that must be present for each kind of request
const required = {
  create: ['title'],
  replace: ['title', 'severity', 'status', 'sprint'],
  patch: [],
};

/** mode: 'create' (POST), 'replace' (PUT) or 'patch' (PATCH). */
export function validateBug(body, mode) {
  const input = body && typeof body === 'object' && !Array.isArray(body) ? body : {};
  const errors = {};
  const value = mode === 'patch' ? {} : { ...defaults };

  for (const [field, { check, message }] of Object.entries(rules)) {
    const raw = input[field];
    if (raw === undefined && !required[mode].includes(field)) continue;
    if (!check(raw)) errors[field] = message;
    else value[field] = typeof raw === 'string' ? raw.trim() : raw;
  }

  if (mode === 'patch' && !Object.keys(errors).length && !Object.keys(value).length) {
    errors.body = 'Send at least one field to change';
  }
  return { errors, value };
}
