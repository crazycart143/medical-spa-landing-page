"use client";

import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Image from "next/image";

export function Hero() {
    return (
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 pb-20">
            {/* Background Image */}
            <div className="absolute inset-0 z-0">
                <Image
                    src="/hero.png"
                    alt="Luxury Vera Medical Spa Interior"
                    fill
                    className="object-cover"
                    priority
                    sizes="100vw"
                    quality={75}
                />
                {/* Overlays for readability and atmosphere */}
                <div className="absolute inset-0 bg-white/40 mix-blend-overlay"></div>
                <div className="absolute inset-0 bg-linear-to-b from-white/90 via-white/40 to-white"></div>
                <div className="absolute inset-0 bg-linear-to-r from-white/60 via-transparent to-white/60"></div>
            </div>

            <div className="container relative z-10 px-4 md:px-6 flex flex-col items-center text-center">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="space-y-8 max-w-4xl"
                >
                    <div className="flex justify-center">
                        <span className="inline-block py-1.5 px-4 rounded-full bg-white/80 border border-stone-200 backdrop-blur-md text-stone-600 text-xs font-semibold tracking-[0.2em] uppercase shadow-sm">
                            Vera Medical Spa • Scientific Aesthetics
                        </span>
                    </div>

                    <h1 className="text-6xl md:text-8xl font-bold font-serif text-stone-900 leading-[1.1] tracking-tight drop-shadow-sm">
                        Elevate Your <br />
                        <span className="text-transparent bg-clip-text bg-linear-to-r from-primary to-amber-700 italic pr-2">Natural Beauty</span>
                    </h1>

                    <p className="text-lg md:text-2xl text-stone-700 max-w-2xl mx-auto font-light leading-relaxed drop-shadow-sm">
                        Where medical expertise meets luxury wellness. We specialize in non-invasive treatments that rejuvenate, restore, and refine.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 justify-center pt-8">
                        <Button size="lg" aria-label="Book an appointment" className="h-14 px-8 rounded-full text-lg shadow-xl shadow-amber-900/10 hover:shadow-2xl hover:scale-105 transition-all duration-300">
                            Book Appointment
                        </Button>
                        <Button variant="outline" size="lg" aria-label="View our treatments" className="h-14 px-8 rounded-full text-lg bg-white/60 backdrop-blur border-stone-300 hover:bg-white hover:border-stone-400">
                            View Treatments <ArrowRight className="w-5 h-5 ml-2" />
                        </Button>
                    </div>
                </motion.div>
            </div>

            {/* Scroll indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1, y: [0, 10, 0] }}
                transition={{ delay: 1, duration: 2, repeat: Infinity }}
                className="absolute bottom-4 left-1/2 -translate-x-1/2 text-stone-400 z-10"
            >
                <div className="w-6 h-10 border-2 border-current rounded-full flex justify-center p-1">
                    <div className="w-1 h-3 bg-current rounded-full" />
                </div>
            </motion.div>
        </section>
    );
}
