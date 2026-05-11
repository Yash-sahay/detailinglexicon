"use client"
import React, { useEffect } from 'react'
import { SiteLayout } from '../components/SiteLayout';
import { Reveal, Stagger, StaggerItem } from '../components/Reveal';
import { motion } from "framer-motion";
import g1 from "../assets/gallery-1.jpg";
import g2 from "../assets/gallery-2.jpg";
import g3 from "../assets/gallery-3.jpg";
import hero from "../assets/hero-car.jpg";
import polish from "../assets/service-polish.jpg";
import interior from "../assets/service-interior.jpg";
import Image from 'next/image';
import { ArrowRight, Check } from 'lucide-react';
import Link from 'next/link';
import { services as specialty } from "../components/lib/services-data";
import { useAppDispatch, useAppSelector } from '../redux/hooks';
import { getServices } from '../redux/features/service/serviceThunk';

function Services() {
    const serviceList = useAppSelector(state => state.service.serviceList);
    const dispatch = useAppDispatch();

    useEffect(() => {
      dispatch(getServices());
    }, [dispatch])
    

    const tiers = [
        {
            name: "Essential",
            price: "399",
            desc: "A meticulous wash and refresh.",
            features: ["Two-bucket hand wash", "Wheel & tire deep clean", "Sealant top-coat", "Interior vacuum & wipe-down", "Glass cleaning"],
        },
        {
            name: "Signature",
            price: "799",
            desc: "Our most-loved package.",
            featured: true,
            features: ["Everything in Essential", "Clay bar decontamination", "Single-stage polish", "Leather conditioning", "Engine bay dressing", "6-month sealant"],
        },
        {
            name: "Concours",
            price: "1499",
            desc: "Full restoration. Showroom finish.",
            features: ["Everything in Signature", "Multi-stage paint correction", "9H ceramic coating (5-yr)", "Wheels off detail", "Interior steam & extraction", "PPF on impact zones"],
        },
    ];
    return (
        <SiteLayout>
            <section className="relative pt-24 pb-16 px-6 bg-gradient-hero">
                <Reveal className="mx-auto max-w-7xl">
                    <span className="text-xs uppercase tracking-widest text-primary">Packages</span>
                    <h1 className="font-display text-6xl md:text-8xl mt-4 max-w-3xl">Detail at every <span className="text-gradient-cyan">level.</span></h1>
                    <p className="mt-6 text-muted-foreground max-w-xl text-lg">From a quick refresh to a multi-day concours treatment — built around your vehicle.</p>
                </Reveal>
            </section>

            <section className="py-16 px-6">
                <Stagger className="mx-auto max-w-7xl grid md:grid-cols-3 gap-6" stagger={0.12}>
                    {tiers.map((t) => (
                        <StaggerItem key={t.name}>
                            <motion.div whileHover={{ y: -6 }} transition={{ duration: 0.3 }} className={`relative p-8 rounded-sm border transition-smooth h-full ${t.featured ? "border-primary bg-surface-elevated shadow-glow" : "border-border bg-surface hover:border-primary/40"}`}>
                                {t.featured && (
                                    <div className="absolute -top-3 left-8 px-3 py-1 bg-gradient-cyan text-primary-foreground text-[10px] font-semibold uppercase tracking-widest">Most Popular</div>
                                )}
                                <h3 className="font-display text-3xl tracking-wider">{t.name}</h3>
                                <p className="text-sm text-muted-foreground mt-1">{t.desc}</p>
                                <div className="mt-6 mb-6">
                                    <span className="font-display text-5xl text-primary">₹{t.price}</span>
                                    <span className="text-muted-foreground text-sm ml-2">starting</span>
                                </div>
                                <ul className="space-y-3 mb-8">
                                    {t.features.map((f) => (
                                        <li key={f} className="flex gap-3 text-sm">
                                            <Check className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                                            <span>{f}</span>
                                        </li>
                                    ))}
                                </ul>
                                <Link href="/contact" className={`block text-center h-12 leading-[3rem] uppercase tracking-widest text-xs rounded-sm transition-smooth ${t.featured ? "bg-gradient-cyan text-primary-foreground hover:scale-[1.02] shadow-glow" : "border border-primary/40 text-primary hover:bg-primary hover:text-primary-foreground"}`}>
                                    Book {t.name}
                                </Link>
                            </motion.div>
                        </StaggerItem>
                    ))}
                </Stagger>
            </section>

            <section className="py-24 px-6 border-t border-border/50">
                <div className="mx-auto max-w-7xl">
                    <Reveal className="flex items-end justify-between mb-12 flex-wrap gap-4">
                        <div>
                            <span className="text-xs uppercase tracking-widest text-primary">by Detailing Lexicon</span>
                            <h2 className="font-display text-4xl md:text-6xl mt-2">Specialty Services</h2>
                        </div>
                        <p className="text-muted-foreground max-w-md text-sm">
                            Book any service individually, or combine with a package for a tailored detail.
                        </p>
                    </Reveal>
                    <Stagger className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5" stagger={0.06}>
                        {serviceList?.map((s: any) => (
                            <StaggerItem key={s?.id}>
                                <motion.div whileHover={{ y: -4 }} transition={{ duration: 0.25 }} className="h-full">
                                    <Link
                                        href="/services/$slug"
                                        // params={{ slug: s.slug }}
                                        className="group p-6 rounded-sm border border-border bg-surface hover:border-primary/50 hover:bg-surface-elevated transition-smooth flex flex-col h-full"
                                    >
                                        <div dangerouslySetInnerHTML={{ __html: s?.icon }} />
                                        {/* {JSON.parse(JSON.stringify(s?.icon))} */}
                                        <h3 className="font-display text-2xl tracking-wide">{s?.name}</h3>
                                        <p className="text-sm text-muted-foreground mt-2 mb-5 flex-1">{s?.description}</p>
                                        <div className="flex items-center justify-between pt-4 border-t border-border/60">
                                            <span className="text-primary text-sm font-semibold uppercase tracking-widest">₹{s?.price}</span>
                                            <span className="text-xs uppercase tracking-widest text-muted-foreground group-hover:text-primary flex items-center gap-1 transition-smooth">
                                                Details <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-smooth" />
                                            </span>
                                        </div>
                                    </Link>
                                </motion.div>
                            </StaggerItem>
                        ))}
                    </Stagger>
                </div>
            </section>

            <section className="py-24 px-6 border-t border-border/50">
                <div className="mx-auto max-w-5xl">
                    <h2 className="font-display text-4xl md:text-6xl mb-12">Add-ons</h2>
                    <div className="grid sm:grid-cols-2 gap-x-12 gap-y-6">
                        {[
                            ["Headlight Restoration", "₹120"],
                            ["Engine Bay Detail", "₹150"],
                            ["Pet Hair Removal", "₹80+"],
                            ["Odor Bomb / Ozone", "₹95"],
                            ["Trim Restoration", "₹140"],
                            ["Convertible Top Treatment", "₹180"],
                            ["Chrome Polishing", "₹110"],
                            ["Overspray Removal", "₹220+"],
                            ["Water Spot Removal", "₹160"],
                            ["Carpet Shampoo & Extraction", "₹130"],
                        ].map(([n, p]) => (
                            <div key={n} className="flex justify-between border-b border-border/50 py-4">
                                <span>{n}</span>
                                <span className="text-primary font-semibold">{p}</span>
                            </div>
                        ))}
                    </div>
                    <div className="mt-12 text-center">
                        <Link href="/contact" className="inline-flex h-14 px-10 items-center gap-2 bg-gradient-cyan text-primary-foreground font-semibold uppercase tracking-widest text-sm hover:scale-105 transition-smooth shadow-glow rounded-sm">
                            Get a Custom Quote <ArrowRight className="w-4 h-4" />
                        </Link>
                    </div>
                </div>
            </section>
        </SiteLayout>
    );
}

export default Services