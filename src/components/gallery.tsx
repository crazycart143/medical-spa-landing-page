"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

const galleryItems = [
    {
        title: "Skin Rejuvenation",
        description: "Visible improvement in texture and tone after 3 sessions.",
        image: "/images/result-1.png",
    },
    {
        title: "Facial Sculpting",
        description: "Natural-looking lift and volume restoration.",
        image: "/images/result-2.png",
    },
    {
        title: "Laser Precision",
        description: "Permanent reduction with our state-of-the-art technology.",
        image: "/med_spa_interior.png", // Reusing this for now or could generate more
    }
];

export function Gallery() {
    return (
        <section id="gallery" className="py-24 bg-white">
            <div className="container mx-auto px-4 md:px-6">
                <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
                    <div className="max-w-2xl">
                        <span className="text-primary font-semibold tracking-widest uppercase text-sm mb-3 block">Results</span>
                        <h2 className="text-4xl md:text-5xl font-serif font-bold text-stone-900 mb-6">Real Transformations</h2>
                        <p className="text-lg text-stone-500 font-light">
                            Witness the remarkable results our clients achieve through our science-backed aesthetic treatments.
                        </p>
                    </div>
                    <Link href="#gallery">
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            className="pb-2 border-b-2 border-primary text-primary font-bold cursor-pointer bg-transparent"
                            aria-label="View our full gallery of transformations"
                        >
                            View Full Gallery
                        </motion.button>
                    </Link>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {galleryItems.map((item, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1, duration: 0.6 }}
                            viewport={{ once: true }}
                            className="group relative overflow-hidden rounded-3xl aspect-3/4"
                        >
                            <Image
                                src={item.image}
                                alt={item.title}
                                fill
                                className="object-cover transition-transform duration-700 group-hover:scale-110"
                            />
                            <div className="absolute inset-0 bg-linear-to-t from-stone-900/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-8">
                                <h3 className="text-white text-2xl font-serif font-bold mb-2">{item.title}</h3>
                                <p className="text-white/80 text-sm leading-relaxed">{item.description}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
