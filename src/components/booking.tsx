"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Calendar as CalendarIcon, Clock, ChevronRight, User, Mail, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Booking() {
    const [mounted, setMounted] = useState(false);
    const [selectedDate, setSelectedDate] = useState<number | null>(null);
    const [selectedTime, setSelectedTime] = useState<string | null>(null);
    const [isBooked, setIsBooked] = useState(false);
    const [bookedSlots, setBookedSlots] = useState<string[]>([]);

    const [dates, setDates] = useState<Date[]>([]);

    const times = [
        "09:00 AM", "10:00 AM", "11:00 AM",
        "01:00 PM", "02:00 PM", "03:00 PM",
        "04:00 PM", "05:00 PM"
    ];

    useEffect(() => {
        setMounted(true);
        const newDates = Array.from({ length: 14 }, (_, i) => {
            const d = new Date();
            d.setDate(d.getDate() + i);
            return d;
        });
        setDates(newDates);

        // Sample booked data: Some times today and tomorrow are already taken
        setBookedSlots([
            `${newDates[0].toDateString()}-10:00 AM`,
            `${newDates[0].toDateString()}-02:00 PM`,
            `${newDates[1].toDateString()}-09:00 AM`,
            `${newDates[1].toDateString()}-04:00 PM`,
            `${newDates[2].toDateString()}-11:00 AM`,
        ]);
    }, []);

    const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

    if (!mounted) return null;

    return (
        <section id="booking" className="py-24 bg-white relative overflow-hidden">
            {/* Decorative background elements */}
            <div className="absolute top-0 right-0 w-1/3 h-1/3 bg-primary/5 rounded-bl-[100px] -z-10" />
            <div className="absolute bottom-0 left-0 w-1/4 h-1/4 bg-primary/5 rounded-tr-[100px] -z-10" />

            <div className="container mx-auto px-4">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <span className="inline-block py-1 px-4 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-4 tracking-wider uppercase">
                            Reservations
                        </span>
                        <h2 className="text-4xl md:text-5xl font-serif font-bold text-stone-900 mb-6">
                            Book Your Transformation
                        </h2>
                        <p className="text-lg text-stone-600">
                            Select your preferred date and time for a consultation or treatment. Our specialists will confirm your appointment within 24 hours.
                        </p>
                    </motion.div>
                </div>

                <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Step 1: Select Date */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="bg-stone-50 rounded-3xl p-8 border border-stone-100 shadow-sm"
                    >
                        <div className="flex items-center gap-3 mb-8">
                            <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center text-primary">
                                <CalendarIcon className="w-5 h-5" />
                            </div>
                            <h3 className="text-xl font-serif font-bold">1. Select Date</h3>
                        </div>

                        <div className="grid grid-cols-7 gap-2 mb-4">
                            {days.map(day => (
                                <div key={day} className="text-center text-xs font-bold text-stone-400 uppercase">
                                    {day}
                                </div>
                            ))}
                        </div>

                        <div className="grid grid-cols-7 gap-2">
                            {dates.map((date, i) => {
                                const dateStr = date.toDateString();
                                const isFullyBooked = times.every(t => bookedSlots.includes(`${dateStr}-${t}`));
                                const hasSomeBookings = times.some(t => bookedSlots.includes(`${dateStr}-${t}`));

                                return (
                                    <button
                                        key={i}
                                        disabled={isFullyBooked}
                                        onClick={() => {
                                            setSelectedDate(i);
                                            setSelectedTime(null);
                                        }}
                                        className={`
                                            aspect-square rounded-xl flex flex-col items-center justify-center transition-all relative
                                            ${selectedDate === i
                                                ? "bg-primary text-white shadow-lg shadow-primary/30"
                                                : isFullyBooked
                                                    ? "bg-stone-100 text-stone-300 cursor-not-allowed"
                                                    : "bg-white text-stone-700 hover:bg-white hover:shadow-md border border-stone-100"}
                                        `}
                                    >
                                        <span className="text-sm font-bold">{date.getDate()}</span>
                                        {hasSomeBookings && !isFullyBooked && selectedDate !== i && (
                                            <div className="absolute bottom-1.5 w-1 h-1 bg-primary/40 rounded-full" />
                                        )}
                                        {isFullyBooked && (
                                            <span className="text-[8px] absolute bottom-1 font-bold uppercase opacity-50">Full</span>
                                        )}
                                    </button>
                                );
                            })}
                        </div>
                    </motion.div>

                    {/* Step 2: Select Time */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="bg-stone-50 rounded-3xl p-8 border border-stone-100 shadow-sm"
                    >
                        <div className="flex items-center gap-3 mb-8">
                            <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center text-primary">
                                <Clock className="w-5 h-5" />
                            </div>
                            <h3 className="text-xl font-serif font-bold">2. Select Time</h3>
                        </div>

                        <div className="grid grid-cols-2 gap-3">
                            {times.map((time) => {
                                const isTaken = selectedDate !== null && bookedSlots.includes(`${dates[selectedDate].toDateString()}-${time}`);
                                return (
                                    <button
                                        key={time}
                                        disabled={isTaken}
                                        onClick={() => setSelectedTime(time)}
                                        className={`
                                            py-3 px-4 rounded-xl text-sm font-medium transition-all border relative overflow-hidden
                                            ${selectedTime === time
                                                ? "bg-primary text-white border-primary shadow-lg shadow-primary/30"
                                                : isTaken
                                                    ? "bg-stone-100 text-stone-400 border-stone-100 cursor-not-allowed"
                                                    : "bg-white text-stone-700 border-stone-100 hover:border-primary/30"}
                                        `}
                                    >
                                        <span className={isTaken ? "opacity-50" : ""}>{time}</span>
                                        {isTaken && (
                                            <span className="absolute inset-0 flex items-center justify-center text-[10px] font-bold uppercase tracking-widest text-stone-400 bg-stone-100/80">
                                                Taken
                                            </span>
                                        )}
                                    </button>
                                );
                            })}
                        </div>
                    </motion.div>

                    {/* Step 3: Fast Details */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="bg-secondary text-white rounded-3xl p-8 shadow-2xl relative overflow-hidden"
                    >


                        <div className="relative z-10 h-full flex flex-col">
                            {isBooked ? (
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    className="flex flex-col items-center justify-center h-full text-center py-10"
                                >
                                    <div className="w-20 h-20 bg-primary/20 rounded-full flex items-center justify-center mb-6">
                                        <motion.div
                                            initial={{ scale: 0 }}
                                            animate={{ scale: 1 }}
                                            transition={{ type: "spring", damping: 12, stiffness: 200, delay: 0.2 }}
                                        >
                                            <svg className="w-10 h-10 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                                            </svg>
                                        </motion.div>
                                    </div>
                                    <h3 className="text-3xl font-serif font-bold mb-4">Confirmed!</h3>
                                    <p className="text-white/80 mb-8 px-4">
                                        Your appointment is set for <br />
                                        <span className="font-bold text-white">
                                            {selectedDate !== null && dates[selectedDate]?.toLocaleDateString('en-US', { month: 'long', day: 'numeric' })} at {selectedTime}
                                        </span>
                                    </p>
                                    <Button
                                        onClick={() => setIsBooked(false)}
                                        variant="outline"
                                        className="border-white/20 text-white hover:bg-white/10 hover:text-white rounded-xl"
                                    >
                                        Manage Booking
                                    </Button>
                                </motion.div>
                            ) : (
                                <>
                                    <h3 className="text-2xl font-serif font-bold mb-8">Your Appointment</h3>

                                    <div className="space-y-6 mb-8 grow">
                                        <div className="flex gap-4 items-start">
                                            <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center shrink-0">
                                                <User className="w-5 h-5" />
                                            </div>
                                            <input
                                                type="text"
                                                placeholder="Full Name"
                                                aria-label="Full Name"
                                                className="bg-transparent border-b border-white/20 w-full py-2 focus:outline-none focus:border-primary transition-colors placeholder:text-white/40"
                                            />
                                        </div>

                                        <div className="flex gap-4 items-start">
                                            <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center shrink-0">
                                                <Mail className="w-5 h-5" />
                                            </div>
                                            <input
                                                type="email"
                                                placeholder="Email Address"
                                                aria-label="Email Address"
                                                className="bg-transparent border-b border-white/20 w-full py-2 focus:outline-none focus:border-primary transition-colors placeholder:text-white/40"
                                            />
                                        </div>

                                        {selectedDate !== null && selectedTime && (
                                            <motion.div
                                                initial={{ opacity: 0, y: 10 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                className="p-4 bg-white/10 rounded-2xl border border-white/10"
                                            >
                                                <p className="text-xs text-white/60 mb-1">Selected Schedule</p>
                                                <p className="font-medium">
                                                    {dates[selectedDate].toLocaleDateString('en-US', { month: 'long', day: 'numeric' })} at {selectedTime}
                                                </p>
                                            </motion.div>
                                        )}
                                    </div>

                                    <Button
                                        onClick={() => {
                                            if (selectedDate !== null && selectedTime) {
                                                const slotKey = `${dates[selectedDate].toDateString()}-${selectedTime}`;
                                                setBookedSlots(prev => [...prev, slotKey]);
                                                setIsBooked(true);
                                            }
                                        }}
                                        disabled={!selectedDate || !selectedTime}
                                        size="lg"
                                        className="w-full bg-primary hover:bg-primary/90 text-white border-none py-7 text-lg rounded-2xl shadow-xl transition-transform active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
                                    >
                                        Confirm Booking
                                        <ChevronRight className="ml-2 w-5 h-5" />
                                    </Button>
                                    <p className="text-center text-xs text-white/40 mt-4">
                                        By booking, you agree to our privacy policy and terms of service.
                                    </p>
                                </>
                            )}
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
