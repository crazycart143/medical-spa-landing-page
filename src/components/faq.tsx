"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { Plus, Minus } from "lucide-react";

const faqs = [
    {
        question: "How do I know which treatment is right for me?",
        answer: "Every journey begins with a comprehensive consultation. Our licensed practitioners will analyze your skin type, discuss your goals, and recommend a personalized plan."
    },
    {
        question: "Is there downtime after laser treatments?",
        answer: "Downtime varies by treatment. Many of our procedures, like HydraFacial, have zero downtime. Others may require 24-48 hours of gentle care."
    },
    {
        question: "Are your practitioners licensed?",
        answer: "Yes, all our treatments are performed by board-certified medical professionals and licensed aesthetic technicians specializing in advanced medical aesthetics."
    },
    {
        question: "How long do results typically last?",
        answer: "Results vary. Injectables typically last 3-6 months, while skin rejuvenation results can be long-lasting with proper aftercare and maintenance sessions."
    }
];

export function FAQ() {
    const [activeIndex, setActiveIndex] = useState<number | null>(0);

    return (
        <section id="faq" className="py-24 bg-stone-50">
            <div className="container mx-auto px-4 md:px-6">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <span className="text-primary font-semibold tracking-widest uppercase text-sm mb-3 block">Inquiries</span>
                    <h2 className="text-4xl md:text-5xl font-serif font-bold text-stone-900 mb-6">Common Questions</h2>
                </div>

                <div className="max-w-3xl mx-auto space-y-4">
                    {faqs.map((faq, index) => (
                        <div key={index} className="border-b border-stone-200">
                            <button
                                onClick={() => setActiveIndex(activeIndex === index ? null : index)}
                                className="w-full py-6 flex justify-between items-center text-left focus:outline-none"
                                aria-expanded={activeIndex === index}
                                aria-controls={`faq-answer-${index}`}
                                id={`faq-question-${index}`}
                            >
                                <span className="text-xl font-serif font-bold text-stone-800">{faq.question}</span>
                                {activeIndex === index ? (
                                    <Minus className="w-5 h-5 text-primary" />
                                ) : (
                                    <Plus className="w-5 h-5 text-stone-400" />
                                )}
                            </button>
                            <AnimatePresence>
                                {activeIndex === index && (
                                    <motion.div
                                        id={`faq-answer-${index}`}
                                        role="region"
                                        aria-labelledby={`faq-question-${index}`}
                                        initial={{ height: 0, opacity: 0 }}
                                        animate={{ height: "auto", opacity: 1 }}
                                        exit={{ height: 0, opacity: 0 }}
                                        transition={{ duration: 0.3 }}
                                        className="overflow-hidden"
                                    >
                                        <p className="pb-6 text-stone-600 leading-relaxed">
                                            {faq.answer}
                                        </p>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
