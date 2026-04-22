import { Github, Linkedin, Instagram, Mail } from "lucide-react";

const socials = [
  { href: "https://github.com/umachandra-30", icon: Github, label: "GitHub" },
  { href: "https://www.linkedin.com/in/uma-chandra-chakravaram", icon: Linkedin, label: "LinkedIn" },
  { href: "https://www.instagram.com/_.raju.___here/", icon: Instagram, label: "Instagram" },
  { href: "mailto:umachandra0539@gmail.com", icon: Mail, label: "Email" },
];

const navLinks = [
  { href: "#home", label: "Home" },
  { href: "#projects", label: "Projects" },
  { href: "#journey", label: "Journey" },
  { href: "#connect", label: "Connect" },
];

export const Footer = () => {
  const handleClick = (href: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <footer className="px-6 pb-10 pt-16">
      <div className="container">
        <div className="rounded-3xl glass p-8 text-center">
          <h3 className="text-2xl font-semibold text-neon-gradient">Uma Chandra</h3>
          <p className="mt-2 text-foreground/70">Passionate about Web Development</p>

          <ul className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm">
            {navLinks.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={handleClick(l.href)}
                  className="text-foreground/70 transition-colors hover:text-primary"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="mt-6 flex items-center justify-center gap-3">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noreferrer noopener"
                aria-label={s.label}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-primary/40 text-primary transition-all hover:bg-primary hover:text-primary-foreground hover:shadow-glow"
              >
                <s.icon className="h-4 w-4" />
              </a>
            ))}
          </div>

          <p className="mt-8 text-xs text-foreground/50">
            © {new Date().getFullYear()} Uma Chandra. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};
