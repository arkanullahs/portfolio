"use client";

import Image from "next/image";
import portrait from "../../assets/arkanullah-portrait.webp";
import Link from "next/link";
import { FileText, Github, Linkedin, Mail, MapPin } from "lucide-react";
import { site } from "@/config/site";
import { GlassButton } from "@/components/liquid-glass/glass-button";
import { useContactModal } from "@/components/contact-modal";

export function Hero() {
    const { open: openContact } = useContactModal();

    return (
        <section
            id="top"
            className="snap-major section-x relative pt-28 pb-12 sm:pt-36 sm:pb-20"
        >
            <div className="container-x grid grid-cols-[minmax(0,1fr)_clamp(4.75rem,18vw,7rem)] items-center gap-x-5 md:grid-cols-[minmax(0,1.35fr)_minmax(0,0.85fr)] md:gap-x-12 lg:gap-x-20">
                <header className="col-start-1 row-start-1 md:self-end">
                    <h1
                        className="text-balance text-[clamp(2.5rem,6vw,4.5rem)] font-semibold leading-[1.02] tracking-[-0.035em]"
                        style={{ color: "var(--color-1)" }}
                    >
                        {site.name}
                    </h1>
                    <p className="mt-3 text-sm leading-snug text-[var(--text-muted)] sm:text-base">
                        {site.role} <span aria-hidden>·</span> AUST 2026
                    </p>
                </header>
                <div className="relative col-start-2 row-start-1 aspect-[4/5] w-full overflow-hidden rounded-xl border border-[var(--glass-border-strong)] md:row-span-2 md:aspect-[5/6] md:max-w-[25rem] md:justify-self-end md:rounded-2xl">
                    <Image
                        src={portrait}
                        placeholder="blur"
                        alt="Portrait of Arkanullah Saad"
                        fill
                        sizes="(min-width: 1280px) 400px, (min-width: 768px) 34vw, 18vw"
                        className="object-cover object-[48%_31%]"
                        preload
                    />
                </div>
                <div className="col-span-2 row-start-2 md:col-span-1 md:self-start">
                    <p
                        className="mt-6 max-w-2xl text-pretty text-lg leading-relaxed sm:text-xl"
                        style={{ color: "var(--color-2)" }}
                    >
                        {site.tagline}
                    </p>

                    <p
                        className="mt-4 max-w-2xl text-base leading-relaxed"
                        style={{ color: "var(--text-muted)" }}
                    >
                        {site.seeking}
                    </p>

                    <div className="mt-9 grid grid-cols-2 gap-3 sm:flex sm:items-center">
                        <GlassButton onClick={openContact} className="!justify-center whitespace-nowrap px-4 sm:px-7">
                            <Mail className="h-4 w-4" aria-hidden />
                            Contact me
                        </GlassButton>
                        <GlassButton variant="ghost" asChild className="!justify-center whitespace-nowrap px-4 sm:px-7">
                            <a href={site.cv} download="Arkanullah-Saad-CV.pdf">
                                <FileText className="h-4 w-4" aria-hidden />
                                Download CV
                            </a>
                        </GlassButton>
                    </div>

                    <div
                        className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm"
                        style={{ color: "var(--text-muted)" }}
                    >
                        <Link
                            href={site.social.github}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1.5 transition-colors duration-200 hover:text-[var(--color-1)]"
                        >
                            <Github className="h-4 w-4" aria-hidden /> GitHub
                        </Link>
                        <Link
                            href={site.social.linkedin}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1.5 transition-colors duration-200 hover:text-[var(--color-1)]"
                        >
                            <Linkedin className="h-4 w-4" aria-hidden /> LinkedIn
                        </Link>
                        <span className="inline-flex items-center gap-1.5">
                            <MapPin className="h-4 w-4" aria-hidden /> {site.location}
                        </span>
                    </div>
                </div>
            </div>
        </section>
    );
}
