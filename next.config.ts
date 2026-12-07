import type { NextConfig } from "next";

// En ligne, le site est servi sous /nom-du-depot. En local, pas de préfixe.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const nextConfig: NextConfig = {
    output: "export", // génère un site 100 % statique dans le dossier /out
    basePath,
    images: { unoptimized: true },
    turbopack: {
        rules: {
            "*.css": {
                loaders: ["@tailwindcss/turbopack"],
                as: "*.css",
            },
        },
    },
};

export default nextConfig;