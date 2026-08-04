import type { InputHTMLAttributes, SelectHTMLAttributes, TextareaHTMLAttributes } from "react";

/**
 * Four primitives — TextInput, Textarea, Select, Checkbox — each rendering a
 * complete row: a real `<label>`, an "Optional" tag when asked for (doc line
 * 971: mark optional fields as optional, never mark required ones as required),
 * a hint, and an error wired through `aria-describedby` + `aria-invalid` so
 * assistive tech announces exactly what a sighted user sees.
 *
 * `text-[16px]` on every control is load-bearing, not a style choice — iOS
 * Safari zooms the viewport on focus for any input below 16px.
 */
const controlBase =
  "w-full rounded-[var(--radius-card-sm)] border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-3 font-body text-[16px] text-[var(--color-ink)] transition-colors duration-[var(--dur-fast)] placeholder:text-[var(--color-ink-muted)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-brand)] aria-invalid:border-[var(--color-danger)]";

function FieldChrome({
  id,
  label,
  optional,
  hint,
  error,
  children,
}: {
  id: string;
  label: string;
  optional?: boolean;
  hint?: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex items-baseline justify-between gap-3">
        <label htmlFor={id} className="font-heading text-[15px] font-bold text-[var(--color-ink)]">
          {label}
        </label>
        {optional && (
          <span className="font-body text-[13px] font-medium text-[var(--color-ink-muted)]">
            Optional
          </span>
        )}
      </div>
      {children}
      {hint && (
        <p id={`${id}-hint`} className="font-body text-[13px] font-medium text-[var(--color-ink-muted)]">
          {hint}
        </p>
      )}
      {error && (
        <p
          id={`${id}-error`}
          role="alert"
          className="font-body text-[13px] font-semibold text-[var(--color-danger)]"
        >
          {error}
        </p>
      )}
    </div>
  );
}

function describedBy(id: string, hint?: string, error?: string) {
  const ids = [hint && `${id}-hint`, error && `${id}-error`].filter(Boolean);
  return ids.length ? ids.join(" ") : undefined;
}

type BaseFieldProps = {
  id: string;
  label: string;
  optional?: boolean;
  hint?: string;
  error?: string;
};

export function TextInput({
  id,
  label,
  optional,
  hint,
  error,
  ...rest
}: BaseFieldProps & InputHTMLAttributes<HTMLInputElement>) {
  return (
    <FieldChrome id={id} label={label} optional={optional} hint={hint} error={error}>
      <input
        id={id}
        className={controlBase}
        aria-invalid={!!error}
        aria-describedby={describedBy(id, hint, error)}
        {...rest}
      />
    </FieldChrome>
  );
}

export function Textarea({
  id,
  label,
  optional,
  hint,
  error,
  rows = 4,
  ...rest
}: BaseFieldProps & TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <FieldChrome id={id} label={label} optional={optional} hint={hint} error={error}>
      <textarea
        id={id}
        rows={rows}
        className={`${controlBase} resize-y`}
        aria-invalid={!!error}
        aria-describedby={describedBy(id, hint, error)}
        {...rest}
      />
    </FieldChrome>
  );
}

export function Select({
  id,
  label,
  optional,
  hint,
  error,
  placeholder,
  options,
  defaultValue,
  ...rest
}: BaseFieldProps &
  SelectHTMLAttributes<HTMLSelectElement> & {
    placeholder: string;
    options: readonly string[];
  }) {
  return (
    <FieldChrome id={id} label={label} optional={optional} hint={hint} error={error}>
      <select
        id={id}
        className={`${controlBase} appearance-none bg-[url('data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 20 20%27 fill=%27%235a5862%27%3E%3Cpath fill-rule=%27evenodd%27 d=%27M5.23 7.21a.75.75 0 011.06.02L10 11.293l3.71-4.06a.75.75 0 111.08 1.04l-4.24 4.65a.75.75 0 01-1.08 0L5.21 8.27a.75.75 0 01.02-1.06z%27 clip-rule=%27evenodd%27/%3E%3C/svg%3E')] bg-[right_1rem_center] bg-no-repeat pr-10`}
        aria-invalid={!!error}
        aria-describedby={describedBy(id, hint, error)}
        defaultValue={defaultValue ?? ""}
        {...rest}
      >
        <option value="">{placeholder}</option>
        {options.map((opt) => (
          <option key={opt} value={opt}>
            {opt}
          </option>
        ))}
      </select>
    </FieldChrome>
  );
}

export function Checkbox({
  id,
  label,
  error,
  ...rest
}: { id: string; label: string; error?: string } & InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex items-start gap-3">
        <input
          id={id}
          type="checkbox"
          className="mt-0.5 h-5 w-5 shrink-0 rounded-[4px] border border-[var(--color-border)] text-[var(--color-brand)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-brand)] aria-invalid:border-[var(--color-danger)]"
          aria-invalid={!!error}
          aria-describedby={error ? `${id}-error` : undefined}
          {...rest}
        />
        <label htmlFor={id} className="font-body text-[15px] leading-[1.45] font-medium text-[var(--color-ink)]">
          {label}
        </label>
      </div>
      {error && (
        <p
          id={`${id}-error`}
          role="alert"
          className="ml-8 font-body text-[13px] font-semibold text-[var(--color-danger)]"
        >
          {error}
        </p>
      )}
    </div>
  );
}
