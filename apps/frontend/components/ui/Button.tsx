import type { ButtonProps } from "@/types/ui";

const BASE =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-lg px-5 font-medium transition duration-200 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-45 disabled:active:scale-100";

const VARIANTS = {
  primary: "bg-light text-canvas shadow-[0_0_24px_-6px_var(--color-light)] hover:brightness-110",
  ghost: "border border-line text-ink hover:border-muted hover:bg-surface-2",
};

export function Button({ variant = "primary", href, className = "", type = "button", children, ...props }: ButtonProps) {
  const classes = `${BASE} ${VARIANTS[variant]} ${className}`;

  if (href) {
    return (
      <a href={href} className={classes}>
        {children}
      </a>
    );
  }

  return (
    <button type={type} className={classes} {...props}>
      {children}
    </button>
  );
}
