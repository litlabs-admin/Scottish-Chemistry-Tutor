import type { InputHTMLAttributes, TextareaHTMLAttributes } from "react";
import Dropdown from "@/components/ui/Dropdown";
import CountryCodePicker, { type CountryOption } from "@/components/ui/CountryCodePicker";

/**
 * Five primitives — TextInput, Textarea, Select, Checkbox, PhoneInput — each rendering a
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
        <label id={`${id}-label`} htmlFor={id} className="font-heading text-[15px] font-bold text-[var(--color-ink)]">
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

/**
 * Same props as before minus the native event handlers: the control is now the
 * site's `Dropdown`, so `onChange` receives the chosen value directly. The
 * native `<select>` it replaced opened an OS-drawn list (grey box, system-blue
 * highlight) that looked nothing like the rest of the form.
 *
 * Labelled by the field label *and* its current value, so a screen reader
 * hears "Pupil's level, Higher Chemistry" rather than just the label.
 */
export function Select({
  id,
  label,
  optional,
  hint,
  error,
  name,
  placeholder,
  options,
  defaultValue,
  onChange,
}: BaseFieldProps & {
  name: string;
  placeholder: string;
  options: readonly string[];
  defaultValue?: string;
  onChange?: (value: string) => void;
}) {
  return (
    <FieldChrome id={id} label={label} optional={optional} hint={hint} error={error}>
      <Dropdown
        id={id}
        name={name}
        defaultValue={defaultValue ?? ""}
        placeholder={placeholder}
        options={options.map((o) => ({ value: o, label: o }))}
        onChange={onChange}
        invalid={!!error}
        ariaLabelledBy={`${id}-label ${id}-value`}
        ariaDescribedBy={describedBy(id, hint, error)}
      />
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

/**
 * Country code + number on one row, sharing the same chrome (label, Optional
 * tag, hint, error) as every other field. The code is the site's `Dropdown`
 * (searchable, with flags) via `CountryCodePicker`; its panel hangs from this
 * row, which is why the row is `relative`.
 *
 * The country is controlled (`country` + `onCountryChange`) because the form
 * needs it to validate the number on blur; the number itself stays
 * uncontrolled like every other field here.
 */
export function PhoneInput({
  id,
  label,
  optional,
  hint,
  error,
  countryName,
  country,
  countries,
  onCountryChange,
  ...rest
}: BaseFieldProps &
  Omit<InputHTMLAttributes<HTMLInputElement>, "type"> & {
    countryName: string;
    country: string;
    countries: readonly CountryOption[];
    onCountryChange: (iso: string) => void;
    ref?: React.Ref<HTMLInputElement>;
  }) {
  return (
    <FieldChrome id={id} label={label} optional={optional} hint={hint} error={error}>
      <div className="relative flex gap-2">
        <CountryCodePicker
          id={`${id}-country`}
          name={countryName}
          value={country}
          countries={countries}
          onChange={onCountryChange}
        />
        <input
          id={id}
          type="tel"
          inputMode="tel"
          autoComplete="tel-national"
          className={`${controlBase} min-w-0 flex-1`}
          aria-invalid={!!error}
          aria-describedby={describedBy(id, hint, error)}
          {...rest}
        />
      </div>
    </FieldChrome>
  );
}
