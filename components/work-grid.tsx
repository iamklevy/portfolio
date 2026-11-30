"use client";

import { useState } from "react";
import { archive, categories, type Category, type Project } from "@/content/projects";
import { ProjectCard } from "./project-card";

type Filter = Category | "all";

export function WorkGrid({ projects }: { projects: Project[] }) {
  const [filter, setFilter] = useState<Filter>("all");
  const visible = filter === "all" ? projects : projects.filter((p) => p.category === filter);
  const tabs: { id: Filter; label: string; count: number }[] = [
    { id: "all", label: "All", count: projects.length },
    ...categories.map((c) => ({ ...c, count: projects.filter((p) => p.category === c.id).length })),
  ];

  return (
    <>
      <div role="group" aria-label="Filter projects" className="mb-6 flex flex-wrap gap-2">
        {tabs.map((t) => {
          const active = filter === t.id;
          return (
            <button
              key={t.id}
              type="button"
              aria-pressed={active}
              onClick={() => setFilter(t.id)}
              className={`flex min-h-11 items-center gap-2 rounded-full border px-4 py-2 text-sm transition ${
                active
                  ? "border-fg bg-fg text-bg"
                  : "border-line bg-tile text-muted hover:border-line-strong hover:text-fg"
              }`}
            >
              {t.label}
              <span className={`font-mono text-xs ${active ? "text-bg" : "text-muted"}`}>{t.count}</span>
            </button>
          );
        })}
      </div>

      <p role="status" className="sr-only">{visible.length} projects shown</p>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((project) => <ProjectCard key={project.slug} project={project} />)}
      </div>
      {filter === "all" && (
        <details className="mt-7 border-y border-line-strong">
          <summary className="cursor-pointer py-4 font-medium">Earlier projects on GitHub</summary>
          <ul className="grid gap-x-6 pb-4 sm:grid-cols-2 lg:grid-cols-3">
            {archive.map((project) => (
              <li key={project.title}>
                <a href={project.href} className="block rounded-lg px-2 py-3 hover:bg-tile">
                  <span className="block text-sm font-medium">{project.title}</span>
                  <span className="block text-sm text-muted">{project.stack} · {project.year}</span>
                </a>
              </li>
            ))}
          </ul>
        </details>
      )}
    </>
  );
}
