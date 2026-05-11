"use client"
import Link from "next/link";
import { Reveal, Stagger, StaggerItem } from "./components/Reveal";
import { SiteLayout } from "./components/SiteLayout";
import { ArrowRight, Sparkles, Shield, Droplets, Zap, Check, Quote, Star } from "lucide-react";
import { motion } from "framer-motion";
import heroCar from "./assets/hero-car.jpg";
import washImg from "./assets/service-wash.jpg";
import polishImg from "./assets/service-polish.jpg";
import interiorImg from "./assets/service-interior.jpg";
import Image from 'next/image';

function Home() {
  return (
    
    <SiteLayout>
      {/* Hero */}
      <section className="relative min-h-[92vh] overflow-hidden bg-gradient-hero">
        <div className="absolute inset-0">
          <Image src={heroCar} alt="Detailed black sports car" width={1920} height={1080}
          className="w-full h-full object-cover opacity-70 animate-ken-burns"
          />;
          {/* <img src={heroCar} alt="Detailed black sports car" width={1920} height={1080}
               className="w-full h-full object-cover opacity-70 animate-ken-burns" /> */}
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
        </div>
        <div className="relative mx-auto max-w-7xl px-6 pt-32 pb-20 grid lg:grid-cols-2 gap-12 items-center min-h-[80vh]">
          <Reveal
            // initial="hidden"
            // animate="visible"
            // variants={{
            //   hidden: {},
            //   visible: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
            // }}
          >
            <motion.div
              variants={{ hidden: { opacity: 0, y: 16 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6 } } }}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/30 bg-primary/5 mb-6"
            >
              <Sparkles className="w-3 h-3 text-primary" />
              <span className="text-xs uppercase tracking-widest text-primary">Brooklyn's #1 Detail Studio</span>
            </motion.div>
            <motion.h1
              variants={{ hidden: { opacity: 0, y: 28 }, visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } } }}
              className="font-display text-6xl md:text-8xl lg:text-9xl leading-[0.85] mb-6"
            >
              Make it<br/>
              <span className="text-gradient-cyan">flawless.</span>
            </motion.h1>
            <motion.p
              variants={{ hidden: { opacity: 0, y: 16 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6 } } }}
              className="text-lg text-muted-foreground max-w-md mb-10"
            >
              Hand-applied ceramic coatings. Multi-stage paint correction. Interiors restored beyond factory.
            </motion.p>
            <motion.div
              variants={{ hidden: { opacity: 0, y: 16 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6 } } }}
              className="flex flex-wrap gap-4"
            >
              <Link href="/contact" className="inline-flex h-14 px-10 items-center gap-2 bg-gradient-cyan text-primary-foreground font-semibold uppercase tracking-widest text-sm hover:scale-105 transition-smooth shadow-glow rounded-sm">
                Book a Detail <ArrowRight className="w-4 h-4" />
              </Link>
              <Link href="/services" className="inline-flex h-14 px-10 items-center border border-primary/40 text-primary uppercase tracking-widest text-sm hover:bg-primary hover:text-primary-foreground transition-smooth rounded-sm">
                See Services
              </Link>
            </motion.div>
            <motion.div
              variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.1, delayChildren: 0.2 } } }}
              className="mt-12 grid grid-cols-3 gap-6 max-w-md"
            >
              {[["12+", "Years"], ["3,400", "Cars"], ["5.0★", "Rated"]].map(([n, l]) => (
                <motion.div
                  key={l}
                  variants={{ hidden: { opacity: 0, y: 12 }, visible: { opacity: 1, y: 0, transition: { duration: 0.5 } } }}
                >
                  <div className="font-display text-3xl text-primary">{n}</div>
                  <div className="text-xs uppercase tracking-widest text-muted-foreground">{l}</div>
                </motion.div>
              ))}
            </motion.div>
          </Reveal>
        </div>
      </section>

      {/* Services preview */}
      <section className="relative py-24 px-6">
        <div className="mx-auto max-w-7xl">
          <Reveal className="flex items-end justify-between mb-12 flex-wrap gap-4">
            <div>
              <span className="text-xs uppercase tracking-widest text-primary">What we do</span>
              <h2 className="font-display text-5xl md:text-7xl mt-2">The Craft</h2>
            </div>
            <Link href="/services" className="text-sm uppercase tracking-widest text-primary hover:underline flex items-center gap-2">
              All Services <ArrowRight className="w-4 h-4" />
            </Link>
          </Reveal>
          <Stagger className="grid md:grid-cols-3 gap-6" stagger={0.12}>
            {[
              { img: washImg, title: "Hand Wash & Decon", desc: "pH-neutral foam, clay bar, iron remover.", icon: Droplets },
              { img: polishImg, title: "Paint Correction", desc: "Multi-stage cut & polish. Swirl-free finish.", icon: Sparkles },
              { img: interiorImg, title: "Interior Restoration", desc: "Steam, leather conditioning, deep extraction.", icon: Zap },
            ].map((s) => (
              <StaggerItem key={s.title}>
                <motion.div
                  whileHover={{ y: -6 }}
                  transition={{ duration: 0.3, ease: "easeOut" }}
                  className="group relative overflow-hidden rounded-sm bg-surface border border-border hover:border-primary/50 transition-smooth h-full"
                >
                  <div className="aspect-[4/3] overflow-hidden">
                    <Image src={s.img} alt={s.title} loading="lazy" width={1024} height={1024}
                         className="w-full h-full object-cover group-hover:scale-110 transition-smooth duration-700" />
                  </div>
                  <div className="p-6">
                    <s.icon className="w-6 h-6 text-primary mb-3" />
                    <h3 className="font-display text-2xl tracking-wide mb-2">{s.title}</h3>
                    <p className="text-sm text-muted-foreground">{s.desc}</p>
                  </div>
                </motion.div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* Pricing */}
      <section className="relative py-24 px-6 bg-surface border-y border-border/50">
        <div className="mx-auto max-w-7xl">
          <Reveal className="text-center mb-14">
            <span className="text-xs uppercase tracking-widest text-primary">Pricing</span>
            <h2 className="font-display text-5xl md:text-7xl mt-2">Choose your <span className="text-gradient-cyan">package.</span></h2>
            <p className="mt-4 text-muted-foreground max-w-xl mx-auto">
              Transparent pricing. Every package is hand-executed in our climate-controlled studio.
            </p>
          </Reveal>
          <Stagger className="grid md:grid-cols-3 gap-6" stagger={0.12}>
            {[
              {
                name: "Essential",
                price: "$249",
                tagline: "The honest weekly refresh.",
                features: ["Two-bucket hand wash", "Wheels & tires dressed", "Interior vacuum & wipe-down", "Streak-free glass", "3–4 hours"],
                featured: false,
              },
              {
                name: "Signature",
                price: "$649",
                tagline: "Our most popular detail.",
                features: ["Everything in Essential", "Single-stage paint polish", "6-month sealant", "Leather condition & UV protect", "Engine bay refresh", "1 day in studio"],
                featured: true,
              },
              {
                name: "Concours",
                price: "$1,890",
                tagline: "Show-ready, judged-grade.",
                features: ["Multi-stage paint correction", "9H ceramic coating (3yr)", "Full interior deep extraction", "Wheels off detail", "Headlight restoration", "3–5 days in studio"],
                featured: false,
              },
            ].map((p) => (
              <StaggerItem key={p.name}>
                <motion.div
                  whileHover={{ y: -6 }}
                  transition={{ duration: 0.3, ease: "easeOut" }}
                  className={`relative h-full p-8 rounded-sm bg-background border transition-smooth flex flex-col ${
                    p.featured ? "border-primary shadow-glow" : "border-border hover:border-primary/40"
                  }`}
                >
                  {p.featured && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-gradient-cyan text-primary-foreground text-[10px] uppercase tracking-widest font-semibold rounded-sm">
                      Most Popular
                    </div>
                  )}
                  <div className="text-xs uppercase tracking-widest text-primary">{p.name}</div>
                  <div className="font-display text-5xl mt-3">{p.price}</div>
                  <p className="text-sm text-muted-foreground mt-2 mb-6">{p.tagline}</p>
                  <ul className="space-y-3 mb-8">
                    {p.features.map((f) => (
                      <li key={f} className="flex items-start gap-2 text-sm">
                        <Check className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                  <Link
                    href="/contact"
                    className={`mt-auto inline-flex h-12 items-center justify-center text-xs uppercase tracking-widest rounded-sm transition-smooth ${
                      p.featured
                        ? "bg-gradient-cyan text-primary-foreground font-semibold hover:scale-[1.02] shadow-glow"
                        : "border border-primary/40 text-primary hover:bg-primary hover:text-primary-foreground"
                    }`}
                  >
                    Book {p.name}
                  </Link>
                </motion.div>
              </StaggerItem>
            ))}
          </Stagger>
          <Reveal className="text-center mt-10">
            <Link href="/services" className="text-sm uppercase tracking-widest text-primary hover:underline inline-flex items-center gap-2">
              See full menu <ArrowRight className="w-4 h-4" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Testimonials */}
      <section className="relative py-24 px-6">
        <div className="mx-auto max-w-7xl">
          <Reveal className="flex items-end justify-between mb-12 flex-wrap gap-4">
            <div>
              <span className="text-xs uppercase tracking-widest text-primary">Client Voices</span>
              <h2 className="font-display text-5xl md:text-7xl mt-2">Recent <span className="text-gradient-cyan">reviews.</span></h2>
            </div>
            <Link href="/testimonials" className="text-sm uppercase tracking-widest text-primary hover:underline flex items-center gap-2">
              Read all <ArrowRight className="w-4 h-4" />
            </Link>
          </Reveal>
          <Stagger className="grid md:grid-cols-3 gap-6" stagger={0.12}>
            {[
              {
                name: "Marcus Chen",
                vehicle: "2022 Porsche 911 GT3",
                quote: "The depth of the paint after their ceramic coating is unreal. Six months in and water still beads like day one.",
              },
              {
                name: "Elena Rossi",
                vehicle: "2019 Ferrari 488 Pista",
                quote: "I've used three of the top shops in the tri-state. None come close to the finish these guys deliver. They are the standard.",
              },
              {
                name: "Sarah Whitfield",
                vehicle: "2020 Range Rover Autobiography",
                quote: "After two kids and a Labrador, I thought my interior was done. They brought it back to better than showroom.",
              },
            ].map((t) => (
              <StaggerItem key={t.name}>
                <motion.article
                  whileHover={{ y: -6 }}
                  transition={{ duration: 0.3, ease: "easeOut" }}
                  className="h-full p-8 bg-surface border border-border rounded-sm flex flex-col gap-5 hover:border-primary/40 transition-smooth"
                >
                  <Quote className="w-8 h-8 text-primary/60" />
                  <p className="text-foreground/90 leading-relaxed">{t.quote}</p>
                  <div className="flex gap-1">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                    ))}
                  </div>
                  <div className="mt-auto pt-5 border-t border-border/60">
                    <div className="font-display text-lg">{t.name}</div>
                    <div className="text-xs text-muted-foreground mt-1">{t.vehicle}</div>
                  </div>
                </motion.article>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* CTA */}
      <section className="relative py-32 px-6 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-cyan opacity-10" />
        <Reveal className="relative mx-auto max-w-4xl text-center">
          <Shield className="w-12 h-12 text-primary mx-auto mb-6 animate-float" />
          <h2 className="font-display text-5xl md:text-7xl mb-6">Protected. <span className="text-gradient-cyan">Forever.</span></h2>
          <p className="text-lg text-muted-foreground mb-10 max-w-2xl mx-auto">
            Our 9H ceramic coatings come with up to a 7-year warranty. Hydrophobic, UV-resistant, and dazzling.
          </p>
          <Link href="/contact" className="inline-flex h-14 px-10 items-center gap-2 bg-gradient-cyan text-primary-foreground font-semibold uppercase tracking-widest text-sm hover:scale-105 transition-smooth shadow-glow rounded-sm">
            Reserve Your Slot <ArrowRight className="w-4 h-4" />
          </Link>
        </Reveal>
      </section>
    </SiteLayout>
  );
}

export default Home;