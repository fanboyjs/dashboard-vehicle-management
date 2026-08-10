'use client'

import { Plus, Search, Filter, Wrench } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { mockVehicles } from '@/lib/mockData'
import Link from 'next/link'

export default function MaintenancePage() {
  // Flatten vehicles and their components that need attention
  const maintenanceTasks = mockVehicles.flatMap(vehicle => {
    const tasks = vehicle.components.filter(c => c.status !== 'Good');
    return tasks.map(task => ({
      id: `${vehicle.id}-${task.name}`,
      vehicleId: vehicle.id,
      vehicleName: `${vehicle.brand} ${vehicle.model}`,
      plate: vehicle.plate,
      component: task.name,
      status: task.status,
      lastService: task.lastService,
      nextService: task.nextService,
    }))
  });

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Due Soon':
        return <Badge variant="warning">Due Soon</Badge>
      case 'Maintenance Required':
        return <Badge variant="destructive">Required</Badge>
      default:
        return <Badge variant="secondary">{status}</Badge>
    }
  }

  return (
    <div className="flex flex-col space-y-8 pb-8">
      {/* Header section */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">Maintenance Schedule</h1>
          <p className="text-slate-500">Track and manage upcoming maintenance tasks.</p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" className="gap-2">
            <Filter className="h-4 w-4" />
            Filter
          </Button>
          <Button className="gap-2">
            <Wrench className="h-4 w-4" />
            Log Service
          </Button>
        </div>
      </div>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-base font-semibold">Action Required</CardTitle>
          <div className="relative">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-slate-500" />
            <input
              type="text"
              placeholder="Search components or vehicles..."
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
                  <th scope="col" className="px-6 py-4">Component</th>
                  <th scope="col" className="px-6 py-4">Status</th>
                  <th scope="col" className="px-6 py-4 text-right">Last Service</th>
                  <th scope="col" className="px-6 py-4 text-right">Next Service</th>
                  <th scope="col" className="px-6 py-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                {maintenanceTasks.length > 0 ? maintenanceTasks.map((task) => (
                  <tr key={task.id} className="hover:bg-slate-50 transition-colors">
                    <td className="whitespace-nowrap px-6 py-4">
                      <div className="font-medium text-slate-900">{task.vehicleName}</div>
                      <div className="text-xs text-slate-500">{task.plate}</div>
                    </td>
                    <td className="px-6 py-4 font-medium text-slate-900">
                      {task.component}
                    </td>
                    <td className="px-6 py-4">
                      {getStatusBadge(task.status)}
                    </td>
                    <td className="px-6 py-4 text-right">
                      {task.lastService}
                    </td>
                    <td className="px-6 py-4 text-right font-medium">
                      {task.nextService}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <Link href={`/vehicles/${task.vehicleId}`}>
                        <Button variant="ghost" className="h-8 px-2 text-blue-600 hover:text-blue-700 hover:bg-blue-50">
                          Review
                        </Button>
                      </Link>
                    </td>
                  </tr>
                )) : (
                  <tr>
                    <td colSpan={6} className="px-6 py-8 text-center text-slate-500">
                      No maintenance tasks required at the moment.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
