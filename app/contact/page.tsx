"use client"
import { useState } from "react";
import { SiteLayout } from "../components/SiteLayout";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { toast } from "sonner";
import { Toaster } from "../components/ui/sonner";

function Contact() {
  const [sent, setSent] = useState(false);
  return (
    <SiteLayout>
      <Toaster />
      <section className="pt-24 pb-12 px-6 bg-gradient-hero">
        <div className="mx-auto max-w-7xl">
          <span className="text-xs uppercase tracking-widest text-primary">Reserve</span>
          <h1 className="font-display text-6xl md:text-8xl mt-4">Book a <span className="text-gradient-cyan">detail.</span></h1>
        </div>
      </section>

      <section className="py-16 px-6">
        <div className="mx-auto max-w-7xl grid lg:grid-cols-[1fr_2fr] gap-12">
          <aside className="space-y-8">
            {[
              { icon: MapPin, t: "Studio", v: "14 Industrial Way\nBrooklyn, NY 11222" },
              { icon: Phone, t: "Call", v: "(555) 042-7890" },
              { icon: Mail, t: "Email", v: "hello@detailinglexicon.com" },
              { icon: Clock, t: "Hours", v: "Tue – Sat\n8:00am – 6:00pm" },
            ].map((i) => (
              <div key={i.t} className="flex gap-4">
                <div className="w-12 h-12 rounded-sm bg-primary/10 border border-primary/30 flex items-center justify-center shrink-0">
                  <i.icon className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <div className="text-xs uppercase tracking-widest text-primary mb-1">{i.t}</div>
                  <div className="text-sm whitespace-pre-line text-muted-foreground">{i.v}</div>
                </div>
              </div>
            ))}
          </aside>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              setSent(true);
              toast.success("Booking request received. We'll call within 24 hours.");
            }}
            className="p-8 md:p-10 bg-surface border border-border rounded-sm space-y-6"
          >
            <div className="grid md:grid-cols-2 gap-6">
              <Field label="Full name" name="name" required />
              <Field label="Phone" name="phone" type="tel" required />
            </div>
            <Field label="Email" name="email" type="email" required />
            <div className="grid md:grid-cols-2 gap-6">
              <Field label="Vehicle make & model" name="vehicle" required />
              <div>
                <label className="block text-xs uppercase tracking-widest text-primary mb-2">Package</label>
                <select className="w-full h-12 bg-background border border-border px-4 rounded-sm focus:border-primary outline-none transition-smooth">
                  <option>Essential — $249</option>
                  <option>Signature — $649</option>
                  <option>Concours — $1,890</option>
                  <option>Custom / Not Sure</option>
                </select>
              </div>
            </div>
            <div>
              <label className="block text-xs uppercase tracking-widest text-primary mb-2">Tell us about your car</label>
              <textarea rows={5} className="w-full bg-background border border-border p-4 rounded-sm focus:border-primary outline-none transition-smooth resize-none" placeholder="Year, color, condition, and what you'd like done..." />
            </div>
            <button type="submit" disabled={sent}
              className="w-full h-14 bg-gradient-cyan text-primary-foreground font-semibold uppercase tracking-widest text-sm rounded-sm hover:scale-[1.01] transition-smooth shadow-glow disabled:opacity-60">
              {sent ? "Request Sent" : "Reserve My Slot"}
            </button>
          </form>
        </div>
      </section>
    </SiteLayout>
  );
}

function Field({ label, name, type = "text", required }: { label: string; name: string; type?: string; required?: boolean }) {
  return (
    <div>
      <label className="block text-xs uppercase tracking-widest text-primary mb-2">{label}</label>
      <input name={name} type={type} required={required}
        className="w-full h-12 bg-background border border-border px-4 rounded-sm focus:border-primary outline-none transition-smooth" />
    </div>
  );
}

export default Contact
