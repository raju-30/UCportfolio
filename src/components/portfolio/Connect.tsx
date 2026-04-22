import { Github, Linkedin, Instagram, Mail, Code2, Trophy } from "lucide-react";
import { useReveal } from "@/hooks/use-reveal";

const socials = [
  { label: "GitHub", href: "https://github.com/umachandra-30", icon: Github, handle: "@umachandra-30" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/uma-chandra-chakravaram", icon: Linkedin, handle: "uma-chandra-chakravaram" },
  { label: "Instagram", href: "https://www.instagram.com/_.raju.___here/", icon: Instagram, handle: "@_.raju.___here" },
  { label: "Email", href: "mailto:umachandra0539@gmail.com", icon: Mail, handle: "umachandra0539@gmail.com" },
];

const coding = [
  { label: "HackerRank", href: "https://www.hackerrank.com/umachandra4821", icon: Code2, handle: "umachandra4821" },
  { label: "CodeChef", href: "https://www.codechef.com/users/vvit23bq1a0539", icon: Trophy, handle: "vvit23bq1a0539" },
];

export const Connect = () => {
  const ref = useReveal<HTMLDivElement>();
  return (
    <section id="connect" className="px-6 py-24">
      <div ref={ref} className="container reveal">
        <div className="mb-12 text-center">
          <p className="text-sm uppercase tracking-[0.3em] text-primary/80">Reach Me</p>
          <h2 className="mt-2 text-3xl font-semibold sm:text-4xl">
            Let's <span className="text-neon-gradient">Connect</span>
          </h2>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {socials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noreferrer noopener"
              className="group glass flex flex-col items-start gap-3 rounded-2xl p-5 transition-all hover:-translate-y-1 hover:shadow-glow"
            >
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-primary/50 bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                <s.icon className="h-5 w-5" />
              </span>
              <div>
                <p className="text-base font-medium text-foreground">{s.label}</p>
                <p className="truncate text-sm text-foreground/65">{s.handle}</p>
              </div>
            </a>
          ))}
        </div>

        <h3 className="mt-16 text-center text-xl font-semibold">Coding Profiles</h3>
        <div className="mt-6 grid gap-5 sm:grid-cols-2">
          {coding.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noreferrer noopener"
              className="group glass flex items-center gap-4 rounded-2xl p-5 transition-all hover:-translate-y-1 hover:shadow-glow"
            >
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-secondary/50 bg-secondary/10 text-secondary transition-colors group-hover:bg-secondary group-hover:text-secondary-foreground">
                <s.icon className="h-6 w-6" />
              </span>
              <div>
                <p className="text-base font-medium text-foreground">{s.label}</p>
                <p className="text-sm text-foreground/65">{s.handle}</p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};
