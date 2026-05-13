"use client"
import React, { useEffect } from 'react'
import DashboardLayout from '../components/DashboardLayout';
import { useAppDispatch, useAppSelector } from '@/app/redux/hooks';
import { getServices, getServicesAdmin } from '@/app/redux/features/service/serviceThunk';
function Service() {
    const serviceAdminList = useAppSelector(state => state.service.serviceAdminList);
    const dispatch = useAppDispatch();

    useEffect(() => {
        dispatch(getServicesAdmin());
    }, [dispatch])

    return (
        <DashboardLayout
            title="Services"
            subtitle="Manage all scheduled detailing jobs."
        >
            <div className="mt-10 space-y-5">
                {serviceAdminList?.map((service: any) => (
                    <div
                        key={service?.name}
                        className="rounded-3xl border border-white/10 bg-white/5 p-6"
                    >
                        <div dangerouslySetInnerHTML={{ __html: service?.icon }} />
                        <div className="flex items-center justify-between">
                            <div>
                                <h2 className="text-2xl ">{service?.name}</h2>
                                <p className="mt-2 text-zinc-400">
                                    {service?.completed_bookings || 0} detailing jobs completed.
                                </p>
                            </div>

                            <div className="text-right">
                                <p className="text-3xl font-black text-violet-300">
                                    ₹{service?.total_revenue || 0}
                                </p>
                                <p className="text-sm text-zinc-500">Generated Revenue</p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </DashboardLayout>
    )
}

export default Service