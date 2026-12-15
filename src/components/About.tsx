import { ArrowUpRight } from "lucide-react";

export default function About() {
  return (
    <section className="split" id="about">
      <h2>About me</h2>
      <div className="prose">
        <p>I’m Pow. I started scripting on Roblox at 12. I’ve done over 50 commissions and worked on games with a combined 200M visits. Outside of Studio, I build websites and write homebrew for the Wii.</p>
        <div className="profiles">
          <a href="https://www.roblox.com/users/3365639978/profile">Roblox <ArrowUpRight /></a>
          <a href="https://github.com/PowFPS1">GitHub <ArrowUpRight /></a>
          <a href="https://x.com/PowFPS1">X <ArrowUpRight /></a>
        </div>
      </div>
    </section>
  );
}
