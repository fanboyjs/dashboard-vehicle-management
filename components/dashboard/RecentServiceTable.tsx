'use client'

import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { mockVehicles } from '@/lib/mockData'

export function RecentServiceTable() {
  // Flatten all services and sort by date descending
  const allServices = mockVehicles.flatMap(v => 
    v.recentServices.map(s => ({
      ...s,
      vehicle: `${v.brand} ${v.model}`,
      vehicleId: v.id
    }))
  ).sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())

  const formatter = new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  });

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base font-semibold">Recent Service History</CardTitle>
      </CardHeader>
      <CardContent className="p-0">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-slate-500">
            <thead className="bg-slate-50 text-xs font-semibold uppercase text-slate-700 border-y border-slate-200">
              <tr>
                <th scope="col" className="px-6 py-4">Date</th>
                <th scope="col" className="px-6 py-4">Vehicle</th>
                <th scope="col" className="px-6 py-4">Service</th>
                <th scope="col" className="px-6 py-4 text-right">Mileage</th>
                <th scope="col" className="px-6 py-4 text-right">Cost</th>
                <th scope="col" className="px-6 py-4">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 bg-white">
              {allServices.map((service) => (
                <tr key={service.id} className="hover:bg-slate-50 cursor-pointer transition-colors">
                  <td className="whitespace-nowrap px-6 py-4 font-medium text-slate-900">
                    {new Date(service.date).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}
                  </td>
                  <td className="px-6 py-4 text-slate-700">{service.vehicle}</td>
                  <td className="px-6 py-4">{service.service}</td>
                  <td className="px-6 py-4 text-right">{service.mileage}</td>
                  <td className="px-6 py-4 text-right text-slate-900 font-medium">
                    {service.cost === 0 ? 'Free' : formatter.format(service.cost)}
                  </td>
                  <td className="px-6 py-4">
                    <Badge variant={service.status === 'Completed' ? 'success' : 'warning'}>
                      {service.status}
                    </Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  )
}
