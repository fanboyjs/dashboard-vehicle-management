'use client'

import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'

export function UpcomingMaintenance() {
  const maintenanceItems = [
    {
      id: 1,
      component: 'Engine Oil',
      vehicle: 'Honda Vario 160',
      due: 'Due in 500 KM',
      status: 'warning',
    },
    {
      id: 2,
      component: 'Brake Inspection',
      vehicle: 'Honda Beat',
      due: 'Due in 14 days',
      status: 'danger',
    },
    {
      id: 3,
      component: 'CVT Inspection',
      vehicle: 'Honda Vario 160',
      due: 'Due in 1,200 KM',
      status: 'warning',
    }
  ];

  return (
    <Card className="h-full">
      <CardHeader className="pb-3">
        <CardTitle className="text-base font-semibold">Upcoming Maintenance</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {maintenanceItems.map((item) => (
            <div key={item.id} className="flex items-center justify-between border-b border-slate-100 pb-4 last:border-0 last:pb-0">
              <div>
                <h4 className="font-medium text-slate-900">{item.component}</h4>
                <p className="text-xs text-slate-500 mt-0.5">{item.vehicle}</p>
                <div className="mt-1.5 flex items-center gap-2">
                  <Badge variant={item.status as any}>{item.due}</Badge>
                </div>
              </div>
              <Button size="sm" variant="outline" className="h-8">Action</Button>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
