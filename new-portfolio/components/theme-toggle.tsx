"use client";

import { useSyncExternalStore } from "react";
import { Monitor, Moon, Sun } from "lucide-react";

type ThemePreference = "system" | "light" | "dark";

const STORAGE_KEY = "theme";
const order: ThemePreference[] = ["system", "light", "dark"];
const labels: Record<ThemePreference, string> = {
  system: "System theme",
  light: "Light theme",
  dark: "Dark theme",
};

const listeners = new Set<() => void>();

function readPreference(): ThemePreference {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored === "light" || stored === "dark") return stored;
  } catch {
    // Storage may be unavailable in private browsing contexts.
  }
  return "system";
}

function applyPreference(preference: ThemePreference) {
  const dark =
    preference === "dark" ||
    (preference === "system" &&
      window.matchMedia("(prefers-color-scheme: dark)").matches);
  document.documentElement.classList.toggle("dark", dark);
}

function notify() {
  listeners.forEach((listener) => listener());
}

function subscribe(onChange: () => void) {
  listeners.add(onChange);

  const media = window.matchMedia("(prefers-color-scheme: dark)");
  const onExternalChange = () => {
    applyPreference(readPreference());
    notify();
  };

  media.addEventListener("change", onExternalChange);
  window.addEventListener("storage", onExternalChange);

  return () => {
    listeners.delete(onChange);
    media.removeEventListener("change", onExternalChange);
    window.removeEventListener("storage", onExternalChange);
  };
}

function getSnapshot(): ThemePreference {
  return readPreference();
}

function getServerSnapshot(): ThemePreference {
  return "system";
}

export function ThemeToggle() {
  const preference = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot,
  );

  const next = order[(order.indexOf(preference) + 1) % order.length];
  const description = `Theme: ${labels[preference]}. Switch to ${labels[next].toLowerCase()}.`;

  function toggleTheme() {
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // The theme still applies for this page view without persistence.
    }
    applyPreference(next);
    notify();
  }

  const Icon = preference === "system" ? Monitor : preference === "light" ? Sun : Moon;

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={description}
      title={description}
      className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md text-muted transition-colors duration-150 hover:bg-border/50 hover:text-foreground"
    >
      <Icon size={16} aria-hidden="true" />
    </button>
  );
}
