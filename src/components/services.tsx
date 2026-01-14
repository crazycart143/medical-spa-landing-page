"use client";

import { Button } from "@/components/ui/button";
import { Sparkles, Zap, ScanFace, Syringe, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import Link from "next/link";

const services = [
    {
        title: "Laser Hair Removal",
        description: "Experience smooth, silky skin with our advanced painless laser technology.",
        icon: Zap,
        color: "bg-amber-50 text-amber-600",
    },
    {
        title: "HydraFacial",
        description: "Cleanse, extract, and hydrate. The ultimate skin detox for an instant glow.",
        icon: Sparkles,
        color: "bg-teal-50 text-teal-700",
    },
    {
        title: "Injectables & Fillers",
        description: "Restore volume and smooth lines with Botox, Dysport, and premium dermal fillers.",
        icon: Syringe,
        color: "bg-rose-50 text-rose-600",
    },
    {
        title: "Skin Rejuvenation",
        description: "Microneedling and chemical peels to revitalize texture and tone tailored to your skin type.",
        icon: ScanFace,
        color: "bg-stone-100 text-stone-600",
    },
];

export function Services() {
    return (
        <section id="services" className="py-24 bg-white relative overflow-hidden">
            <div className="container mx-auto px-4 md:px-6 relative z-10">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <span className="text-primary font-semibold tracking-widest uppercase text-sm mb-3 block">Treatments</span>
                    <h2 className="text-4xl md:text-5xl font-serif font-bold text-stone-900 mb-6">Our Expertise</h2>
                    <p className="text-xl text-stone-500 font-light">
                        We offer a curated selection of medical-grade treatments performed by certified professionals.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {services.map((service, index) => (
                        <motion.div
                            key={service.title}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1, duration: 0.5 }}
                            viewport={{ once: true }}
                            className="group p-8 rounded-3xl bg-white border border-stone-100 shadow-sm hover:shadow-2xl hover:border-primary/20 transition-all duration-500 relative overflow-hidden"
                        >
                            <div className="absolute top-0 right-0 w-24 h-24 bg-linear-to-br from-stone-50 to-transparent rounded-bl-[100px] -mr-4 -mt-4 transition-all group-hover:scale-150 group-hover:bg-primary/5" />

                            <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 ${service.color} transition-transform group-hover:scale-110 duration-500`}>
                                <service.icon className="w-7 h-7" />
                            </div>

                            <h3 className="text-xl font-bold font-serif text-stone-900 mb-3 group-hover:text-primary transition-colors">{service.title}</h3>
                            <p className="text-stone-500 mb-8 leading-relaxed text-sm">
                                {service.description}
                            </p>

                            <Link href="#booking" className="flex items-center text-primary font-semibold text-sm group/btn cursor-pointer">
                                <span className="mr-2 group-hover/btn:underline underline-offset-4">Learn More</span>
                                <ArrowRight className="w-4 h-4 transform group-hover/btn:translate-x-1 transition-transform" />
                            </Link>
                        </motion.div>
                    ))}
                </div>

                <div className="mt-16 text-center">
                    <Button variant="outline" size="lg" className="rounded-full px-8 border-stone-300">
                        View All Services
                    </Button>
                </div>
            </div>
        </section>
    );
}
