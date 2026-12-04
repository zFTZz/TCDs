import { useId, type InputHTMLAttributes } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/src/lib/utils/cn";

export const textFieldVariants = cva(
  "w-full rounded-control border bg-panel text-ink placeholder:text-muted transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:opacity-50",
  {
    variants: {
      variant: {
        default: "border-line hover:border-muted",
        error: "border-danger",
      },
      size: {
        sm: "h-9 px-3 text-sm",
        md: "h-11 px-4 text-base",
      },
    },
    defaultVariants: { variant: "default", size: "md" },
  },
);

export type TextFieldProps = Omit<InputHTMLAttributes<HTMLInputElement>, "size"> &
  VariantProps<typeof textFieldVariants> & { label: string; hint?: string; error?: string };

export function TextField({ label, hint, error, variant, size, className, id, ...props }: TextFieldProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const messageId = `${inputId}-message`;
  const message = error ?? hint;

  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={inputId} className="text-sm font-semibold text-ink">{label}</label>
      <input
        id={inputId}
        aria-invalid={error ? true : undefined}
        aria-describedby={message ? messageId : undefined}
        className={cn(textFieldVariants({ variant: error ? "error" : variant, size }), className)}
        {...props}
      />
      {message && <p id={messageId} className={cn("text-sm", error ? "text-danger" : "text-muted")}>{message}</p>}
    </div>
  );
}
