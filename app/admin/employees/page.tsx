import React from 'react'
import DashboardLayout from '../components/DashboardLayout'

const Employees = () => {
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
    return (
        <DashboardLayout
            title="Employees"
            subtitle="Manage all scheduled detailing jobs."
        >
            <div className="mt-10 grid gap-6 lg:grid-cols-3">
                {employees?.map((employee) => (
                    <div
                        key={employee.name}
                        className="rounded-3xl border border-white/10 bg-white/5 p-6"
                    >
                        <div className="h-16 w-16 rounded-2xl bg-violet-600 flex items-center justify-center text-2xl ">
                            {employee.name.charAt(0)}
                        </div>

                        <h2 className="mt-5 text-2xl ">{employee.name}</h2>
                        <p className="mt-1 text-violet-300">{employee.role}</p>

                        <div className="mt-6 space-y-3 text-sm">
                            <div className="flex justify-between">
                                <span className="text-zinc-400">Completed Jobs</span>
                                <span>{employee.jobs}</span>
                            </div>

                            <div className="flex justify-between">
                                <span className="text-zinc-400">Customer Rating</span>
                                <span>{employee.rating} ★</span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </DashboardLayout>
    )
}

export default Employees