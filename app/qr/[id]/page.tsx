'use client'

import { useParams } from 'next/navigation'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { mockVehicles } from '@/lib/mockData'
import { CheckCircle2, AlertTriangle, XCircle, Calendar, Wrench, Gauge, History as HistoryIcon } from 'lucide-react'

export default function PublicQRPage() {
  const params = useParams()
  const vehicleId = params.id as string
  const vehicle = mockVehicles.find(v => v.id === vehicleId) || mockVehicles[0] // Fallback

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'Good':
      case 'Healthy':
        return <CheckCircle2 className="h-5 w-5 text-emerald-500" />
      case 'Due Soon':
      case 'Warning':
        return <AlertTriangle className="h-5 w-5 text-amber-500" />
      case 'Maintenance Required':
      case 'Critical':
        return <XCircle className="h-5 w-5 text-red-500" />
      default:
        return null
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Good':
      case 'Healthy':
        return 'text-emerald-700 bg-emerald-50 border-emerald-200'
      case 'Due Soon':
      case 'Warning':
        return 'text-amber-700 bg-amber-50 border-amber-200'
      case 'Maintenance Required':
      case 'Critical':
        return 'text-red-700 bg-red-50 border-red-200'
      default:
        return 'text-slate-700 bg-slate-50 border-slate-200'
    }
  }

  const recentService = vehicle.recentServices[0]

  return (
    <div className="min-h-screen bg-slate-50 pb-12">
      {/* Header Banner */}
      <div className="bg-blue-600 px-6 py-8 text-white shadow-md rounded-b-3xl mb-6">
        <div className="mx-auto max-w-md text-center">
          <div className="mx-auto h-20 w-32 bg-white/20 rounded-xl flex items-center justify-center mb-4 backdrop-blur-sm border border-white/30">
            <span className="text-white font-medium">MotoSync Verified</span>
          </div>
          <h1 className="text-2xl font-bold">{vehicle.brand} {vehicle.model}</h1>
          <p className="mt-1 text-blue-100 text-lg tracking-wider font-mono">{vehicle.plate}</p>
        </div>
      </div>

      <div className="mx-auto max-w-md px-4 space-y-6">
        
        {/* Quick Stats */}
        <div className="grid grid-cols-2 gap-3">
          <Card className="border-none shadow-sm">
            <CardContent className="p-4 flex items-center gap-3">
              <div className="p-2 bg-slate-100 rounded-lg text-slate-500">
                <Gauge className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs text-slate-500 font-medium">Mileage</p>
                <p className="font-semibold text-slate-900">{vehicle.mileage.toLocaleString()} KM</p>
              </div>
            </CardContent>
          </Card>
          <Card className={`border shadow-sm ${getStatusColor(vehicle.status)}`}>
            <CardContent className="p-4 flex items-center gap-3 bg-transparent">
              {getStatusIcon(vehicle.status)}
              <div>
                <p className="text-xs font-medium opacity-80">Overall Status</p>
                <p className="font-semibold">{vehicle.status}</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Component Health */}
        <div className="space-y-3">
          <h2 className="text-sm font-semibold text-slate-500 uppercase tracking-wider px-1">Component Health</h2>
          <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden divide-y divide-slate-100">
            {vehicle.components.map((comp, idx) => (
              <div key={idx} className="p-4 flex items-center justify-between">
                <span className="font-medium text-slate-900">{comp.name}</span>
                <div className="flex items-center gap-2">
                  <span className={`text-sm font-medium ${getStatusColor(comp.status).split(' ')[0]}`}>
                    {comp.status}
                  </span>
                  {getStatusIcon(comp.status)}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Service Info */}
        <div className="grid gap-4">
          {recentService && (
            <Card className="border-slate-200 shadow-sm overflow-hidden">
              <div className="bg-slate-100 px-4 py-2 border-b border-slate-200">
                <h2 className="text-xs font-semibold text-slate-500 uppercase tracking-wider flex items-center gap-1.5">
                  <HistoryIcon className="h-3.5 w-3.5" /> Recent Service
                </h2>
              </div>
              <CardContent className="p-4">
                <p className="font-semibold text-slate-900 text-lg">{new Date(recentService.date).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}</p>
                <p className="text-slate-600 mt-1">{recentService.service}</p>
                <div className="mt-3 flex items-center gap-2">
                  <Badge variant="outline" className="bg-slate-50">{recentService.mileage}</Badge>
                </div>
              </CardContent>
            </Card>
          )}

          <Card className="border-blue-200 bg-blue-50 shadow-sm overflow-hidden">
            <div className="bg-blue-100 px-4 py-2 border-b border-blue-200">
              <h2 className="text-xs font-semibold text-blue-700 uppercase tracking-wider flex items-center gap-1.5">
                <Calendar className="h-3.5 w-3.5" /> Next Service Due
              </h2>
            </div>
            <CardContent className="p-4">
              <p className="font-bold text-blue-900 text-xl">{new Date(vehicle.nextServiceDate).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}</p>
              <p className="text-blue-700/80 text-sm mt-1">Or at {vehicle.components.find(c => c.name === 'Engine Oil')?.nextService || 'next interval'}</p>
            </CardContent>
          </Card>
        </div>
        
        <div className="text-center pt-4 pb-8">
          <p className="text-xs text-slate-400">MotoSync Platform &copy; {new Date().getFullYear()}</p>
        </div>

      </div>
    </div>
  )
}
