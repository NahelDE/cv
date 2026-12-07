import ThemeToggle from "@/app/components/ThemeToggle";
import Techno from "@/app/components/Techno";

function Pastilles({ items }: { items: string[] }) {
    return (
        <div className="flex flex-wrap gap-2">
            {items.map((i) => (
                <Techno key={i} nom={i} />
            ))}
        </div>
    );
}

const competences: [string, string[]][] = [
    ["Programmation", ["Java", "Python", "PHP", "JavaScript"]],
    ["Frameworks", ["Spring", "React", "Next.js", "Symfony", "Flask"]],
    ["Développement web", ["HTML", "CSS"]],
    ["Bases relationnelles", ["PostgreSQL", "SQL"]],
    ["NoSQL et big data", ["MongoDB", "Cassandra", "Neo4j", "Spark"]],
    ["Conteneurisation et CI/CD", ["Docker",     "Jenkins", "Nomad"]],
    ["Tests", ["Selenium", "REST Assured"]],
    ["Système", ["Linux", "Bash"]],
    ["Outils", ["Git", "IntelliJ IDEA", "PHPStorm", "VS Code", "Eclipse"]],
];

const projets: [string, string[]][] = [
    ["Jeu roguelike 2D", ["Java", "Swing"]],
    ["Site d'échange de monnaie", ["Flask", "Jinja2"]],
    ["Mon portfolio", ["HTML", "CSS"]],
];

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const focus =
    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-300";
const bouton = `block rounded border border-white/30 px-4 py-2.5 text-sm text-center hover:bg-white hover:text-slate-900 ${focus}`;

const titre =
    "text-xl font-semibold text-sky-700 dark:text-sky-400 border-b border-gray-200 dark:border-gray-700 pb-2 mb-4 md:mb-5";
const meta = "text-sm text-gray-600 dark:text-gray-400";
const trait = "border-l-2 border-sky-600 dark:border-sky-500 pl-4";
const conteneur = "mx-auto max-w-7xl px-4 sm:px-6 md:px-8";

export default function Home() {
    return (
        <div className="min-h-screen bg-white dark:bg-gray-900 text-gray-800 dark:text-gray-100">
            {/* Bandeau d'en-tête */}
            <header className="bg-slate-800 dark:bg-slate-950 text-slate-100">
                <div className={`${conteneur} py-6 md:py-12`}>
                    {/* Ligne du haut : nom à gauche, thème à droite */}
                    <div className="flex items-start justify-between gap-4">
                        <div>
                            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight">
                                Nahel DELILLE
                            </h1>
                            <p className="mt-1 text-base md:text-lg text-slate-300">
                                Étudiant en 3e année de BUT Informatique
                            </p>
                        </div>
                        <div className="shrink-0 print:hidden">
                            <ThemeToggle />
                        </div>
                    </div>

                    <div className="mt-5 md:mt-8 grid gap-6 md:gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
                        <div>
                            <p className="max-w-2xl text-base md:text-xl">
                                À la recherche d'un stage de 14 semaines à partir du 15 mars 2027.
                            </p>

                            <div className="mt-5 md:mt-6 grid grid-cols-2 gap-2 sm:flex sm:flex-wrap print:hidden">
                                <a
                                    href={`${basePath}/Nahel_DELILLE_CV.pdf`}
                                    download
                                    className={`col-span-2 block rounded bg-sky-500 px-4 py-2.5 text-sm text-center font-semibold text-slate-900 hover:bg-sky-300 ${focus}`}
                                >
                                    Télécharger mon CV (PDF)
                                </a>
                                <a href="https://github.com/NahelDE" className={bouton}>GitHub</a>
                                <a href="https://nahelde.github.io/portfolio/" className={bouton}>Portfolio</a>
                            </div>
                        </div>

                        <div className="text-sm text-slate-300 lg:text-right">
                            <ul className="space-y-1">
                                <li>
                                    <a
                                        href="mailto:nahel.delille1507@gmail.com"
                                        className={`text-white underline underline-offset-4 hover:no-underline break-all ${focus}`}
                                    >
                                        nahel.delille1507@gmail.com
                                    </a>
                                </li>
                                <li>07 88 25 03 29</li>
                                <li>Bully-les-Mines (62160)</li>
                                <li>20 ans, permis B, véhiculé</li>
                            </ul>
                            <ul className="mt-3 pt-3 border-t border-white/20 space-y-1">
                                <li><span className="text-slate-400">Langues :</span> français, anglais (B2)</li>
                                <li><span className="text-slate-400">Atouts :</span> autonome, curieux, flexible</li>
                                <li><span className="text-slate-400">Intérêts :</span> jeux vidéo, musique, cuisine, cyclisme</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </header>

            {/* Contenu */}
            <div className={`${conteneur} py-8 md:py-14 grid gap-10 md:gap-12 lg:grid-cols-[1fr_22rem] xl:grid-cols-[1fr_26rem] lg:gap-16`}>
                {/* Colonne principale */}
                <main className="space-y-10 md:space-y-12 min-w-0">
                    <section>
                        <h2 className={titre}>Expériences</h2>
                        <div className="space-y-6 md:space-y-7">
                            <article className={trait}>
                                <h3 className="font-semibold text-base md:text-lg">
                                    Stagiaire développeur fullstack, SDIS 62
                                </h3>
                                <p className="mt-1 mb-3 max-w-2xl">
                                    Réalisation d'une application de stockage d'imagerie thermique.
                                </p>
                                <Pastilles items={["PHP", "JavaScript", "Symfony", "Docker", "Git"]} />
                            </article>
                            <article className={trait}>
                                <h3 className="font-semibold text-base md:text-lg">
                                    Projet collaboratif, IUT de Lens
                                </h3>
                                <p className="mt-1 mb-3 max-w-2xl">
                                    Site web développé avec des étudiants de MMI.
                                </p>
                                <Pastilles items={["HTML", "PHP", "Blade", "Git"]} />
                            </article>
                        </div>
                    </section>

                    <section>
                        <h2 className={titre}>Projets personnels</h2>
                        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
                            {projets.map(([nom, tech]) => (
                                <article
                                    key={nom}
                                    className="rounded border border-gray-200 dark:border-gray-700 p-4"
                                >
                                    <h3 className="font-semibold mb-3">{nom}</h3>
                                    <Pastilles items={tech} />
                                </article>
                            ))}
                        </div>
                    </section>

                    <section>
                        <h2 className={titre}>Formations</h2>
                        <div className="space-y-5 md:space-y-6">
                            <article className={trait}>
                                <h3 className="font-semibold text-base md:text-lg">
                                    BUT Informatique, IUT de Lens
                                </h3>
                                <p className={meta}>Depuis septembre 2024, en troisième année</p>
                            </article>
                            <article className={trait}>
                                <h3 className="font-semibol d text-base md:text-lg">
                                    Baccalauréat général, lycée Henri Darras (Liévin)
                                </h3>
                                <p className={meta}>2021 – 2024, spécialités NSI et mathématiques</p>
                            </article>
                        </div>
                    </section>
                </main>

                {/* Compétences */}
                <aside className="min-w-0">
                    <section>
                        <h2 className={titre}>Compétences</h2>
                        <dl className="grid gap-5 sm:grid-cols-2 lg:grid-cols-1">
                            {competences.map(([nom, items]) => (
                                <div key={nom}>
                                    <dt className="font-semibold mb-2">{nom}</dt>
                                    <dd>
                                        <Pastilles items={items} />
                                    </dd>
                                </div>
                            ))}
                        </dl>
                    </section>
                </aside>
            </div>
        </div>
    );
}