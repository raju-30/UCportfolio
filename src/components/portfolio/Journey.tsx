import { GraduationCap, Award } from "lucide-react";
import { useReveal } from "@/hooks/use-reveal";

const education = [
  { title: "SSC", school: "Sunshine High School", years: "2020 – 2021", score: "100%" },
  { title: "Intermediate", school: "Narayana Junior College", years: "2021 – 2023", score: "96.1%" },
  { title: "B.Tech", school: "VVIT", years: "2023 – Present", score: "CGPA: 7.9" },
];

const skills = ["HTML", "CSS", "JavaScript", "React", "Node.js", "SQL", "Git", "Vercel"];

const certificates = [
  {
    title: "Cybersecurity (NPTEL)",
    image: "https://res.cloudinary.com/dbo0t5d3t/image/upload/v1776749993/NPTEL_CYBERSECURITY_fv9svt.jpg",
    link: "https://drive.google.com/file/d/1IKOG_dDkGDKB0P-sqmJKmAKorGW-jZpW/view",
  },
  {
    title: "AWS Certificate",
    image: "https://res.cloudinary.com/dbo0t5d3t/image/upload/v1776749993/AWS_CERTIFICATE_m13lxr.jpg",
    link: "https://drive.google.com/file/d/1PRD6dv-QUV7JCANNlcUFyU9GoyICWqBP/view",
  },
  {
    title: "Learn4Good",
    image: "https://res.cloudinary.com/dbo0t5d3t/image/upload/v1776749993/L4G_njzm9s.jpg",
    link: "https://drive.google.com/file/d/1eaRFOyWMtStUaeTEax6FuzLc-nOHz-5L/view",
  },
];

export const Journey = () => {
  const ref = useReveal<HTMLDivElement>();
  return (
    <section id="journey" className="px-6 py-24">
      <div ref={ref} className="container reveal">
        <div className="mb-12 text-center">
          <p className="text-sm uppercase tracking-[0.3em] text-primary/80">About</p>
          <h2 className="mt-2 text-3xl font-semibold sm:text-4xl">
            My <span className="text-neon-gradient">Journey</span>
          </h2>
        </div>

        {/* Intro */}
        <p className="mx-auto max-w-3xl text-center text-base leading-relaxed text-foreground/80 sm:text-lg">
          Tech-enthusiastic B.Tech student passionate about software development, web
          technologies, and AI. Focused on building real-world projects and continuous learning.
        </p>

        {/* Education timeline */}
        <div className="mt-16">
          <h3 className="mb-8 flex items-center justify-center gap-2 text-xl font-semibold">
            <GraduationCap className="h-5 w-5 text-primary" />
            Education
          </h3>
          <ol className="relative mx-auto max-w-2xl border-l border-primary/30 pl-8">
            {education.map((e) => (
              <li key={e.title} className="relative mb-10 last:mb-0">
                <span className="absolute -left-[37px] top-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-primary shadow-glow animate-glow-pulse" />
                <div className="rounded-2xl bg-card p-5 border border-border/60 transition-all hover:shadow-glow hover:-translate-y-0.5">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h4 className="text-lg font-semibold text-foreground">{e.title}</h4>
                    <span className="text-sm text-secondary">{e.score}</span>
                  </div>
                  <p className="mt-1 text-foreground/75">{e.school}</p>
                  <p className="text-sm text-foreground/55">{e.years}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        {/* Skills */}
        <div className="mt-20 text-center">
          <h3 className="mb-6 text-xl font-semibold">Skills</h3>
          <div className="mx-auto flex max-w-2xl flex-wrap justify-center gap-3">
            {skills.map((s) => (
              <span
                key={s}
                className="rounded-full border border-primary/40 bg-card px-4 py-2 text-sm text-foreground/85 transition-all hover:border-primary hover:text-primary hover:shadow-glow"
              >
                {s}
              </span>
            ))}
          </div>
        </div>

        {/* Certificates */}
        <div className="mt-20">
          <h3 className="mb-8 flex items-center justify-center gap-2 text-xl font-semibold">
            <Award className="h-5 w-5 text-primary" />
            Certificates
          </h3>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {certificates.map((c) => (
              <a
                key={c.title}
                href={c.link}
                target="_blank"
                rel="noreferrer noopener"
                className="group overflow-hidden rounded-2xl bg-card border border-border/60 transition-all hover:-translate-y-1 hover:shadow-glow"
              >
                <div className="aspect-[4/3] overflow-hidden bg-muted">
                  <img
                    src={c.image}
                    alt={`${c.title} certificate`}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-4">
                  <h4 className="text-base font-medium text-foreground group-hover:text-primary">
                    {c.title}
                  </h4>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
