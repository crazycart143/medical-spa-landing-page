"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { CheckCircle2 } from "lucide-react";

export function About() {
  const benefits = [
    "State-of-the-art medical technology",
    "Expert licensed practitioners",
    "Personalized treatment plans",
    "Tranquil, luxury environment",
  ];

  return (
    <section id="about" className="py-24 bg-stone-50 overflow-hidden">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          {/* Image Side */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="w-full lg:w-1/2 relative"
          >
            <div className="relative aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl">
              <Image
                src="/med_spa_interior.png"
                alt="Vera Medical Spa Interior"
                fill
                className="object-cover"
              />
            </div>
            {/* Decorative element */}
            <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-primary/10 rounded-full blur-3xl -z-10" />
            <div className="absolute -top-6 -left-6 w-48 h-48 bg-primary/10 rounded-full blur-3xl -z-10" />

            {/* Stats Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5, duration: 0.6 }}
              className="absolute bottom-10 -right-4 md:right-10 bg-white p-6 rounded-xl shadow-xl max-w-[200px]"
            >
              <p className="text-3xl font-bold text-primary mb-1">15+</p>
              <p className="text-sm text-stone-600 font-medium">Years of Excellence in Medical Aesthetics</p>
            </motion.div>
          </motion.div>

          {/* Content Side */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="w-full lg:w-1/2"
          >
            <span className="inline-block py-1 px-4 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-6 tracking-wider uppercase">
              About Vera Medical Spa
            </span>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-stone-900 mb-8 leading-tight">
              Where Science Meets <span className="text-primary italic">Serenity</span>
            </h2>
            <p className="text-lg text-stone-600 mb-8 leading-relaxed">
              At Vera Medical Spa, we believe that beauty is an art backed by science. Since 2010, we've been South Florida's premier destination for advanced aesthetic treatments, providing a sanctuary where medical expertise meets luxury relaxation.
            </p>
            <p className="text-lg text-stone-600 mb-10 leading-relaxed">
              Our team of board-certified professionals is dedicated to helping you achieve your aesthetic goals through personalized care and the latest innovations in skin rejuvenation and body contouring.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-primary" />
                  <span className="text-stone-700 font-medium">{benefit}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
