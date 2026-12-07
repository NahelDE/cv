import type { SimpleIcon } from "simple-icons";
import {
    siOpenjdk, siPython, siPhp, siJavascript, siHtml5, siCss, siPostgresql,
    siLinux, siGnubash, siGit, siIntellijidea, siPhpstorm, siEclipseide,
    siSpring, siReact, siNextdotjs, siSymfony, siFlask, siJinja, siDocker,
    siMongodb, siApachecassandra, siNeo4j, siApachespark, siJenkins, siNomad,
    siSelenium,
} from "simple-icons";

// Les noms doivent correspondre exactement à ceux utilisés dans page.tsx.
// Pas de logo pour un nom absent de cette liste : la pastille reste en texte.
const icones: Record<string, SimpleIcon> = {
    Java: siOpenjdk,
    Python: siPython,
    PHP: siPhp,
    JavaScript: siJavascript,
    HTML: siHtml5,
    CSS: siCss,
    PostgreSQL: siPostgresql,
    Linux: siLinux,
    Bash: siGnubash,
    Git: siGit,
    "IntelliJ IDEA": siIntellijidea,
    PHPStorm: siPhpstorm,
    Eclipse: siEclipseide,
    Spring: siSpring,
    React: siReact,
    "Next.js": siNextdotjs,
    Symfony: siSymfony,
    Flask: siFlask,
    Jinja2: siJinja,
    Docker: siDocker,
    MongoDB: siMongodb,
    Cassandra: siApachecassandra,
    Neo4j: siNeo4j,
    Spark: siApachespark,
    Jenkins: siJenkins,
    Nomad: siNomad,
    Selenium: siSelenium,
};

export default function Techno({ nom }: { nom: string }) {
    const icone = icones[nom];
    return (
        <span className="inline-flex items-center gap-1.5 rounded border border-sky-700/30 dark:border-sky-400/30 bg-sky-50 dark:bg-sky-950/60 text-sky-900 dark:text-sky-200 px-2.5 py-0.5 text-sm">
            {icone && (
                <svg viewBox="0 0 24 24" aria-hidden="true" className="h-4 w-4 shrink-0 fill-current">
    <path d={icone.path} />
    </svg>
)}
    {nom}
    </span>
);
}