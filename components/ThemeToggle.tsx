"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { Toaster } from "sonner";

const themes = [
  { value: "light", label: "화이트", Icon: Sun },
  { value: "dark", label: "다크", Icon: Moon },
] as const;

export default function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  return (
    <div className="theme-toggle" role="group" aria-label="화면 테마">
      {themes.map(({ value, label, Icon }) => (
        <button
          key={value}
          type="button"
          data-mode={value}
          aria-label={label + " 테마"}
          title={label + " 테마"}
          aria-pressed={mounted ? resolvedTheme === value : undefined}
          onClick={() => setTheme(value)}
        >
          <Icon size={16} strokeWidth={2} aria-hidden />
          <span>{label}</span>
        </button>
      ))}
    </div>
  );
}

export function ThemeToaster() {
  const { resolvedTheme } = useTheme();
  return (
    <Toaster
      theme={resolvedTheme === "dark" ? "dark" : "light"}
      position="top-center"
    />
  );
}
