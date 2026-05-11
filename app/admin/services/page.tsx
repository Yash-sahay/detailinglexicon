"use client"
import React, { useEffect } from 'react'
import DashboardLayout from '../components/DashboardLayout';
import { useAppDispatch, useAppSelector } from '@/app/redux/hooks';
import { getServices } from '@/app/redux/features/service/serviceThunk';
function Service() {
    const serviceList = useAppSelector(state => state.service.serviceList);
    const dispatch = useAppDispatch();

    useEffect(() => {
        dispatch(getServices());
    }, [dispatch])
    const services = [
        {
            name: 'Ceramic Coating',
            jobs: 164,
            revenue: '$18,420',
        },
        {
            name: 'Paint Correction',
            jobs: 118,
            revenue: '$11,240',
        },
        {
            name: 'Interior Detailing',
            jobs: 204,
            revenue: '$7,880',
        },
        {
            name: 'PPF Protection',
            jobs: 52,
            revenue: '$15,900',
        },
    ];
    return (
        <DashboardLayout
            title="Services"
            subtitle="Manage all scheduled detailing jobs."
        >
            <div className="mt-10 space-y-5">
                {serviceList?.map((service: any) => (
                    <div
                        key={service?.name}
                        className="rounded-3xl border border-white/10 bg-white/5 p-6"
                    >
                        <div className="flex items-center justify-between">
                            <div>
                                <h2 className="text-2xl ">{service?.name}</h2>
                                <p className="mt-2 text-zinc-400">
                                    {service?.jobs || 0} detailing jobs completed.
                                </p>
                            </div>

                            <div className="text-right">
                                <p className="text-3xl font-black text-violet-300">
                                    {service.revenue}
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