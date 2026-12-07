"use client";

export default function ThemeToggle() {
    function basculer() {
        const sombre = document.documentElement.classList.toggle("dark");
        try {
            localStorage.setItem("theme", sombre ? "dark" : "light");
        } catch {}
    }

    return (
        <button
            onClick={basculer}
            aria-label="Changer de thème, clair ou sombre"
            title="Changer de thème"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/30 text-slate-100 hover:bg-white hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-300 cursor-pointer"
        >
            {/* Lune : visible en mode clair */}
            <svg
                viewBox="0 0 24 24"
                aria-hidden="true"
                className="h-5 w-5 dark:hidden"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
            >
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
            </svg>

            {/* Soleil : visible en mode sombre */}
            <svg
                viewBox="0 0 24 24"
                aria-hidden="true"
                className="hidden h-5 w-5 dark:block"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
            >
                <circle cx="12" cy="12" r="5" />
                <line x1="12" y1="1" x2="12" y2="3" />
                <line x1="12" y1="21" x2="12" y2="23" />
                <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
                <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
                <line x1="1" y1="12" x2="3" y2="12" />
                <line x1="21" y1="12" x2="23" y2="12" />
                <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
                <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
            </svg>
        </button>
    );
}