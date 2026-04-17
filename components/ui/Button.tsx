import * as React from "react";
import { cn } from "@/lib/utils";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost" | "danger";
  size?: "sm" | "md" | "lg";
}

export function Button({ 
  className, 
  variant = "primary", 
  size = "md", 
  ...props 
}: ButtonProps) {
  const variants = {
    primary: "bg-gradient-to-r from-accent to-accent-secondary text-white shadow-accent hover:shadow-accent-lg hover:brightness-110",
    secondary: "border border-border bg-transparent text-foreground hover:border-accent/30 hover:shadow-sm",
    ghost: "bg-transparent text-muted-foreground hover:bg-muted/50 hover:text-foreground",
    danger: "border border-red-200 text-red-600 hover:bg-red-50 hover:border-red-400",
  };

  const sizes = {
    sm: "h-9 px-4 text-sm",
    md: "h-12 px-6 text-base",
    lg: "h-14 px-8 text-lg font-medium",
  };

  return (
    <button
      className={cn(
        "inline-flex items-center justify-center rounded-xl transition-all active:scale-[0.98] hover:-translate-y-0.5",
        variants[variant],
        sizes[size],
        className
      )}
      {...props}
    />
  );
}
