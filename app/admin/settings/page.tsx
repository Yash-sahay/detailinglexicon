import React from 'react'
import DashboardLayout from '../components/DashboardLayout'

const Settings = () => {
    return (
        <DashboardLayout
            title="Settings"
            subtitle="Manage all scheduled detailing jobs."
        >
            <div className="mt-10 rounded-3xl border border-white/10 bg-white/5 p-8">
                <h2 className="text-3xl ">Business Settings</h2>

                <div className="mt-8 grid gap-6 lg:grid-cols-2">
                    <div>
                        <label className="mb-2 block text-sm text-zinc-400">
                            Business Name
                        </label>
                        <input
                            defaultValue="Detailing Lexicon"
                            className="w-full rounded-2xl border border-white/10 bg-black/40 px-5 py-4 outline-none focus:border-violet-500"
                        />
                    </div>

                    <div>
                        <label className="mb-2 block text-sm text-zinc-400">
                            Contact Email
                        </label>
                        <input
                            defaultValue="contact@detailinglexicon.com"
                            className="w-full rounded-2xl border border-white/10 bg-black/40 px-5 py-4 outline-none focus:border-violet-500"
                        />
                    </div>

                    <div>
                        <label className="mb-2 block text-sm text-zinc-400">
                            Phone Number
                        </label>
                        <input
                            defaultValue="+1 (929) 000-0000"
                            className="w-full rounded-2xl border border-white/10 bg-black/40 px-5 py-4 outline-none focus:border-violet-500"
                        />
                    </div>

                    <div>
                        <label className="mb-2 block text-sm text-zinc-400">
                            Business Address
                        </label>
                        <input
                            defaultValue="Brooklyn, New York"
                            className="w-full rounded-2xl border border-white/10 bg-black/40 px-5 py-4 outline-none focus:border-violet-500"
                        />
                    </div>
                </div>

                <button className="mt-8 rounded-2xl bg-violet-600 px-6 py-4 font-semibold shadow-lg shadow-violet-600/30">
                    Save Changes
                </button>
            </div>
        </DashboardLayout>
    )
}

export default Settings