'use client'

import { Plus, Search, Filter, FileText } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { mockVehicles } from '@/lib/mockData'

export default function DocumentsPage() {
  // Sort vehicles by tax expiration date ascending (closest first)
  const sortedVehicles = [...mockVehicles].sort((a, b) => 
    new Date(a.taxExpiration).getTime() - new Date(b.taxExpiration).getTime()
  );

  const getTaxStatus = (expirationDate: string) => {
    const today = new Date();
    const expiry = new Date(expirationDate);
    const timeDiff = expiry.getTime() - today.getTime();
    const daysDiff = Math.ceil(timeDiff / (1000 * 3600 * 24));

    if (daysDiff < 0) {
      return { label: 'Expired', variant: 'destructive' as const };
    } else if (daysDiff <= 30) {
      return { label: 'Expiring Soon', variant: 'warning' as const };
    } else {
      return { label: 'Valid', variant: 'success' as const };
    }
  }

  return (
    <div className="flex flex-col space-y-8 pb-8">
      {/* Header section */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">Tax & Documents</h1>
          <p className="text-slate-500">Manage vehicle registration and tax deadlines.</p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" className="gap-2">
            <Filter className="h-4 w-4" />
            Filter
          </Button>
          <Button className="gap-2">
            <FileText className="h-4 w-4" />
            Upload Document
          </Button>
        </div>
      </div>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-base font-semibold">Tax Expiration Schedule</CardTitle>
          <div className="relative">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-slate-500" />
            <input
              type="text"
              placeholder="Search by plate or model..."
              className="h-9 w-64 md:w-80 rounded-md border border-slate-200 bg-white pl-9 pr-4 text-sm outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
            />
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm text-slate-500">
              <thead className="bg-slate-50 text-xs font-semibold uppercase text-slate-700 border-y border-slate-200">
                <tr>
                  <th scope="col" className="px-6 py-4">Vehicle</th>
                  <th scope="col" className="px-6 py-4">Plate Number</th>
                  <th scope="col" className="px-6 py-4">Document Type</th>
                  <th scope="col" className="px-6 py-4 text-right">Expiration Date</th>
                  <th scope="col" className="px-6 py-4">Status</th>
                  <th scope="col" className="px-6 py-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                {sortedVehicles.map((vehicle) => {
                  const statusInfo = getTaxStatus(vehicle.taxExpiration);
                  return (
                    <tr key={vehicle.id} className="hover:bg-slate-50 transition-colors">
                      <td className="whitespace-nowrap px-6 py-4">
                        <div className="font-medium text-slate-900">{vehicle.brand} {vehicle.model}</div>
                        <div className="text-xs text-slate-500">{vehicle.year}</div>
                      </td>
                      <td className="px-6 py-4">
                        <span className="inline-flex items-center rounded-md bg-slate-100 px-2 py-1 text-xs font-medium text-slate-700 ring-1 ring-inset ring-slate-300">
                          {vehicle.plate}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-slate-700">
                        Annual Tax (STNK)
                      </td>
                      <td className="px-6 py-4 text-right font-medium">
                        {new Date(vehicle.taxExpiration).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}
                      </td>
                      <td className="px-6 py-4">
                        <Badge variant={statusInfo.variant}>
                          {statusInfo.label}
                        </Badge>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <Button variant="ghost" className="h-8 px-2 text-blue-600 hover:text-blue-700 hover:bg-blue-50">
                          Renew
                        </Button>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
