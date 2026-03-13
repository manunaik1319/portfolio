"use client";

import { motion, HTMLMotionProps } from "framer-motion";
import React from "react";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline";
  size?: "sm" | "md" | "lg";
  children: React.ReactNode;
  href?: string;
  className?: string;
  target?: string;
  rel?: string;
  download?: string | boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = "primary", size = "md", children, className = "", href, ...props }, ref) => {
    
    const baseStyles = "inline-flex items-center justify-center font-medium rounded-md transition-all duration-300 ease-in-out focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 focus:ring-offset-background";
    
    const variants = {
      primary: "bg-accent text-white hover:bg-opacity-90 hover:shadow-[0_0_15px_rgba(255,45,85,0.5)] border border-transparent",
      secondary: "bg-section-bg text-foreground hover:bg-border border border-border",
      outline: "bg-transparent text-accent border border-accent hover:bg-accent/10 hover:shadow-[0_0_15px_rgba(255,45,85,0.3)]",
    };

    const sizes = {
      sm: "px-4 py-2 text-sm",
      md: "px-6 py-3 text-base",
      lg: "px-8 py-4 text-lg",
    };

    const classes = `${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`;

    if (href) {
      return (
        <a href={href} className={classes} target={props.target} rel={props.rel} download={props.download}>
          {children}
        </a>
      );
    }

    const { target, rel, onDrag, onDragStart, onDragEnd, onAnimationStart, ...buttonProps } = props as any;

    return (
      <motion.button
        ref={ref}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className={classes}
        {...buttonProps}
      >
        {children}
      </motion.button>
    );
  }
);

Button.displayName = "Button";
