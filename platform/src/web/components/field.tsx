import type { ComponentProps, ReactNode } from "react";

interface FieldProps extends Omit<ComponentProps<"input">, "className"> {
  id: string;
  label: string;
  hint?: string;
  /** What is wrong with what stands in the field, and what to do about it. */
  error?: ReactNode;
  /** Numbers, addresses and codes run left to right in every language. */
  latin?: boolean;
  /** A button inside the field, at its end. */
  end?: ReactNode;
}

export const inputClass =
  "w-full rounded-xl border-[1.5px] border-line bg-white px-3.5 py-3 text-[16px] text-ink transition placeholder:text-[#757575] focus:border-navy focus:shadow-field focus:outline-none max-[901px]:min-h-11";

export function Field({ id, label, hint, error, latin, end, ...input }: FieldProps) {
  const described = [error && `${id}-error`, hint && `${id}-hint`].filter(Boolean).join(" ");
  return (
    <div>
      <label htmlFor={id} className="mt-3.5 mb-1.5 block min-h-6 text-[14.5px] font-semibold">
        {label}
      </label>
      <div className="relative">
        <input
          {...input}
          id={id}
          dir={latin ? "ltr" : undefined}
          aria-describedby={described || undefined}
          aria-invalid={error ? true : undefined}
          className={`${inputClass} ${latin ? "font-latin" : ""} ${end ? "pe-28" : ""} ${error ? "border-danger!" : ""}`}
        />
        {end && <div className="absolute inset-y-0 end-0 flex items-center">{end}</div>}
      </div>
      {error && (
        <div id={`${id}-error`} role="alert" className="mt-1 text-[14.45px] font-semibold text-danger">
          {error}
        </div>
      )}
      {hint && (
        <small id={`${id}-hint`} className="block text-[14.45px] text-muted">
          {hint}
        </small>
      )}
    </div>
  );
}
