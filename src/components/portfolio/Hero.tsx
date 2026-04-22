import { ArrowRight, FileText } from "lucide-react";
import { useTyping } from "@/hooks/use-typing";

export const Hero = () => {
  const typed = useTyping({ words: ["Web Developer", "Full Stack Learner", "Building Projects"] });

  const handleScroll = (id: string) => {
    document.querySelector(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center justify-center overflow-hidden px-6 pt-24"
    >
      {/* Backdrop glows */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-32 left-1/2 h-[520px] w-[520px] -translate-x-1/2 rounded-full opacity-40 blur-3xl"
        style={{ background: "radial-gradient(circle, hsl(var(--primary) / 0.55), transparent 60%)" }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute bottom-0 right-0 h-[380px] w-[380px] rounded-full opacity-30 blur-3xl"
        style={{ background: "radial-gradient(circle, hsl(var(--secondary) / 0.5), transparent 65%)" }}
      />

      <div className="relative z-10 mx-auto max-w-3xl text-center animate-fade-up">
        <p className="mb-4 text-lg text-foreground/70">Hi,</p>
        <h1 className="text-4xl font-semibold leading-tight sm:text-6xl md:text-7xl">
          I am <span className="text-neon-gradient">Uma Chandra</span>
        </h1>
        <div className="mt-6 flex h-10 items-center justify-center text-xl text-foreground/85 sm:text-2xl">
          <span className="caret">{typed}</span>
        </div>

        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <button
            onClick={() => handleScroll("#projects")}
            className="btn-shine group inline-flex items-center gap-2 rounded-full border border-primary bg-transparent px-7 py-3 text-base text-primary transition-all hover:bg-primary hover:text-primary-foreground hover:shadow-glow"
          >
            Let's Get Started
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </button>
          <a
            href="https://drive.google.com/file/d/1cw3hLx8YZX4WN5CAtRlNMiGIK6ltNuhA/view?usp=drive_link"
            target="_blank"
            rel="noreferrer noopener"
            className="btn-shine inline-flex items-center gap-2 rounded-full border border-secondary bg-transparent px-7 py-3 text-base text-secondary transition-all hover:bg-secondary hover:text-secondary-foreground hover:shadow-glow-secondary"
          >
            <FileText className="h-4 w-4" />
            View Resume
          </a>
        </div>
      </div>
    </section>
  );
};
