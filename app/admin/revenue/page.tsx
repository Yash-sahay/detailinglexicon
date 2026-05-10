import React from 'react'
import DashboardLayout from '../components/DashboardLayout';

const Revenue = () => {
    const monthlyRevenue = [
        { month: 'Jan', revenue: 12000 },
        { month: 'Feb', revenue: 14800 },
        { month: 'Mar', revenue: 16200 },
        { month: 'Apr', revenue: 18800 },
        { month: 'May', revenue: 22400 },
        { month: 'Jun', revenue: 26800 },
        { month: 'Jul', revenue: 31200 },
        { month: 'Aug', revenue: 35800 },
        { month: 'Sep', revenue: 38400 },
        { month: 'Oct', revenue: 42850 },
    ];

    const revenueInsights = [
        {
            label: 'Gross Revenue',
            value: '$42,850',
            growth: '+31%',
            positive: true,
        },
        {
            label: 'Net Profit',
            value: '$18,420',
            growth: '+18%',
            positive: true,
        },
        {
            label: 'Pending Payments',
            value: '$8,240',
            growth: '-4%',
            positive: false,
        },
        {
            label: 'Avg Ticket Size',
            value: '$684',
            growth: '+11%',
            positive: true,
        },
    ];

    const topRevenueServices = [
        {
            service: 'Ceramic Coating',
            revenue: '$18,420',
            percentage: '42%',
        },
        {
            service: 'PPF Installation',
            revenue: '$15,900',
            percentage: '31%',
        },
        {
            service: 'Paint Correction',
            revenue: '$11,240',
            percentage: '18%',
        },
        {
            service: 'Interior Detailing',
            revenue: '$7,880',
            percentage: '9%',
        },
    ];

    return (
        <DashboardLayout
            title="Revenue"
            subtitle="Manage all scheduled detailing jobs."
        >
            <div className="mt-10 space-y-8">
                {/* TOP CARDS */}
                <div className="grid gap-6 lg:grid-cols-4">
                    {revenueInsights.map((item) => (
                        <div
                            key={item.label}
                            className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl"
                        >
                            <div className="flex items-start justify-between">
                                <div>
                                    <p className="text-sm text-zinc-400">{item.label}</p>

                                    <h2 className="mt-3 text-4xl ">
                                        {item.value}
                                    </h2>
                                </div>

                                <span
                                    className={`rounded-full px-3 py-1 text-xs font-semibold ${item.positive
                                        ? 'bg-emerald-500/20 text-emerald-300'
                                        : 'bg-red-500/20 text-red-300'
                                        }`}
                                >
                                    {item.growth}
                                </span>
                            </div>

                            <div className="mt-6 h-2 overflow-hidden rounded-full bg-white/10">
                                <div
                                    className={`h-full rounded-full ${item.positive
                                        ? 'bg-gradient-to-r from-emerald-500 to-green-300'
                                        : 'bg-gradient-to-r from-red-500 to-orange-300'
                                        }`}
                                    style={{
                                        width: item.positive ? '78%' : '42%',
                                    }}
                                />
                            </div>
                        </div>
                    ))}
                </div>

                {/* REVENUE CHART */}
                <div className="grid gap-6 xl:grid-cols-3">
                    <div className="xl:col-span-2 rounded-3xl border border-white/10 bg-white/5 p-8">
                        <div className="flex items-center justify-between">
                            <div>
                                <h2 className="text-3xl ">
                                    Revenue Performance
                                </h2>

                                <p className="mt-2 text-zinc-400">
                                    Detailed monthly revenue growth overview.
                                </p>
                            </div>

                            <div className="rounded-2xl bg-black/30 px-4 py-2 text-sm text-zinc-300">
                                2026 Analytics
                            </div>
                        </div>

                        <div className="mt-10 flex h-[340px] items-end gap-4">
                            {monthlyRevenue.map((item) => (
                                <div
                                    key={item.month}
                                    className="flex flex-1 flex-col items-center gap-4"
                                >
                                    <div className="text-xs text-zinc-500">
                                        ${(item.revenue / 1000).toFixed(0)}k
                                    </div>

                                    <div
                                        style={{
                                            height: `${item.revenue / 140}px`,
                                        }}
                                        className="w-full rounded-t-3xl bg-gradient-to-t from-violet-700 via-violet-500 to-fuchsia-400 shadow-lg shadow-violet-600/20 transition-all hover:scale-105"
                                    />

                                    <span className="text-xs text-zinc-500">
                                        {item.month}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* SIDE INSIGHTS */}
                    <div className="space-y-6">
                        <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
                            <h2 className="text-2xl ">
                                Revenue Goal
                            </h2>

                            <div className="mt-8 flex items-center justify-center">
                                <div className="relative flex h-52 w-52 items-center justify-center rounded-full border-[18px] border-violet-500">
                                    <div className="text-center">
                                        <h3 className="text-5xl ">
                                            84%
                                        </h3>

                                        <p className="mt-2 text-sm text-zinc-400">
                                            Monthly Target
                                        </p>
                                    </div>
                                </div>
                            </div>

                            <div className="mt-6 rounded-2xl bg-black/30 p-4">
                                <div className="flex justify-between text-sm">
                                    <span className="text-zinc-400">
                                        Target
                                    </span>

                                    <span>$50,000</span>
                                </div>

                                <div className="mt-3 flex justify-between text-sm">
                                    <span className="text-zinc-400">
                                        Achieved
                                    </span>

                                    <span className="text-violet-300">
                                        $42,850
                                    </span>
                                </div>
                            </div>
                        </div>

                        <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
                            <h2 className="text-2xl ">
                                Payment Overview
                            </h2>

                            <div className="mt-6 space-y-4">
                                {[
                                    ['Paid Invoices', '$31,420'],
                                    ['Pending', '$8,240'],
                                    ['Refunded', '$1,180'],
                                    ['Overdue', '$2,010'],
                                ].map(([label, value]) => (
                                    <div
                                        key={label}
                                        className="flex items-center justify-between rounded-2xl bg-black/30 p-4"
                                    >
                                        <span className="text-zinc-400">
                                            {label}
                                        </span>

                                        <span className="font-semibold text-violet-300">
                                            {value}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                {/* LOWER SECTION */}
                <div className="grid gap-6 lg:grid-cols-2">
                    <div className="rounded-3xl border border-white/10 bg-white/5 p-8">
                        <h2 className="text-3xl ">
                            Top Revenue Services
                        </h2>

                        <div className="mt-8 space-y-6">
                            {topRevenueServices.map((service) => (
                                <div key={service.service}>
                                    <div className="mb-3 flex items-center justify-between">
                                        <div>
                                            <h3 className="">
                                                {service.service}
                                            </h3>

                                            <p className="text-sm text-zinc-500">
                                                {service.percentage} of total revenue
                                            </p>
                                        </div>

                                        <span className="text-lg  text-violet-300">
                                            {service.revenue}
                                        </span>
                                    </div>

                                    <div className="h-3 overflow-hidden rounded-full bg-white/10">
                                        <div
                                            className="h-full rounded-full bg-gradient-to-r from-violet-500 to-fuchsia-500"
                                            style={{
                                                width: service.percentage,
                                            }}
                                        />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="rounded-3xl border border-white/10 bg-white/5 p-8">
                        <h2 className="text-3xl ">
                            Revenue Insights
                        </h2>

                        <div className="mt-8 space-y-5">
                            {[
                                {
                                    title: 'Highest Revenue Day',
                                    value: 'Friday',
                                    description: '$5,240 generated',
                                },
                                {
                                    title: 'Most Profitable Service',
                                    value: 'Ceramic Coating',
                                    description: '42% profit margin',
                                },
                                {
                                    title: 'Average Monthly Growth',
                                    value: '+18%',
                                    description: 'Steady business scaling',
                                },
                                {
                                    title: 'Customer Retention',
                                    value: '71%',
                                    description: 'Repeat customers returning',
                                },
                            ].map((item) => (
                                <div
                                    key={item.title}
                                    className="rounded-3xl bg-black/30 p-5"
                                >
                                    <div className="flex items-center justify-between">
                                        <div>
                                            <p className="text-sm text-zinc-500">
                                                {item.title}
                                            </p>

                                            <h3 className="mt-2 text-2xl  text-violet-300">
                                                {item.value}
                                            </h3>
                                        </div>
                                    </div>

                                    <p className="mt-3 text-sm text-zinc-400">
                                        {item.description}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </DashboardLayout>
    );
}

export default Revenue