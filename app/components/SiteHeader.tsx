
import { useState } from "react";
import { Menu, X } from "lucide-react";
import logo from "../assets/logo.png";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";

const nav = [
  { to: "/", label: "Home" },
  { to: "/services", label: "Services" },
  { to: "/gallery", label: "Gallery" },
  { to: "/testimonials", label: "Testimonials" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  return (
    <header className="fixed top-0 inset-x-0 z-50 backdrop-blur-xl bg-background/70 border-b border-border/50">
      <div className="mx-auto max-w-7xl px-6 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center group" aria-label="Detailing Lexicon home">
          <Image src={logo} alt="Detailing Lexicon" className="h-9 w-auto group-hover:opacity-90 transition-smooth" />
        </Link>
        <nav className="hidden md:flex items-center gap-8">
          {nav?.map((n) => (
            <Link
              key={n?.to || ""}
              href={n?.to || ""}
              className={`text-sm uppercase ${n?.to === pathname ? "text-primary" : ""} tracking-widest text-muted-foreground hover:text-primary transition-smooth`}
              // activeProps={{ className: "text-primary" }}
              // activeOptions={{ exact: n.to === "/" }}
            >
              {n.label}
            </Link>
          ))}
        </nav>
        <Link
          href="/contact"
          className="hidden md:inline-flex h-10 px-6 items-center text-xs uppercase tracking-widest bg-gradient-cyan text-primary-foreground font-semibold hover:scale-105 transition-smooth shadow-glow rounded-sm"
        >
          Book Now
        </Link>
        <button className="md:hidden p-2" onClick={() => setOpen(!open)} aria-label="Menu">
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && (
        <div className="md:hidden border-t border-border/50 bg-background">
          <nav className="flex flex-col p-6 gap-4">
            {nav.map((n) => (
              <Link key={n.to} href={n?.to} onClick={() => setOpen(false)} className="text-sm uppercase tracking-widest">
                {n.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
