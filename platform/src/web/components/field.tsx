import type { ComponentProps } from "react";

interface FieldProps extends Omit<ComponentProps<"input">, "className"> {
  id: string;
  label: string;
  hint?: string;
  /** Numbers, addresses and codes run left to right in every language. */
  latin?: boolean;
}

export const inputClass =
  "w-full rounded-xl border-[1.5px] border-line bg-white px-3.5 py-3 text-[16px] text-ink transition placeholder:text-[#757575] focus:border-navy focus:shadow-field focus:outline-none max-[901px]:min-h-11";

export function Field({ id, label, hint, latin, ...input }: FieldProps) {
  return (
    <div>
      <label htmlFor={id} className="mt-3.5 mb-1.5 block min-h-6 text-[14.5px] font-semibold">
        {label}
      </label>
      <input
        {...input}
        id={id}
        dir={latin ? "ltr" : undefined}
        aria-describedby={hint ? `${id}-hint` : undefined}
        className={`${inputClass} ${latin ? "font-latin" : ""}`}
      />
      {hint && (
        <small id={`${id}-hint`} className="block text-[14.45px] text-muted">
          {hint}
        </small>
      )}
    </div>
  );
}
