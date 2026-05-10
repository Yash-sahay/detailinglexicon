import { SiteLayout } from "../components/SiteLayout";
import { Award, Clock, Users } from "lucide-react";
import polish from "../assets/service-polish.jpg";
import Image from "next/image";
import Link from "next/link";

function About() {
  return (
    <SiteLayout>
      <section className="pt-24 pb-16 px-6 bg-gradient-hero">
        <div className="mx-auto max-w-7xl grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="text-xs uppercase tracking-widest text-primary">Our Story</span>
            <h1 className="font-display text-6xl md:text-8xl mt-4 leading-none">Built on <span className="text-gradient-cyan">obsession.</span></h1>
            <p className="mt-6 text-muted-foreground text-lg max-w-lg">
              Detailing Lexicon started in a one-bay garage in 2013. Today we run an 8,000 sq ft climate-controlled studio in Greenpoint — but we still treat every car the same way: like it's our own.
            </p>
          </div>
          <Image src={polish} alt="Detailer at work" loading="lazy" width={1024} height={1024}
               className="rounded-sm shadow-elegant aspect-[4/5] object-cover" />
        </div>
      </section>

      <section className="py-24 px-6">
        <div className="mx-auto max-w-7xl grid md:grid-cols-3 gap-8">
          {[
            { icon: Award, n: "12+", l: "Years Detailing" },
            { icon: Users, n: "3,400+", l: "Happy Owners" },
            { icon: Clock, n: "240h", l: "On the Concours Build" },
          ].map((s) => (
            <div key={s.l} className="p-8 border border-border bg-surface rounded-sm">
              <s.icon className="w-8 h-8 text-primary mb-4" />
              <div className="font-display text-5xl text-primary">{s.n}</div>
              <div className="text-sm uppercase tracking-widest text-muted-foreground mt-2">{s.l}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="py-24 px-6 border-t border-border/50">
        <div className="mx-auto max-w-4xl">
          <h2 className="font-display text-5xl md:text-6xl mb-12">The Process</h2>
          <ol className="space-y-12">
            {[
              ["01", "Consult", "We meet your car, listen to your goals, and write a treatment plan."],
              ["02", "Decontaminate", "Foam, clay, iron remover. Every contaminant out before we touch the paint."],
              ["03", "Correct", "Under controlled lighting, we polish away swirls and defects in stages."],
              ["04", "Protect", "Ceramic coating curing in our climate-controlled bay for 24+ hours."],
            ].map(([n, t, d]) => (
              <li key={n} className="grid md:grid-cols-[100px_1fr] gap-6 border-b border-border/50 pb-8">
                <div className="font-display text-5xl text-primary">{n}</div>
                <div>
                  <h3 className="font-display text-3xl tracking-wide mb-2">{t}</h3>
                  <p className="text-muted-foreground">{d}</p>
                </div>
              </li>
            ))}
          </ol>
          <div className="mt-12">
            <Link href="/contact" className="inline-flex h-14 px-10 items-center bg-gradient-cyan text-primary-foreground font-semibold uppercase tracking-widest text-sm hover:scale-105 transition-smooth shadow-glow rounded-sm">
              Start Your Consult
            </Link>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
export default About;
