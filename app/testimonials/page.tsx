
import { SiteLayout } from "../components/SiteLayout";
import { Reveal, Stagger, StaggerItem } from "../components/Reveal";
import { Quote, Star } from "lucide-react";
import Link from "next/link";



const testimonials = [
  {
    name: "Marcus Chen",
    vehicle: "2022 Porsche 911 GT3",
    service: "Ceramic Coating",
    rating: 5,
    quote:
      "The depth of the paint after their ceramic coating is unreal. Six months in and water still beads like day one. Worth every penny.",
    location: "Manhattan, NY",
  },
  {
    name: "Sarah Whitfield",
    vehicle: "2020 Range Rover Autobiography",
    service: "Interior Deep Detail",
    rating: 5,
    quote:
      "After two kids and a Labrador, I thought my interior was done. They brought it back to better than showroom. I cried a little.",
    location: "Brooklyn, NY",
  },
  {
    name: "David Reyes",
    vehicle: "1969 Chevrolet Camaro SS",
    service: "Paint Correction",
    rating: 5,
    quote:
      "50 years of swirls, gone. The team explained every step and treated my car with the respect it deserved. True craftsmen.",
    location: "Queens, NY",
  },
  {
    name: "Priya Patel",
    vehicle: "2023 Tesla Model S Plaid",
    service: "PPF Full Front",
    rating: 5,
    quote:
      "Invisible install. No edges, no bubbles, no orange peel. The shop floor is cleaner than my kitchen. Obsessive in the best way.",
    location: "Jersey City, NJ",
  },
  {
    name: "James O'Sullivan",
    vehicle: "2021 Mercedes G63 AMG",
    service: "Signature Package",
    rating: 5,
    quote:
      "Booked the Signature, left with what felt like a brand new truck. Communication was on point — texts, photos, the works.",
    location: "Long Island, NY",
  },
  {
    name: "Elena Rossi",
    vehicle: "2019 Ferrari 488 Pista",
    service: "Concours Detail",
    rating: 5,
    quote:
      "I've used three of the top shops in the tri-state. None come close to the finish these guys deliver. They are the standard.",
    location: "Greenwich, CT",
  },
  {
    name: "Tony Alvarez",
    vehicle: "2024 Ford F-150 Raptor",
    service: "Hand Wash + Wheels Off",
    rating: 5,
    quote:
      "I beat this truck up on the trails every weekend. They make it look like it just rolled off the lot. Every. Single. Time.",
    location: "Staten Island, NY",
  },
  {
    name: "Rachel Kim",
    vehicle: "2018 BMW M4 Competition",
    service: "Window Tinting",
    rating: 5,
    quote:
      "Perfect lines, no purple, lifetime warranty honored without question. Will be sending my husband's car next.",
    location: "Hoboken, NJ",
  },
  {
    name: "Michael Brennan",
    vehicle: "2017 Audi R8 V10",
    service: "Headlight Restoration + Polish",
    rating: 5,
    quote:
      "Honest pricing, no upsells, and the work speaks for itself. Found my detailer for life.",
    location: "Brooklyn, NY",
  },
];

function Testimonials() {
  const avg = (testimonials.reduce((a, t) => a + t.rating, 0) / testimonials.length).toFixed(1);
  return (
    <SiteLayout>
      <section className="pt-24 pb-16 px-6 bg-gradient-hero">
        <div className="mx-auto max-w-7xl">
          <Reveal>
            <span className="text-xs uppercase tracking-widest text-primary">Voices</span>
            <h1 className="font-display text-6xl md:text-8xl mt-4 leading-none">
              What owners <span className="text-gradient-cyan">say.</span>
            </h1>
            <p className="mt-6 text-muted-foreground text-lg max-w-2xl">
              Honest reviews from collectors, enthusiasts, and daily drivers who trust us with their pride and joy.
            </p>
          </Reveal>
          <Reveal delay={0.15}>
            <div className="mt-10 flex flex-wrap items-center gap-8 text-sm">
              <div className="flex items-center gap-2">
                <div className="flex">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-primary text-primary" />
                  ))}
                </div>
                <span className="font-display text-2xl">{avg}</span>
                <span className="text-muted-foreground uppercase tracking-widest text-xs">Average</span>
              </div>
              <div className="text-muted-foreground uppercase tracking-widest text-xs">
                {testimonials.length}+ verified reviews
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="py-20 px-6">
        <div className="mx-auto max-w-7xl">
          <Stagger className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.map((t) => (
              <StaggerItem key={t.name}>
                <article className="h-full p-8 bg-surface border border-border rounded-sm flex flex-col gap-5 hover:border-primary/40 transition-smooth">
                  <Quote className="w-8 h-8 text-primary/60" />
                  <p className="text-foreground/90 leading-relaxed">{t.quote}</p>
                  <div className="flex gap-1">
                    {Array.from({ length: t.rating }).map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                    ))}
                  </div>
                  <div className="mt-auto pt-5 border-t border-border/60">
                    <div className="font-display text-lg">{t.name}</div>
                    <div className="text-xs uppercase tracking-widest text-primary mt-1">{t.service}</div>
                    <div className="text-xs text-muted-foreground mt-2">
                      {t.vehicle} · {t.location}
                    </div>
                  </div>
                </article>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="py-20 px-6 bg-surface border-y border-border/50">
        <div className="mx-auto max-w-3xl text-center">
          <Reveal>
            <h2 className="font-display text-4xl md:text-5xl">
              Your car deserves the same <span className="text-gradient-cyan">treatment.</span>
            </h2>
            <p className="mt-4 text-muted-foreground">
              Reserve your slot. We only take a handful of vehicles each week.
            </p>
            <Link
              href="/contact"
              className="inline-flex mt-8 h-14 px-10 items-center text-xs uppercase tracking-widest bg-gradient-cyan text-primary-foreground font-semibold hover:scale-105 transition-smooth shadow-glow rounded-sm"
            >
              Book Your Detail
            </Link>
          </Reveal>
        </div>
      </section>
    </SiteLayout>
  );
}

export default Testimonials;