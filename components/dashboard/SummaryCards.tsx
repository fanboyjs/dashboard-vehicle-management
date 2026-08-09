'use client'

import { Car, Wrench, FileText, DollarSign } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { mockVehicles } from '@/lib/mockData'

export function SummaryCards() {
  const totalVehicles = mockVehicles.length;
  const maintenanceDue = mockVehicles.filter(v => v.status === 'Warning' || v.status === 'Critical').length;
  
  // Calculate total cost for demo purposes (usually this comes from API)
  const totalCost = mockVehicles.reduce((acc, vehicle) => {
    return acc + vehicle.recentServices.reduce((sum, service) => sum + service.cost, 0);
  }, 0);

  // Format currency
  const formatter = new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  });

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <Card>
        <CardContent className="p-6">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-100 text-blue-600">
              <Car className="h-6 w-6" />
            </div>
            <div>
              <p className="text-sm font-medium text-slate-500">Total Vehicles</p>
              <h3 className="text-2xl font-bold text-slate-900">{totalVehicles}</h3>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className={maintenanceDue > 0 ? "border-amber-200 bg-amber-50" : ""}>
        <CardContent className="p-6">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-amber-100 text-amber-600">
              <Wrench className="h-6 w-6" />
            </div>
            <div>
              <p className="text-sm font-medium text-slate-500">Maintenance Due</p>
              <h3 className="text-2xl font-bold text-slate-900">{maintenanceDue}</h3>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="p-6">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-purple-100 text-purple-600">
              <FileText className="h-6 w-6" />
            </div>
            <div>
              <p className="text-sm font-medium text-slate-500">Tax Expiring Soon</p>
              <h3 className="text-2xl font-bold text-slate-900">1</h3>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="p-6">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
              <DollarSign className="h-6 w-6" />
            </div>
            <div>
              <p className="text-sm font-medium text-slate-500">Total Maintenance Cost</p>
              <h3 className="text-xl font-bold text-slate-900">{formatter.format(4250000)}</h3>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
