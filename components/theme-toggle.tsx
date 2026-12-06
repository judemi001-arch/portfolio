"use client";

export function ThemeToggle({
  showLabel = false,
  textOnly = false,
}: {
  showLabel?: boolean;
  textOnly?: boolean;
}) {
  function toggle() {
    const root = document.documentElement;
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    try {
      localStorage.setItem("khalifa-theme", next);
    } catch {}
  }

  return (
    <button
      type="button"
      className="icon-btn theme-toggle"
      onClick={toggle}
      aria-label="Switch colour theme"
      title="Switch colour theme"
      data-labeled={showLabel || textOnly || undefined}
      data-text={textOnly || undefined}
    >
      <svg className="theme-moon" viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <path
          d="M13.5 10.3A6.5 6.5 0 0 1 5.7 2.5a6.5 6.5 0 1 0 7.8 7.8Z"
          stroke="currentColor"
          strokeWidth="1.1"
          strokeLinejoin="round"
        />
      </svg>
      <svg className="theme-sun" viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <circle cx="8" cy="8" r="3.2" stroke="currentColor" strokeWidth="1.1" />
        <path
          d="M8 1v1.6M8 13.4V15M1 8h1.6M13.4 8H15M3.05 3.05l1.13 1.13M11.82 11.82l1.13 1.13M12.95 3.05l-1.13 1.13M4.18 11.82l-1.13 1.13"
          stroke="currentColor"
          strokeWidth="1.1"
          strokeLinecap="round"
        />
      </svg>
      {showLabel || textOnly ? (
        <span className="theme-toggle__label">
          <span className="theme-label--light">Dark mode</span>
          <span className="theme-label--dark">Light mode</span>
        </span>
      ) : null}
    </button>
  );
}
