import React from "react";

export type ButtonVariant = "contained" | "outlined" | "danger";
export type ButtonSize = "sm" | "md" | "lg";

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  startIcon?: React.ReactNode;
  endIcon?: React.ReactNode;
}

const sizeMap: Record<ButtonSize, string> = {
  sm: "text-sm px-3 py-1.5",
  md: "text-base px-4 py-2",
  lg: "text-lg px-5 py-3",
};

export default function Button({
  variant = "contained",
  size = "md",
  fullWidth = false,
  startIcon,
  endIcon,
  className = "",
  disabled = false,
  children,
  ...rest
}: ButtonProps) {
  const base =
    "inline-flex items-center justify-center font-medium rounded-md transition  disabled:opacity-50 disabled:cursor-not-allowed";

  const sizeClasses = sizeMap[size];

  let variantClasses = "";

  switch (variant) {
    case "contained":
      variantClasses =
        "bg-[#0E82FD] text-white hover:bg-blue-700 ";
      break;
    case "outlined":
      variantClasses =
        "bg-transparent text-[#0E82FD] border border-[#0E82FD] hover:bg-blue-50 ";
      break;
    case "danger":
      variantClasses =
        "bg-red-600 text-white hover:bg-red-700 ";
      break;
    default:
      variantClasses =
        "bg-[#0E82FD] text-white hover:bg-blue-700 focus:ring-blue-500";
  }

  const widthClass = fullWidth ? "w-full" : "w-auto";

  return (
    <button
      type={rest.type ?? "button"}
      className={`${base} ${sizeClasses} ${variantClasses} ${widthClass} ${className}`.trim()}
      aria-pressed={undefined}
      disabled={disabled}
      {...rest}
    >
      {startIcon ? (
        <span className="mr-2 inline-flex items-center">{startIcon}</span>
      ) : null}
      <span>{children}</span>
      {endIcon ? (
        <span className="ml-2 inline-flex items-center">{endIcon}</span>
      ) : null}
    </button>
  );
}

// Usage examples (short):

// <Button variant="contained">Primary</Button>
// <Button variant="outlined" size="sm">Secondary</Button>
// <Button variant="contained" fullWidth startIcon={<MyIcon />}>Pay now</Button>
