"use client";
import { Star } from "lucide-react";
import { motion } from "framer-motion";

const testimonials = [
    {
        name: "Sarah Jenkins",
        role: "Regular Client",
        content: "Absolutely amazing experience. The staff is professional and the results from my laser treatment are incredible. Highly recommend!",
    },
    {
        name: "Michael Ross",
        role: "HydraFacial Fan",
        content: "The best medical spa experience. The facility is stunning and clean. My skin has never looked better after their HydraFacial treatment.",
    },
    {
        name: "Elena Rodriguez",
        role: "Injectables Client",
        content: "I was nervous about fillers, but the team here made me feel so comfortable. The results are natural and exactly what I wanted.",
    },
];

export function Testimonials() {
    return (
        <section id="testimonials" className="py-24 bg-stone-50">
            <div className="container mx-auto px-4 md:px-6">
                <div className="text-center mb-16">
                    <span className="text-primary font-semibold tracking-widest uppercase text-sm mb-3 block">Testimonials</span>
                    <h2 className="text-4xl md:text-5xl font-serif font-bold text-stone-900">Client Stories</h2>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    {testimonials.map((t, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.2, duration: 0.5 }}
                            viewport={{ once: true }}
                            className="bg-white p-8 rounded-2xl shadow-sm border border-stone-100 flex flex-col"
                        >
                            <div className="flex gap-1 text-amber-400 mb-6">
                                {[1, 2, 3, 4, 5].map(s => <Star key={s} className="w-4 h-4 fill-current" />)}
                            </div>
                            <p className="text-stone-600 mb-8 italic leading-relaxed grow">"{t.content}"</p>
                            <div>
                                <div className="font-bold text-stone-900 font-serif text-lg">{t.name}</div>
                                <div className="text-stone-400 text-sm uppercase tracking-wide">{t.role}</div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}
