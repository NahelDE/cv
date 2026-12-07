import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
    title: "Nahel Delille – CV",
    description: "CV de Nahel Delille, étudiant en BUT Informatique à l'IUT de Lens.",
};

const scriptTheme = `
try {
  var t = localStorage.getItem("theme");
  if (t === "dark" || (!t && matchMedia("(prefers-color-scheme: dark)").matches)) {
    document.documentElement.classList.add("dark");
  }
} catch (e) {}
`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
    return (
        <html lang="fr" suppressHydrationWarning>
        <head>
            <script dangerouslySetInnerHTML={{ __html: scriptTheme }} />
        </head>
        <body>{children}</body>
        </html>
    );
}