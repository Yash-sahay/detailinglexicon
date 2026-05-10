import DashboardLayout from "../components/DashboardLayout";

export default function Customers() {
    const customers = [
        {
            name: 'Alex Cooper',
            source: 'Website',
            jobs: 4,
            spent: '$2,400',
        },
        {
            name: 'Ryan Foster',
            source: 'Walk-In',
            jobs: 2,
            spent: '$980',
        },
        {
            name: 'Chris Parker',
            source: 'Instagram',
            jobs: 7,
            spent: '$5,800',
        },
    ];
    return (
            <DashboardLayout
              title="Customers"
              subtitle="Manage all scheduled detailing jobs."
            >
        <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {customers.map((customer) => (
                <div
                    key={customer.name}
                    className="rounded-3xl border border-white/10 bg-white/5 p-6"
                >
                    <div className="h-14 w-14 rounded-2xl bg-violet-600 flex items-center justify-center text-xl ">
                        {customer.name.charAt(0)}
                    </div>

                    <h2 className="mt-5 text-2xl ">{customer.name}</h2>

                    <div className="mt-6 space-y-3 text-sm">
                        <div className="flex justify-between">
                            <span className="text-zinc-400">Lead Source</span>
                            <span>{customer.source}</span>
                        </div>

                        <div className="flex justify-between">
                            <span className="text-zinc-400">Completed Jobs</span>
                            <span>{customer.jobs}</span>
                        </div>

                        <div className="flex justify-between">
                            <span className="text-zinc-400">Total Spent</span>
                            <span className="text-violet-300">{customer.spent}</span>
                        </div>
                    </div>
                </div>
            ))}
        </div>
        </DashboardLayout>
    )
};