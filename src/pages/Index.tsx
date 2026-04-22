import { Navbar } from "@/components/portfolio/Navbar";
import { Hero } from "@/components/portfolio/Hero";
import { Projects } from "@/components/portfolio/Projects";
import { Journey } from "@/components/portfolio/Journey";
import { Connect } from "@/components/portfolio/Connect";
import { Footer } from "@/components/portfolio/Footer";

const Index = () => {
  return (
    <main className="min-h-screen font-serif text-foreground">
      <Navbar />
      <Hero />
      <Projects />
      <Journey />
      <Connect />
      <Footer />
    </main>
  );
};

export default Index;
