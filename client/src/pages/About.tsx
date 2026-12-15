import { Link } from "wouter";
import { ArrowRight } from "lucide-react";

export default function About() {
  return (
    <article className="bio">
      <img src="/cheick-avatar.jpg" alt="Cheick Diakite" />
      <p className="caption">Boston, Massachusetts</p>
      <h2>I’m Cheick Diakite.</h2>
      <p>I’m a technologist at Bain &amp; Company, where I help private equity firms evaluate software businesses in the age of AI. I still write code as part of technology due diligence.</p>
      <p>I played running back at Bentley University, where I studied finance and computer science. I started in investment banking, moved into private equity, then left to start my own company. I’m back in the corporate world now, but I’m always tinkering and building.</p>
      <h3>What I care about</h3>
      <p>I’m grateful I could take that risk. I think a lot about how many people have an idea they’d love to pursue but can’t afford to miss a paycheck.</p>
      <p>I want the time we save with technology to give people more say over their own lives. Sometimes that means the freedom to change careers. Sometimes it means taking a parent to the doctor on a Tuesday afternoon without worrying about making rent.</p>
      <div className="actions">
        <Link className="text-link" href="/contact">Say hello <ArrowRight /></Link>
        <Link className="text-link" href="/resume">Résumé <ArrowRight /></Link>
      </div>
    </article>
  );
}
