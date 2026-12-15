import { ArrowUp } from "lucide-react";
import Navbar from "@/components/Navbar";
import Projects from "@/components/Projects";
import About from "@/components/About";
import Testimonials from "@/components/Testimonials";
import Contact from "@/components/Contact";
import CodeExamples, { getExamples } from "@/components/CodeExamples";
import { getClips } from "@/data/work";

export default function Home() {
  const examples = getExamples();
  return (
    <div id="home">
      <a className="skip" href="#portfolio">Skip to my work</a>
      <Navbar hasExamples={examples.length > 0} />
      <main className="wrap">
        <Projects clips={getClips()} />
        <CodeExamples examples={examples} />
        <About />
        <Testimonials />
        <Contact />
      </main>
      <footer className="wrap">
        © {new Date().getFullYear()} PowFPS1
        <a href="#home">Back to top <ArrowUp size={16} /></a>
      </footer>
    </div>
  );
}
