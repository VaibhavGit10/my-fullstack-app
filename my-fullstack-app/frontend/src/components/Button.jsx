import React from "react";
import clsx from "clsx";

export default function Button({ children, variant = "solid", className = "", ...props }) {
  const base = "inline-flex items-center justify-center px-4 py-2 rounded-lg font-medium focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2";
  const variants = {
    solid: "bg-indigo-600 text-white hover:bg-indigo-700 focus-visible:ring-indigo-500",
    ghost: "bg-transparent text-indigo-600 hover:bg-indigo-50",
    danger: "bg-red-600 text-white hover:bg-red-700"
  };
  return (
    <button className={clsx(base, variants[variant], className)} {...props}>
      {children}
    </button>
  );
}
