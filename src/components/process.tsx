"use client";

import { motion } from "framer-motion";

export function Process() {
    const steps = [
        {
            number: "01",
            title: "Consultation",
            description: "Meet with our experts to discuss your goals and create a personalized treatment plan."
        },
        {
            number: "02",
            title: "Treatment",
            description: "Experience your transformation with our state-of-the-art medical technology."
        },
        {
            number: "03",
            title: "Aftercare",
            description: "Receive detailed guidance and support to maintain and enhance your results."
        }
    ];

    return (
        <section className="py-24 bg-secondary text-white relative overflow-hidden">
            {/* Decorative patterns */}
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5"></div>

            <div className="container mx-auto px-4 relative z-10">
                <div className="text-center max-w-2xl mx-auto mb-16">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6">Your Journey to Radiance</h2>
                        <p className="text-lg text-white/70 italic">A seamless experience from start to finish.</p>
                    </motion.div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                    {steps.map((step, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.2 }}
                            className="relative"
                        >

                            <div className="relative z-10">
                                <h3 className="text-2xl font-serif font-bold mb-4 flex items-center gap-4">
                                    <span className="w-10 h-10 rounded-full border border-primary/30 flex items-center justify-center text-sm font-bold text-primary">
                                        {step.number}
                                    </span>
                                    {step.title}
                                </h3>
                                <p className="text-white/70 leading-relaxed pl-14">
                                    {step.description}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
