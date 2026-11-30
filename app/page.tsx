import Link from "next/link";
import { GitHubIcon, LinkedInIcon } from "@/components/icons";
import { categoryLabel } from "@/components/project-card";
import { ProjectCover } from "@/components/project-cover";
import { WorkGrid } from "@/components/work-grid";
import { timeline } from "@/content/experience";
import { profile } from "@/content/profile";
import { projects } from "@/content/projects";
import { skillGroups } from "@/content/skills";

const featuredStories = [
  {
    slug: "media-print",
    title: "A bilingual storefront for a packaging business",
    description: "Designed and built a product catalogue, pricing-request flow, and sales dashboard in English and Arabic.",
  },
  {
    slug: "precision-agricultural-spraying",
    title: "Computer vision for targeted crop spraying",
    description: "Built a Raspberry Pi pipeline that detects crop rows and tells the prototype which nozzles to activate.",
  },
  {
    slug: "yocto-rpi-image",
    title: "A custom Linux image for Raspberry Pi",
    description: "Used Yocto and BitBake to define a lightweight, reproducible operating system for embedded hardware.",
  },
];

const featured = featuredStories.flatMap((story) => {
  const project = projects.find(({ slug }) => slug === story.slug);
  return project ? [{ ...story, project }] : [];
});
const otherProjects = projects.filter((project) =>
  featured.every((story) => story.slug !== project.slug),
);

const primaryLink = "inline-flex min-h-11 items-center justify-center rounded-full bg-accent px-6 py-3 text-sm font-semibold text-on-accent transition hover:opacity-85";
const secondaryLink = "inline-flex min-h-11 items-center justify-center rounded-full border border-line-strong px-6 py-3 text-sm font-semibold transition hover:bg-tile";
const sectionTitle = "font-serif text-[clamp(2.75rem,6vw,4.75rem)] leading-none tracking-tight";

export default function Home() {
  return (
    <div className="home">
      <section aria-labelledby="home-title" className="grid gap-7 pt-16 pb-16 sm:pt-24 sm:pb-24 lg:grid-cols-[1.7fr_1fr] lg:items-end lg:gap-12">
        <div>
          <p className="mb-5 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-sm text-muted">
            <span>{profile.name}</span>
            <span aria-hidden="true" className="size-1 rounded-full bg-accent" />
            <span>{profile.location}</span>
          </p>
          <h1 id="home-title" className="text-[clamp(3.5rem,8.7vw,7.75rem)] leading-[0.88] font-medium tracking-[-0.085em]">
            Software<br />
            <span className="font-serif font-normal tracking-[-0.06em] text-accent italic">engineer.</span>
          </h1>
        </div>
        <div className="max-w-md lg:pb-2">
          <p className="text-lg leading-relaxed text-pretty text-muted sm:text-xl">
            I build production websites, computer vision prototypes, and embedded Linux systems.
          </p>
          <div className="mt-6 flex flex-wrap gap-2.5">
            <a href="#work" className={primaryLink}>View selected work</a>
            <a href="#contact" className={secondaryLink}>Get in touch</a>
          </div>
        </div>
      </section>

      <section id="work" aria-labelledby="work-title" className="border-t border-line-strong pt-8 sm:pt-10">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-x-6 gap-y-3 sm:mb-8">
          <h2 id="work-title" className={sectionTitle}>Selected work</h2>
          <a href="#more-work" className="py-1 text-sm font-medium text-muted underline decoration-line-strong underline-offset-4 hover:text-fg">
            Browse more projects
          </a>
        </div>
        <div className="grid gap-x-6 gap-y-8 sm:grid-cols-2 sm:gap-y-10">
          {featured.map(({ project, title, description }, index) => {
            const lead = index === 0;
            return (
              <article key={project.slug} className={lead ? "sm:col-span-2" : ""}>
                <Link
                  href={`/projects/${project.slug}`}
                  className={`group block h-full rounded-2xl ${lead ? "border border-line bg-tile p-2 sm:p-3 lg:grid lg:grid-cols-[1.65fr_1fr]" : ""}`}
                >
                  <ProjectCover
                    project={project}
                    priority={lead}
                    className={`aspect-[16/9] rounded-xl ${lead ? "lg:aspect-auto lg:min-h-[23rem]" : ""}`}
                    sizes={lead ? "(min-width: 1152px) 671px, (min-width: 1024px) calc(62vw - 46px), (min-width: 640px) calc(100vw - 74px), calc(100vw - 50px)" : "(min-width: 1152px) 540px, (min-width: 640px) 50vw, 100vw"}
                  />
                  <div className={lead ? "flex flex-col justify-center p-4 sm:p-5 lg:p-7" : "pt-4"}>
                    <p className="font-mono text-xs leading-relaxed text-muted">
                      {project.title} <span aria-hidden="true">·</span> {categoryLabel(project.category)} <span aria-hidden="true">·</span> {project.year}
                    </p>
                    <h3 className={`mt-2 font-medium leading-[1.05] tracking-[-0.045em] text-balance group-hover:text-accent ${lead ? "text-3xl sm:text-4xl lg:text-[2.7rem]" : "text-2xl sm:text-3xl"}`}>
                      {title}
                    </h3>
                    <p className="mt-3 max-w-xl leading-relaxed text-pretty text-muted">{description}</p>
                    <p className="mt-4 text-sm font-medium">{project.role}</p>
                    <span className="mt-5 block text-sm font-medium text-accent underline decoration-current/40 underline-offset-4">
                      Read case study
                    </span>
                  </div>
                </Link>
              </article>
            );
          })}
        </div>
      </section>

      <section id="more-work" aria-labelledby="more-work-title" className="mt-20 border-t border-line-strong pt-8 sm:mt-28 sm:pt-10">
        <h2 id="more-work-title" className={`${sectionTitle} mb-7`}>More projects</h2>
        <WorkGrid projects={otherProjects} />
      </section>

      <section id="journey" aria-labelledby="journey-title" className="mt-20 grid gap-8 border-t border-line-strong pt-8 sm:mt-28 sm:pt-10 lg:grid-cols-[0.7fr_1fr] lg:gap-16">
        <h2 id="journey-title" className={sectionTitle}>Experience</h2>
        <ol className="divide-y divide-line-strong">
          {timeline.slice(0, 4).map((entry) => (
            <li key={entry.title} className="grid gap-2 py-5 first:pt-0 sm:grid-cols-[7rem_1fr] sm:gap-5">
              <p className="pt-0.5 font-mono text-sm text-muted">{entry.period}</p>
              <div>
                <h3 className="text-lg font-medium tracking-tight">{entry.title}</h3>
                <p className="mt-1 max-w-prose leading-relaxed text-muted">{entry.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section id="stack" aria-labelledby="stack-title" className="mt-14 grid gap-8 border-t border-line-strong pt-8 sm:pt-10 lg:grid-cols-[0.7fr_1fr] lg:gap-16">
        <h2 id="stack-title" className={sectionTitle}>Skills</h2>
        <dl className="grid gap-x-8 gap-y-5 sm:grid-cols-2">
          {skillGroups.map((group) => (
            <div key={group.title}>
              <dt className="font-medium">{group.title}</dt>
              <dd className="mt-1 leading-relaxed text-muted">{group.items.join(", ")}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section id="contact" aria-labelledby="contact-title" className="mt-20 grid gap-6 border-t border-line-strong pt-8 sm:mt-28 sm:pt-10 lg:grid-cols-[0.7fr_1fr] lg:gap-16">
        <div>
          <h2 id="contact-title" className={sectionTitle}>Contact</h2>
          <p className="mt-3 max-w-xs leading-relaxed text-muted">Open to full-time roles and freelance projects.</p>
        </div>
        <div className="min-w-0 lg:self-end">
          {profile.email && (
            <a
              href={`mailto:${profile.email}`}
              className="inline-block max-w-full py-1 text-[clamp(1.125rem,4.6vw,2.25rem)] font-medium break-all tracking-tight underline decoration-line-strong underline-offset-[0.22em] transition-colors hover:text-accent hover:decoration-current"
            >
              {profile.email}
            </a>
          )}
          <ul className="mt-2 flex flex-wrap gap-x-6">
            <li>
              <a href={profile.links.linkedin} className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-muted transition-colors hover:text-fg hover:underline">
                <LinkedInIcon className="size-4" aria-hidden="true" />
                LinkedIn
              </a>
            </li>
            <li>
              <a href={profile.links.github} className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-muted transition-colors hover:text-fg hover:underline">
                <GitHubIcon className="size-4" aria-hidden="true" />
                GitHub
              </a>
            </li>
          </ul>
        </div>
      </section>
    </div>
  );
}
