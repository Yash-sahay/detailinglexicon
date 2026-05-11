
"use client"

import { useAppSelector } from "@/app/redux/hooks";
import DashboardLayout from "../components/DashboardLayout";

const stats = [
    {
        title: 'Today Jobs',
        value: '28',
        change: '+12%',
        description: 'Compared to yesterday',
    },
    {
        title: 'Weekly Jobs',
        value: '146',
        change: '+18%',
        description: 'Compared to last week',
    },
    {
        title: 'Monthly Jobs',
        value: '612',
        change: '+24%',
        description: 'Compared to last month',
    },
    {
        title: 'Monthly Revenue',
        value: '$42,850',
        change: '+31%',
        description: 'Revenue growth',
    },
    {
        title: 'Cars In Queue',
        value: '18',
        change: '+6%',
        description: 'Waiting for detailing',
    },
    {
        title: 'Completed Jobs',
        value: '524',
        change: '+16%',
        description: 'Successfully delivered',
    },
    {
        title: 'Pending Payments',
        value: '$8,240',
        change: '-4%',
        description: 'Awaiting customer payment',
    },
    {
        title: 'Customer Satisfaction',
        value: '4.9★',
        change: '+2%',
        description: 'Average rating this month',
    },
];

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

const employees = [
    {
        name: 'John Carter',
        role: 'Senior Detailer',
        jobs: 42,
        rating: '4.9',
    },
    {
        name: 'David Miller',
        role: 'PPF Specialist',
        jobs: 28,
        rating: '4.8',
    },
    {
        name: 'Sophia Lewis',
        role: 'Interior Expert',
        jobs: 36,
        rating: '5.0',
    },
];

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

export default function AdminDashboard() {
    const user = useAppSelector((state: any) => state.auth.user);
    
    return (

         <DashboardLayout
              title={`Welcome ${user?.name || ""}`}
              subtitle="Manage your detailing business operations, track performance, revenue, bookings, and customer insights."
            >
        <>
            <div className="mt-10 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
                {stats.map((stat) => (
                    <div
                        key={stat.title}
                        className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-md"
                    >
                        <div className="flex items-start justify-between">
                            <div>
                                <p className="text-sm text-zinc-400">{stat.title}</p>
                                <h2 className="mt-3 text-4xl ">
                                    {stat.value}
                                </h2>
                            </div>

                            <span
                                className={`rounded-full px-3 py-1 text-xs font-semibold ${stat.change.includes('-')
                                        ? 'bg-red-500/20 text-red-300'
                                        : 'bg-violet-600/20 text-violet-300'
                                    }`}
                            >
                                {stat.change}
                            </span>
                        </div>

                        <p className="mt-4 text-sm text-zinc-500">
                            {stat.description}
                        </p>
                    </div>
                ))}
            </div>

            <div className="mt-8 grid gap-6 xl:grid-cols-3">
                <div className="xl:col-span-2 rounded-3xl border border-white/10 bg-white/5 p-6">
                    <div className="flex items-center justify-between">
                        <div>
                            <h2 className="text-2xl ">Revenue Overview</h2>
                            <p className="mt-2 text-zinc-400">
                                Revenue generated from all detailing services.
                            </p>
                        </div>

                        <div className="rounded-2xl bg-black/30 px-4 py-2 text-sm text-zinc-300">
                            Last 12 Months
                        </div>
                    </div>

                    <div className="mt-8 flex h-72 items-end gap-4">
                        {[35, 55, 48, 72, 64, 80, 62, 88, 95, 76, 98, 110].map(
                            (height, index) => (
                                <div
                                    key={index}
                                    className="flex flex-1 flex-col items-center gap-3"
                                >
                                    <div
                                        style={{ height: `${height * 2}px` }}
                                        className="w-full rounded-t-2xl bg-gradient-to-t from-violet-700 to-violet-400"
                                    />

                                    <span className="text-xs text-zinc-500">
                                        {['J', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D'][index]}
                                    </span>
                                </div>
                            )
                        )}
                    </div>
                </div>

                <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
                    <div className="flex items-center justify-between">
                        <h2 className="text-2xl ">Live Activity</h2>
                        <div className="h-3 w-3 rounded-full bg-green-500 animate-pulse" />
                    </div>

                    <div className="mt-6 space-y-4">
                        {[
                            'BMW M4 entered paint correction bay',
                            'Tesla Model S detailing completed',
                            'New walk-in customer registered',
                            'PPF booking confirmed for tomorrow',
                            'Customer payment received - $1,850',
                        ].map((item) => (
                            <div
                                key={item}
                                className="flex items-start gap-3 rounded-2xl bg-black/30 p-4"
                            >
                                <div className="mt-1 h-2 w-2 rounded-full bg-violet-500" />
                                <p className="text-sm text-zinc-300">{item}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <div className="mt-8 grid gap-6 xl:grid-cols-3">
                <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
                    <h2 className="text-2xl ">Business Insights</h2>

                    <div className="mt-6 space-y-4">
                        <div className="rounded-2xl bg-black/30 p-5">
                            <p className="text-zinc-400">Walk-In Registrations</p>
                            <h3 className="mt-2 text-4xl  text-violet-400">
                                198
                            </h3>
                        </div>

                        <div className="rounded-2xl bg-black/30 p-5">
                            <p className="text-zinc-400">Website Registrations</p>
                            <h3 className="mt-2 text-4xl  text-violet-400">
                                382
                            </h3>
                        </div>

                        <div className="rounded-2xl bg-black/30 p-5">
                            <p className="text-zinc-400">Returning Customers</p>
                            <h3 className="mt-2 text-4xl  text-violet-400">
                                71%
                            </h3>
                        </div>
                    </div>
                </div>

                <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
                    <h2 className="text-2xl ">Top Services</h2>

                    <div className="mt-6 space-y-5">
                        {services.slice(0, 4).map((service) => (
                            <div key={service.name}>
                                <div className="mb-2 flex items-center justify-between text-sm">
                                    <span>{service.name}</span>
                                    <span className="text-violet-300">
                                        {service.jobs} Jobs
                                    </span>
                                </div>

                                <div className="h-3 overflow-hidden rounded-full bg-white/10">
                                    <div
                                        style={{ width: `${Math.min(service.jobs / 2, 100)}%` }}
                                        className="h-full rounded-full bg-gradient-to-r from-violet-500 to-fuchsia-500"
                                    />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
                    <h2 className="text-2xl ">Team Performance</h2>

                    <div className="mt-6 space-y-4">
                        {employees.map((employee) => (
                            <div
                                key={employee.name}
                                className="flex items-center justify-between rounded-2xl bg-black/30 p-4"
                            >
                                <div className="flex items-center gap-3">
                                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-violet-600 ">
                                        {employee.name.charAt(0)}
                                    </div>

                                    <div>
                                        <p className="font-semibold">{employee.name}</p>
                                        <p className="text-sm text-zinc-500">
                                            {employee.role}
                                        </p>
                                    </div>
                                </div>

                                <div className="text-right">
                                    <p className=" text-violet-300">
                                        {employee.jobs} Jobs
                                    </p>
                                    <p className="text-xs text-zinc-500">
                                        {employee.rating} ★ Rating
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <div className="mt-8 rounded-3xl border border-white/10 bg-white/5 p-6 overflow-hidden">
                <div className="flex items-center justify-between">
                    <div>
                        <h2 className="text-2xl ">Recent Bookings</h2>
                        <p className="mt-2 text-zinc-400">
                            Latest detailing appointments and service updates.
                        </p>
                    </div>

                    <button
                        // onClick={() => setActiveTab('Bookings')}
                        className="rounded-2xl border border-violet-500/30 bg-violet-600/10 px-4 py-2 text-sm text-violet-300 hover:bg-violet-600/20"
                    >
                        View All
                    </button>
                </div>

                <div className="mt-6 overflow-x-auto">
                    <table className="w-full text-left">
                        <thead className="border-b border-white/10 text-zinc-400 text-sm">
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
                                    <td className="py-5 font-medium">{booking.customer}</td>
                                    <td className="text-zinc-300">{booking.vehicle}</td>
                                    <td className="text-zinc-300">{booking.service}</td>
                                    <td className="text-zinc-400">{booking.date}</td>
                                    <td>
                                        <span
                                            className={`rounded-full px-3 py-1 text-xs font-semibold ${booking.status === 'Completed'
                                                    ? 'bg-emerald-500/20 text-emerald-300'
                                                    : booking.status === 'In Progress'
                                                        ? 'bg-yellow-500/20 text-yellow-300'
                                                        : 'bg-blue-500/20 text-blue-300'
                                                }`}
                                        >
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
            </div>
        </>
        </DashboardLayout>
    )
};