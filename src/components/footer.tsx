"use client";

import Link from "next/link";
import { Facebook, Instagram, Twitter, MapPin, Phone, Mail, Clock } from "lucide-react";

export function Footer() {
    return (
        <footer className="bg-stone-900 text-stone-300 py-20 font-light border-t border-stone-800">
            <div className="container mx-auto px-4 md:px-6 grid grid-cols-1 md:grid-cols-4 gap-12">

                {/* Brand */}
                <div className="space-y-6">
                    <Link href="/" className="block">
                        <span className="text-3xl font-serif font-bold text-white tracking-tighter">
                            Vera Medical Spa
                        </span>
                    </Link>
                    <p className="text-stone-400 leading-relaxed text-sm max-w-xs">
                        Empowering you to feel confident in your own skin through advanced medical aesthetics and personalized care.
                    </p>
                    <div className="flex gap-4 pt-2">
                        <Link href="#" aria-label="Follow us on Instagram" className="p-2 bg-stone-800 rounded-full hover:bg-primary hover:text-white transition-all"><Instagram className="w-4 h-4" /></Link>
                        <Link href="#" aria-label="Follow us on Facebook" className="p-2 bg-stone-800 rounded-full hover:bg-primary hover:text-white transition-all"><Facebook className="w-4 h-4" /></Link>
                        <Link href="#" aria-label="Follow us on Twitter" className="p-2 bg-stone-800 rounded-full hover:bg-primary hover:text-white transition-all"><Twitter className="w-4 h-4" /></Link>
                    </div>
                </div>

                {/* Links */}
                <div>
                    <h3 className="text-white font-serif text-lg mb-6">Quick Links</h3>
                    <ul className="space-y-3 text-sm">
                        <li><Link href="#" className="hover:text-primary transition-colors inline-block hover:translate-x-1 duration-200">About Us</Link></li>
                        <li><Link href="#" className="hover:text-primary transition-colors inline-block hover:translate-x-1 duration-200">Our Team</Link></li>
                        <li><Link href="#" className="hover:text-primary transition-colors inline-block hover:translate-x-1 duration-200">Services</Link></li>
                        <li><Link href="#" className="hover:text-primary transition-colors inline-block hover:translate-x-1 duration-200">Testimonials</Link></li>
                        <li><Link href="#" className="hover:text-primary transition-colors inline-block hover:translate-x-1 duration-200">Contact</Link></li>
                    </ul>
                </div>

                {/* Services */}
                <div>
                    <h3 className="text-white font-serif text-lg mb-6">Treatments</h3>
                    <ul className="space-y-3 text-sm">
                        <li><Link href="#" className="hover:text-primary transition-colors inline-block hover:translate-x-1 duration-200">Laser Hair Removal</Link></li>
                        <li><Link href="#" className="hover:text-primary transition-colors inline-block hover:translate-x-1 duration-200">HydraFacial</Link></li>
                        <li><Link href="#" className="hover:text-primary transition-colors inline-block hover:translate-x-1 duration-200">Botox & Dysport</Link></li>
                        <li><Link href="#" className="hover:text-primary transition-colors inline-block hover:translate-x-1 duration-200">Dermal Fillers</Link></li>
                        <li><Link href="#" className="hover:text-primary transition-colors inline-block hover:translate-x-1 duration-200">Skin Rejuvenation</Link></li>
                    </ul>
                </div>

                {/* Contact */}
                <div>
                    <h3 className="text-white font-serif text-lg mb-6">Contact Us</h3>
                    <ul className="space-y-4 text-sm">
                        <li className="flex items-start gap-3">
                            <MapPin className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                            <span>123 Wellness Way, Medical Suite<br />Premium Center, Health District</span>
                        </li>
                        <li className="flex items-center gap-3">
                            <Phone className="w-5 h-5 text-primary shrink-0" />
                            <span>(561) 555-0123</span>
                        </li>
                        <li className="flex items-center gap-3">
                            <Mail className="w-5 h-5 text-primary shrink-0" />
                            <span>hello@veramedspa.com</span>
                        </li>
                        <li className="flex items-start gap-3">
                            <Clock className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                            <span>Mon-Fri: 9am - 6pm<br />Sat: 10am - 4pm</span>
                        </li>
                    </ul>
                </div>

            </div>
            <div className="container mx-auto px-4 md:px-6 mt-16 pt-8 border-t border-stone-800 text-center text-xs text-stone-500">
                &copy; 2026 Vera Medical Spa. All rights reserved.
            </div>
        </footer>
    );
}
