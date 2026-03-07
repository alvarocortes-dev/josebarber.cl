"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

interface MediaColorToggleProps extends React.ComponentProps<"button"> {
  children: React.ReactNode;
}

export function MediaColorToggle({
  children,
  className,
  onClick,
  type,
  ...props
}: MediaColorToggleProps) {
  const [isMobileColor, setIsMobileColor] = useState(false);

  const handleClick: React.MouseEventHandler<HTMLButtonElement> = (event) => {
    onClick?.(event);
    if (event.defaultPrevented) return;
    if (window.matchMedia("(max-width: 1023px)").matches) {
      setIsMobileColor((previous) => !previous);
    }
  };

  return (
    <button
      type={type ?? "button"}
      data-mobile-color={isMobileColor}
      onClick={handleClick}
      className={cn(
        "group block cursor-pointer bg-transparent p-0 text-left",
        className,
      )}
      {...props}
    >
      {children}
    </button>
  );
}
