'use client'

import Link from 'next/link'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { mockVehicles } from '@/lib/mockData'
import { FileText, History, QrCode, ArrowRight } from 'lucide-react'

export function VehicleStatusList() {
  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Healthy':
        return <Badge variant="success">🟢 Healthy</Badge>
      case 'Warning':
        return <Badge variant="warning">🟡 Warning</Badge>
      case 'Critical':
        return <Badge variant="danger">🔴 Critical</Badge>
      default:
        return <Badge>{status}</Badge>
    }
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold text-slate-900">My Vehicles</h2>
        <Link href="/vehicles" className="text-sm font-medium text-blue-600 hover:text-blue-700">
          View all
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2 xl:grid-cols-3">
        {mockVehicles.map((vehicle) => (
          <Card key={vehicle.id} className="overflow-hidden flex flex-col">
            <div className="h-32 bg-slate-100 flex items-center justify-center relative">
              {/* Fallback for image */}
              <div className="absolute inset-0 flex items-center justify-center bg-slate-200">
                 <span className="text-slate-400 font-medium">{vehicle.brand} {vehicle.model}</span>
              </div>
            </div>
            
            <CardContent className="flex flex-1 flex-col p-5">
              <div className="mb-4 flex items-start justify-between">
                <div>
                  <h3 className="font-semibold text-slate-900">{vehicle.brand} {vehicle.model}</h3>
                  <div className="mt-1 flex items-center gap-2">
                    <span className="rounded bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-700 border border-slate-200">
                      {vehicle.plate}
                    </span>
                    <span className="text-xs text-slate-500">{vehicle.year}</span>
                  </div>
                </div>
                {getStatusBadge(vehicle.status)}
              </div>

              <div className="mb-4 grid grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-slate-500">Mileage</p>
                  <p className="font-medium text-slate-900">{vehicle.mileage.toLocaleString()} KM</p>
                </div>
                <div>
                  <p className="text-slate-500">Tax</p>
                  <p className="font-medium text-slate-900">Until {new Date(vehicle.taxExpiration).toLocaleDateString('en-GB', { month: 'short', year: 'numeric' })}</p>
                </div>
                <div>
                  <p className="text-slate-500">Last Service</p>
                  <p className="font-medium text-slate-900">{new Date(vehicle.lastServiceDate).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}</p>
                </div>
                <div>
                  <p className="text-slate-500">Next Service</p>
                  <p className="font-medium text-slate-900">{new Date(vehicle.nextServiceDate).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}</p>
                </div>
              </div>

              <div className="mt-auto flex items-center gap-2 border-t border-slate-100 pt-4">
                <Link href={`/vehicles/${vehicle.id}`} className="flex-1">
                  <Button variant="secondary" className="w-full h-8 text-xs">
                    View Details
                  </Button>
                </Link>
                <Button variant="outline" size="icon" className="h-8 w-8" title="Service History">
                  <History className="h-4 w-4" />
                </Button>
                <Link href={`/qr/${vehicle.id}`}>
                  <Button variant="outline" size="icon" className="h-8 w-8" title="QR Code">
                    <QrCode className="h-4 w-4" />
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
