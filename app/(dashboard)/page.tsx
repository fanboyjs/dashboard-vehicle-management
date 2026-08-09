'use client'

import { Plus, QrCode } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { SummaryCards } from '@/components/dashboard/SummaryCards'
import { VehicleStatusList } from '@/components/dashboard/VehicleStatusList'
import { UpcomingMaintenance } from '@/components/dashboard/UpcomingMaintenance'
import { TaxReminder } from '@/components/dashboard/TaxReminder'
import { MaintenanceCostChart } from '@/components/dashboard/MaintenanceCostChart'
import { RecentServiceTable } from '@/components/dashboard/RecentServiceTable'

export default function DashboardPage() {
  return (
    <div className="flex flex-col space-y-8 pb-8">
      {/* Header section */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">Good morning, Rio 👋</h1>
          <p className="text-slate-500">Here's the current status of your vehicles.</p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" className="gap-2">
            <QrCode className="h-4 w-4" />
            Scan QR
          </Button>
          <Button className="gap-2">
            <Plus className="h-4 w-4" />
            Add Vehicle
          </Button>
        </div>
      </div>

      <SummaryCards />

      <VehicleStatusList />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <MaintenanceCostChart />
        </div>
        <div className="flex flex-col gap-6">
          <TaxReminder />
          <UpcomingMaintenance />
        </div>
      </div>

      <RecentServiceTable />
    </div>
  )
}
