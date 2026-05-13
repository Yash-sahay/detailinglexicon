"use client"
import { useEffect } from "react";
import DashboardLayout from "../components/DashboardLayout";
import { useAppDispatch, useAppSelector } from "@/app/redux/hooks";
import { getCustomers } from "@/app/redux/features/auth/authThunk";

export default function Customers() {
    const dispatch = useAppDispatch()
    const { customers } = useAppSelector(state => state.auth)
   


    useEffect(() => {
        dispatch(getCustomers())
    }, [dispatch])


    return (
        <DashboardLayout
            title="Customers"
            subtitle="Manage all scheduled detailing jobs."
        >
            <div className="mt-10 grid gap-6 lg:grid-cols-3">
                {customers.length > 0 && customers?.map((customer: any) => (
                    <div
                        key={customer?.id}
                        className="rounded-3xl border border-white/10 bg-white/5 p-6"
                    >
                        <div className="h-14 w-14 rounded-2xl bg-violet-600 flex items-center justify-center text-xl ">
                            {customer?.name?.charAt(0)}
                        </div>

                        <h2 className="mt-5 text-2xl ">{customer?.name}</h2>

                        <div className="mt-6 space-y-3 text-sm">
                            <div className="flex justify-between">
                                <span className="text-zinc-400">Lead Source</span>
                                <span>{customer?.lead_sources?.[0]}</span>
                            </div>

                            <div className="flex justify-between">
                                <span className="text-zinc-400">Completed Jobs</span>
                                <span>{customer?.completed_bookings}</span>
                            </div>

                            <div className="flex justify-between">
                                <span className="text-zinc-400">Total Spent</span>
                                <span className="text-violet-300">₹{customer?.total_spent || 0}</span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </DashboardLayout>
    )
};