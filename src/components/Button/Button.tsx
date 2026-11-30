import type { ButtonHTMLAttributes, ReactNode } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: "primary" | "secondary" | "outline";
  className?: string;
}

const Button = ({
  children,
  onClick,
  className = "",
  variant = "primary",
  type = "button",
  ...props
}: ButtonProps) => {
  const baseStyles =
    "px-4 py-2.5 rounded-xl font-semibold transition-all duration-200 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed text-sm inline-flex flex-row gap-2 items-center justify-center";

  const variantStyles = {
    primary:
      "bg-gradient-to-r from-accent to-accent-secondary hover:from-accent-hover hover:to-accent-secondary-hover text-on-accent font-semibold shadow-md hover:shadow-lg active:scale-[0.98]",
    secondary:
      "bg-surface/90 text-ink-body border border-line/10 hover:bg-surface hover:border-accent/30 hover:text-ink shadow-sm active:scale-[0.98]",
    outline:
      "bg-transparent text-ink-muted border border-line/10 hover:bg-line/5 hover:border-line/20 hover:text-ink active:scale-[0.98]",
  };

  return (
    <button
      type={type}
      className={`${baseStyles} ${variantStyles[variant]} ${className}`}
      onClick={onClick}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;
