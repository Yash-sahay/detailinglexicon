import React from 'react'
import DashboardLayout from '../components/DashboardLayout'

const Analytics = () => {
  return (
     <DashboardLayout
          title="Analytics"
          subtitle="Manage all scheduled detailing jobs."
        >
       <div className="mt-10 grid gap-6 lg:grid-cols-2">
      <div className="rounded-3xl border border-white/10 bg-white/5 p-8">
        <h2 className="text-2xl ">Conversion Rate</h2>
        <div className="mt-8 flex items-center justify-center">
          <div className="flex h-64 w-64 items-center justify-center rounded-full border-[18px] border-violet-500 text-6xl ">
            74%
          </div>
        </div>
      </div>

      <div className="rounded-3xl border border-white/10 bg-white/5 p-8">
        <h2 className="text-2xl ">Customer Sources</h2>

        <div className="mt-8 space-y-5">
          {[
            ['Website', '52%'],
            ['Walk-In', '27%'],
            ['Instagram Ads', '14%'],
            ['Referral', '7%'],
          ].map(([label, value]) => (
            <div key={label}>
              <div className="mb-2 flex justify-between text-sm">
                <span>{label}</span>
                <span>{value}</span>
              </div>
              <div className="h-3 rounded-full bg-white/10 overflow-hidden">
                <div
                  style={{ width: value }}
                  className="h-full bg-gradient-to-r from-violet-500 to-fuchsia-500"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
    </DashboardLayout>
  )
}

export default Analytics