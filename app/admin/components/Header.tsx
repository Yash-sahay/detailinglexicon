"use client"
import { useState } from "react";
import BookingForm from "./BookingForm";
import { usePathname } from "next/navigation";

export default function Header({ title, subtitle }: any) {
    const [showBookingForm, setShowBookingForm] = useState(false);
    

    return (
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div>
                <p className="text-xs uppercase tracking-[0.25em] text-violet-400">
                    Car Detailing Business Overview
                </p>

                <h1 className="mt-3 text-4xl ">
                    {title}
                </h1>

                <p className="mt-2 max-w-2xl text-zinc-400">
                    {subtitle}
                </p>
            </div>

            <div className="flex items-center gap-4">
                <button className="rounded-2xl border border-violet-500/40 bg-violet-600/10 px-5 py-3 text-sm font-medium text-violet-300">
                    Export Reports
                </button>

                <button
                    onClick={() => setShowBookingForm(true)}
                    className="rounded-2xl bg-violet-600 px-5 py-3 text-sm font-semibold">
                    + Add Booking
                </button>
            </div>
            {showBookingForm && (
                <BookingForm
                    onClose={() => setShowBookingForm(false)}
                />
            )}
        </div>
    );
}