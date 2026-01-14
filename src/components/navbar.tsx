"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";

export function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isOpen, setIsOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const navLinks = [
        { name: "Home", href: "/" },
        { name: "Services", href: "#services" },
        { name: "Result", href: "#gallery" },
        { name: "About", href: "#about" },
        { name: "Booking", href: "#booking" },
        { name: "Testimonials", href: "#testimonials" },
    ];

    return (
        <nav
            className={cn(
                "fixed top-0 w-full z-50 transition-all duration-300",
                isScrolled
                    ? "bg-white/90 backdrop-blur-md shadow-[0_2px_20px_-10px_rgba(0,0,0,0.1)] py-3"
                    : "bg-transparent py-5"
            )}
        >
            <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
                {/* Logo */}
                <Link href="/" className="flex items-center gap-2 group">
                    <div className="w-8 h-8 bg-primary rounded-tr-xl rounded-bl-xl group-hover:rotate-45 transition-transform duration-500" />
                    <span className={cn("text-2xl font-serif font-bold tracking-tight transition-colors",
                        isScrolled ? "text-stone-900" : "text-stone-900" /* Keep dark text for light hero */
                    )}>
                        Vera Medical Spa
                    </span>
                </Link>

                {/* Desktop Nav */}
                <div className="hidden md:flex items-center gap-8">
                    {navLinks.map((link) => (
                        <Link
                            key={link.name}
                            href={link.href}
                            className="text-stone-600 hover:text-primary font-medium tracking-wide transition-colors text-sm uppercase"
                        >
                            {link.name}
                        </Link>
                    ))}
                    <Link href="#booking">
                        <Button size="default" aria-label="Book an appointment now" className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-full px-6">
                            <Calendar className="w-4 h-4 mr-2" />
                            Book Now
                        </Button>
                    </Link>
                </div>

                {/* Mobile Toggle */}
                <button
                    className="md:hidden p-2 text-stone-700"
                    onClick={() => setIsOpen(!isOpen)}
                    aria-label="Toggle menu"
                >
                    {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                </button>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="md:hidden bg-white border-t border-stone-100 shadow-xl overflow-hidden"
                    >
                        <div className="flex flex-col p-6 gap-4">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.name}
                                    href={link.href}
                                    onClick={() => setIsOpen(false)}
                                    className="text-lg font-medium text-stone-800 py-3 border-b border-stone-100 last:border-0 hover:text-primary"
                                >
                                    {link.name}
                                </Link>
                            ))}
                            <Button className="w-full mt-4" size="lg" aria-label="Book Appointment">Book Appointment</Button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
}
