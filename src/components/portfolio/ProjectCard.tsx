import { ExternalLink, Github } from "lucide-react";

export interface Project {
  title: string;
  tech: string[];
  description: string;
  website?: string;
  code: string;
}

export const ProjectCard = ({ project }: { project: Project }) => {
  return (
    <article className="group relative flex h-full flex-col rounded-2xl bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:scale-[1.02] hover:shadow-glow border border-border/60">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background:
            "radial-gradient(400px circle at var(--x,50%) var(--y,0%), hsl(var(--primary) / 0.12), transparent 60%)",
        }}
      />
      <h3 className="text-xl font-semibold text-foreground">{project.title}</h3>
      <div className="mt-3 flex flex-wrap gap-2">
        {project.tech.map((t) => (
          <span
            key={t}
            className="rounded-full border border-primary/40 bg-primary/10 px-3 py-1 text-xs text-primary"
          >
            {t}
          </span>
        ))}
      </div>
      <p className="mt-4 flex-1 text-sm leading-relaxed text-foreground/75">{project.description}</p>
      <div className="mt-6 flex flex-wrap gap-3">
        {project.website && (
          <a
            href={project.website}
            target="_blank"
            rel="noreferrer noopener"
            className="btn-shine inline-flex items-center gap-2 rounded-full border border-primary px-4 py-2 text-sm text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
          >
            <ExternalLink className="h-4 w-4" />
            Website
          </a>
        )}
        <a
          href={project.code}
          target="_blank"
          rel="noreferrer noopener"
          className="btn-shine inline-flex items-center gap-2 rounded-full border border-secondary px-4 py-2 text-sm text-secondary transition-colors hover:bg-secondary hover:text-secondary-foreground"
        >
          <Github className="h-4 w-4" />
          Code
        </a>
      </div>
    </article>
  );
};
