"use client"
import React from 'react'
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

function Gallery() {
    const items = [
        { src: g1, title: "GR Supra", tag: "Ceramic Coating" },
        { src: hero, title: "McLaren GT", tag: "Concours Detail" },
        { src: g2, title: "Range Rover Sport", tag: "Signature" },
        { src: polish, title: "Audi RS6", tag: "Paint Correction" },
        { src: g3, title: "1967 Mustang", tag: "Restoration" },
        { src: interior, title: "Bentley Continental", tag: "Interior Detail" },
    ];

    return (
        <SiteLayout>
            <section className="pt-24 pb-12 px-6 bg-gradient-hero">
                <Reveal className="mx-auto max-w-7xl">
                    <span className="text-xs uppercase tracking-widest text-primary">Recent Work</span>
                    <h1 className="font-display text-6xl md:text-8xl mt-4">The <span className="text-gradient-cyan">Gallery.</span></h1>
                </Reveal>
            </section>
            <section className="py-16 px-6">
                <Stagger className="mx-auto max-w-7xl grid md:grid-cols-2 lg:grid-cols-3 gap-4" stagger={0.08}>
                    {items?.map((it, i) => (
                        <StaggerItem key={i} className={i % 5 === 0 ? "lg:row-span-2" : ""}>
                            <motion.div whileHover={{ y: -4 }} transition={{ duration: 0.3 }} className="group relative overflow-hidden rounded-sm border border-border hover:border-primary transition-smooth h-full">
                                <Image src={it.src} alt={it.title} loading="lazy" width={1024} height={1280}
                                    className={`w-full object-cover group-hover:scale-105 transition-smooth duration-700 ${i % 5 === 0 ? "aspect-[3/4] lg:aspect-[3/5]" : "aspect-[4/3]"}`} />
                                <div className="absolute inset-0 bg-gradient-to-t from-background/95 via-background/20 to-transparent opacity-0 group-hover:opacity-100 transition-smooth flex flex-col justify-end p-6">
                                    <span className="text-xs uppercase tracking-widest text-primary">{it.tag}</span>
                                    <h3 className="font-display text-2xl tracking-wide">{it.title}</h3>
                                </div>
                            </motion.div>
                        </StaggerItem>
                    ))}
                </Stagger>
            </section>
        </SiteLayout>
    );
}

export default Gallery