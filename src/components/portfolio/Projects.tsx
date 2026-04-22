import { ProjectCard, type Project } from "./ProjectCard";
import { useReveal } from "@/hooks/use-reveal";

const projects: Project[] = [
  {
    title: "Food Landing Page",
    tech: ["HTML", "CSS", "JavaScript"],
    description: "Basic frontend project to understand UI, animations, and structure.",
    website: "https://ucsr-project1.vercel.app/",
    code: "https://github.com/umachandra-30/SCT_WD_1",
  },
  
  {
    title: "MediTrack",
    tech: ["React", "Express", "MongoDB"],
    description: "Patient record management system with appointment booking.",
    code: "https://github.com/umachandra-30/MediTrack",
  },
  {
    title: "Weather App",
    tech: ["HTML", "CSS", "JavaScript"],
    description: "Uses OpenWeather API to display real-time weather.",
    website: "https://ucweather.vercel.app/",
    code: "https://github.com/umachandra-30/weather",
  },
  {
    title: "GitQuest",
    tech: ["Python"],
    description: "RAG-based system using OpenAI API for Git query answering.",
    code: "https://github.com/umachandra-30/git-quest",
  },
];

export const Projects = () => {
  const ref = useReveal<HTMLDivElement>();
  return (
    <section id="projects" className="px-6 py-24">
      <div ref={ref} className="container reveal">
        <div className="mb-12 text-center">
          <p className="text-sm uppercase tracking-[0.3em] text-primary/80">Portfolio</p>
          <h2 className="mt-2 text-3xl font-semibold sm:text-4xl">
            Featured <span className="text-neon-gradient">Projects</span>
          </h2>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((p) => (
            <ProjectCard key={p.title} project={p} />
          ))}
        </div>
      </div>
    </section>
  );
};
