// src/components/ui/Button.jsx
import React from "react";
import { cn } from "@/lib/utils";

const buttonVariants = {
  default: "inline-flex items-center justify-center gap-2 rounded-md px-4 py-2 bg-blue-600 text-white hover:bg-blue-700 transition",
  outline: "inline-flex items-center justify-center gap-2 rounded-md px-4 py-2 border border-gray-300 text-gray-800 hover:bg-gray-100 transition",
  destructive: "inline-flex items-center justify-center gap-2 rounded-md px-4 py-2 bg-red-600 text-white hover:bg-red-700 transition",
  sm: "h-9 px-3 text-sm",
  lg: "h-12 px-6 text-lg",
  special: "px-16 py-5 bg-[#112738] hover:bg-[#0f2e47]  text-white text-xl font-bold rounded-2xl shadow-xl transition text-center flex justify-center"
};

const Button = ({ variant = "default", size = "", asChild = false, children, ...props }) => {
  const classes = cn(buttonVariants[variant], buttonVariants[size]);

  if (asChild && React.isValidElement(children)) {
    return React.cloneElement(children, { className: classes, ...props });
  }

  return (
    <button className={classes} {...props}>
      {children}
    </button>
  );
};

export { Button };
