import * as React from "react";

type CardProps = React.HTMLAttributes<HTMLDivElement> & {
  padding?: "none" | "sm" | "md" | "lg";
  hover?: boolean;
};

const Card = React.forwardRef<HTMLDivElement, CardProps>(
  ({ className = "", padding = "md", hover = false, ...props }, ref) => {
    const paddings: Record<string, string> = {
      none: "",
      sm: "p-4",
      md: "p-6",
      lg: "p-8",
    };

    return (
      <div
        ref={ref}
        className={`bg-[#FFFFFF] border border-[#d5e2d5] rounded-xl ${hover ? "transition-all hover:shadow-md" : ""} ${paddings[padding]} ${className}`}
        {...props}
      />
    );
  }
);

Card.displayName = "Card";

export { Card };
