"use client";

import * as React from "react";

type ButtonVariant = "primary" | "secondary" | "outline" | "ghost";
type ButtonSize = "sm" | "md" | "lg";

type ButtonOwnProps = {
  variant?: ButtonVariant;
  size?: ButtonSize;
  asChild?: boolean;
  href?: string;
};

type ButtonBaseProps = ButtonOwnProps &
  Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "size" | "variant">;

type ButtonAnchorProps = ButtonOwnProps &
  Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, "size" | "variant"> & {
    href: string;
  };

type ButtonProps = ButtonBaseProps | ButtonAnchorProps;

const Button = React.forwardRef<any, ButtonProps>(
  ({ className = "", variant = "primary", size = "md", asChild = false, href, ...props }, ref) => {
    const isLink = asChild || Boolean(href);

    const variants: Record<string, string> = {
      primary: "bg-deep-forest text-white hover:bg-deep-forest-hover",
      secondary: "bg-agricultural-green text-white hover:bg-[#2a5d48]",
      outline: "border-2 border-deep-forest text-deep-forest bg-transparent hover:bg-deep-forest hover:text-white",
      ghost: "text-deep-forest bg-transparent hover:bg-warm-ivory",
    };

    const sizes: Record<string, string> = {
      sm: "px-3 py-1.5 text-sm",
      md: "px-5 py-2.5 text-base min-h-[46px]",
      lg: "px-8 py-3 text-lg min-h-[52px]",
    };

    const common: Record<string, any> = {
      ref,
      className: `inline-flex items-center justify-center font-semibold rounded-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed ${variants[variant]} ${sizes[size]} ${className}`,
      ...(isLink ? { href } : {}),
      ...(!isLink ? { type: (props as any).type || "button" } : {}),
      ...props,
    };

    return isLink ? <a {...common} /> : <button {...common} />;
  }
);

Button.displayName = "Button";

export { Button };
