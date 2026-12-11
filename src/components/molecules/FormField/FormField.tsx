import type { InputHTMLAttributes, TextareaHTMLAttributes } from 'react';
import { Select } from '../Select/Select';
import styles from './FormField.module.css';

interface Base {
  id: string;
  label: string;
  /** Span both columns of the form grid. */
  full?: boolean;
  /** Validation message shown under the field. */
  error?: string;
}

type InputField = Base & { as?: 'input' } & InputHTMLAttributes<HTMLInputElement>;
type TextareaField = Base & { as: 'textarea' } & TextareaHTMLAttributes<HTMLTextAreaElement>;
type SelectField = Base & { as: 'select'; options: string[]; defaultValue?: string; name?: string; className?: string };

export type FormFieldProps = InputField | TextareaField | SelectField;

/** Label plus an underlined input, auto-growing textarea or styled dropdown. */
export function FormField(props: FormFieldProps) {
  // The public type keeps each variant's attributes precise; inside, treat them uniformly.
  const { as = 'input', id, label, full, error, className, options, ...rest } = props as Base & {
    as?: 'input' | 'textarea' | 'select';
    className?: string;
    options?: string[];
  } & Record<string, unknown>;

  const labelId = `${id}-label`;
  const errorId = `${id}-error`;
  const name = (rest.name as string | undefined) ?? id;
  const common = {
    ...rest,
    id,
    name,
    className: styles.control,
    'aria-invalid': error ? true : undefined,
    'aria-describedby': error ? errorId : undefined,
  };

  const control =
    as === 'select' ? (
      <Select id={id} name={name} options={options ?? []} defaultValue={rest.defaultValue as string | undefined} labelledBy={labelId} />
    ) : as === 'textarea' ? (
      <textarea {...common} />
    ) : (
      <input {...common} />
    );

  return (
    <div className={[styles.field, full && styles.full, error && styles.invalid, className].filter(Boolean).join(' ')}>
      <label id={labelId} htmlFor={id} className={styles.label}>
        {label}
      </label>
      {control}
      {error && (
        <p id={errorId} className={styles.error}>
          {error}
        </p>
      )}
    </div>
  );
}
