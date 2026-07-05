import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";

const THEME_KEY = "portfolio-theme";

const initializeTheme = () => {
  let theme: "light" | "dark" = "dark";

  try {
    const stored = window.localStorage.getItem(THEME_KEY);
    if (stored === "light" || stored === "dark") {
      theme = stored;
    } else if (window.matchMedia("(prefers-color-scheme: light)").matches) {
      theme = "light";
    }
  } catch {
    // localStorage unavailable, keep default
  }

  const root = document.documentElement;
  root.classList.toggle("dark", theme === "dark");
  root.classList.toggle("light", theme === "light");
  root.style.colorScheme = theme;
};

initializeTheme();

createRoot(document.getElementById("root")!).render(<App />);
