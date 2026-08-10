'use client'

import { Plus, Search, Filter } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { mockVehicles } from '@/lib/mockData'
import Link from 'next/link'

export default function AllVehiclesPage() {
  const formatNumber = (num: number) => {
    return new Intl.NumberFormat('id-ID').format(num)
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Healthy':
        return <Badge variant="success">Healthy</Badge>
      case 'Warning':
        return <Badge variant="warning">Warning</Badge>
      case 'Critical':
        return <Badge variant="destructive">Critical</Badge>
      default:
        return <Badge variant="secondary">{status}</Badge>
    }
  }

  return (
    <div className="flex flex-col space-y-8 pb-8">
      {/* Header section */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">All Vehicles</h1>
          <p className="text-slate-500">Manage all registered vehicles in the system.</p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" className="gap-2">
            <Filter className="h-4 w-4" />
            Filter
          </Button>
          <Button className="gap-2">
            <Plus className="h-4 w-4" />
            Add Vehicle
          </Button>
        </div>
      </div>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-base font-semibold">Vehicle Registry</CardTitle>
          <div className="relative">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-slate-500" />
            <input
              type="text"
              placeholder="Search vehicles by plate, model..."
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
                  <th scope="col" className="px-6 py-4 text-right">Mileage</th>
                  <th scope="col" className="px-6 py-4">Next Service</th>
                  <th scope="col" className="px-6 py-4">Status</th>
                  <th scope="col" className="px-6 py-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                {mockVehicles.map((vehicle) => (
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
                    <td className="px-6 py-4 text-right">
                      {formatNumber(vehicle.mileage)} KM
                    </td>
                    <td className="px-6 py-4">
                      {new Date(vehicle.nextServiceDate).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}
                    </td>
                    <td className="px-6 py-4">
                      {getStatusBadge(vehicle.status)}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <Link href={`/vehicles/${vehicle.id}`}>
                        <Button variant="ghost" className="h-8 px-2 text-blue-600 hover:text-blue-700 hover:bg-blue-50">
                          View Details
                        </Button>
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
