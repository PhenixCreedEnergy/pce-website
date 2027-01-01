"use client";

import { Moon, Sun } from "lucide-react";

/** Switches between the black and white themes. The icon shows the theme you get on click. */
export function ThemeToggle() {
  const toggle = () => {
    const dark = document.documentElement.classList.toggle("dark");
    try {
      localStorage.setItem("pce-theme", dark ? "dark" : "light");
    } catch {
      // Storage blocked: the choice lasts until the page is reloaded
    }
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Switch between black and white theme"
      title="Change theme"
      className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full lg:h-9 lg:w-9"
      style={{ background: "rgba(255,255,255,0.12)", border: "1px solid rgba(255,255,255,0.25)", color: "white" }}
    >
      <Sun size={17} className="hidden dark:block" />
      <Moon size={17} className="dark:hidden" />
    </button>
  );
}
