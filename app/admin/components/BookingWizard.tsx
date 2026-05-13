"use client"

import { useEffect, useState } from "react";
import BookingForm from "./BookingForm";
import { useAppDispatch, useAppSelector } from "@/app/redux/hooks";
import { getBooking } from "@/app/redux/features/bookings/bookingsThunk";


export default function BookingWizard() {
    const [showBookingForm, setShowBookingForm] = useState(false);
    const { bookingsList, bookingsCount } = useAppSelector(state => state.bookings)
    const dispatch = useAppDispatch()

    useEffect(() => {
        dispatch(getBooking())
    }, [dispatch])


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
                            <th>Vehicle Number</th>
                            <th>Service</th>
                            <th>Date</th>
                            <th>Status</th>
                            <th>Amount</th>
                        </tr>
                    </thead>

                    <tbody>
                        {bookingsList?.map((booking: any) => (
                            <tr
                                key={booking?.id}
                                className="border-b border-white/5"
                            >
                                <td className="py-5 font-medium">
                                    {booking?.customer_name}
                                </td>

                                <td>{booking?.vehicle_brand + ", " + booking?.vehicle_model}</td>
                                <td>{booking?.vehicle_number}</td>
                                <td>{booking?.service_name}</td>
                                <td>{booking?.created_at}</td>

                                <td>
                                    <span
                                        className={`rounded-full px-3 py-1 capitalize text-xs font-semibold ${booking?.status == 'completed'
                                            ? 'bg-emerald-500/20 text-emerald-300'
                                            : booking.status == 'pending'
                                                ? 'bg-yellow-500/20 text-yellow-300'
                                                : 'bg-blue-500/20 text-blue-300'
                                            }`}
                                    >
                                        {booking?.status}
                                    </span>
                                </td>

                                <td className="font-semibold text-violet-300">
                                    ₹{booking?.amount || 0}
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