"use client"

import { useState } from "react";
import BookingForm from "./BookingForm";


const bookings = [
    {
        customer: 'Michael Turner',
        service: 'Ceramic Coating',
        vehicle: 'BMW M4',
        date: 'Today • 10:30 AM',
        status: 'In Progress',
        amount: '$680',
    },
    {
        customer: 'Daniel Reed',
        service: 'Paint Correction',
        vehicle: 'Tesla Model S',
        date: 'Today • 1:00 PM',
        status: 'Completed',
        amount: '$920',
    },
    {
        customer: 'Emma Brooks',
        service: 'PPF Installation',
        vehicle: 'Porsche 911',
        date: 'Tomorrow • 9:00 AM',
        status: 'Scheduled',
        amount: '$1,850',
    },
];

export default function BookingWizard() {
    const [showBookingForm, setShowBookingForm] = useState(false);


    return (
        <div className="mt-10 space-y-8">
            <div className="rounded-3xl border border-white/10 bg-white/5 p-6 overflow-hidden backdrop-blur-xl">
                <div className="flex items-center justify-between">
                    <div>
                        <h2 className="text-2xl">
                            Bookings Management
                        </h2>

                        <p className="mt-2 text-zinc-400">
                            Manage all scheduled and active detailing jobs.
                        </p>
                    </div>

                    <button
                        onClick={() => setShowBookingForm(!showBookingForm)}
                        className="rounded-2xl bg-violet-600 px-5 py-3 font-semibold shadow-lg shadow-violet-600/30"
                    >
                        {showBookingForm ? 'Close Form' : '+ New Booking'}
                    </button>
                </div>

                <table className="mt-8 w-full text-left">
                    <thead className="border-b border-white/10 text-zinc-400">
                        <tr>
                            <th className="py-4">Customer</th>
                            <th>Vehicle</th>
                            <th>Service</th>
                            <th>Date</th>
                            <th>Status</th>
                            <th>Amount</th>
                        </tr>
                    </thead>

                    <tbody>
                        {bookings.map((booking) => (
                            <tr
                                key={booking.customer}
                                className="border-b border-white/5"
                            >
                                <td className="py-5 font-medium">
                                    {booking.customer}
                                </td>

                                <td>{booking.vehicle}</td>
                                <td>{booking.service}</td>
                                <td>{booking.date}</td>

                                <td>
                                    <span className="rounded-full bg-violet-600/20 px-3 py-1 text-xs text-violet-300">
                                        {booking.status}
                                    </span>
                                </td>

                                <td className="font-semibold text-violet-300">
                                    {booking.amount}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {showBookingForm && (
                <BookingForm
                onClose={() => setShowBookingForm(false)}
               />
            )}
        </div>
    )
};