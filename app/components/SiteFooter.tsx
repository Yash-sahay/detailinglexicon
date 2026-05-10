
import {  Mail, Phone } from "lucide-react";
import logo from "../assets/logo.png";
import Link from "next/link";
import Image from "next/image";

export function SiteFooter() {
  return (
    <footer className="border-t border-border/50 bg-surface mt-24">
      <div className="mx-auto max-w-7xl px-6 py-16 grid gap-12 md:grid-cols-4">
        <div className="md:col-span-2">
          <Image src={logo} alt="Detailing Lexicon" className="h-10 w-auto mb-4" />
          <p className="text-muted-foreground max-w-md">
            Obsessive precision. Showroom-grade finishes. We treat every vehicle like a work of art.
          </p>
        </div>
        <div>
          <h4 className="text-sm uppercase tracking-widest text-primary mb-4">Studio</h4>
          <ul className="space-y-2 text-muted-foreground text-sm">
            <li><Link href="/services">Services</Link></li>
            <li><Link href="/gallery">Gallery</Link></li>
            <li><Link href="/about">About</Link></li>
            <li><Link href="/contact">Contact</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-sm uppercase tracking-widest text-primary mb-4">Visit</h4>
          <ul className="space-y-2 text-muted-foreground text-sm">
            <li className="flex items-center gap-2"><Phone className="w-4 h-4" /> (555) 042-7890</li>
            <li className="flex items-center gap-2"><Mail className="w-4 h-4" /> hello@detailinglexicon.com</li>
            <li>14 Industrial Way<br/>Brooklyn, NY 11222</li>
            <li className="flex gap-3 pt-2">
              {/* <Instagra className="w-5 h-5 hover:text-primary cursor-pointer transition-smooth" />
              <Facebook className="w-5 h-5 hover:text-primary cursor-pointer transition-smooth" /> */}
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border/50 py-6 text-center text-xs text-muted-foreground tracking-widest uppercase">
        © {new Date().getFullYear()} Detailing Lexicon
      </div>
    </footer>
  );
}
