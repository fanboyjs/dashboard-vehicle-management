'use client'

import { useState } from 'react'
import { useParams } from 'next/navigation'
import { QrCode, ArrowLeft, Info, Download, Printer } from 'lucide-react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs'
import { mockVehicles } from '@/lib/mockData'

export default function VehicleDetailPage() {
  const params = useParams()
  const vehicleId = params.id as string
  const vehicle = mockVehicles.find(v => v.id === vehicleId) || mockVehicles[0] // Fallback to first

  const [activeTab, setActiveTab] = useState('overview')

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Good':
      case 'Healthy':
        return <Badge variant="success">🟢 {status}</Badge>
      case 'Due Soon':
      case 'Warning':
        return <Badge variant="warning">🟡 {status}</Badge>
      case 'Maintenance Required':
      case 'Critical':
        return <Badge variant="danger">🔴 {status}</Badge>
      default:
        return <Badge>{status}</Badge>
    }
  }

  return (
    <div className="flex flex-col space-y-6 pb-8">
      {/* Back button */}
      <div>
        <Link href="/" className="inline-flex items-center text-sm font-medium text-slate-500 hover:text-slate-900 transition-colors">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Dashboard
        </Link>
      </div>

      {/* Header section */}
      <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
        <div className="flex flex-col sm:flex-row gap-6">
          <div className="h-24 w-32 shrink-0 overflow-hidden rounded-xl bg-slate-200 flex items-center justify-center">
            <span className="text-slate-400 font-medium text-sm">Image</span>
          </div>
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900">
              {vehicle.brand} {vehicle.model}
            </h1>
            <div className="mt-2 flex flex-wrap items-center gap-3">
              <span className="rounded bg-slate-100 px-2 py-1 text-sm font-semibold text-slate-700 border border-slate-200">
                {vehicle.plate}
              </span>
              <span className="text-sm text-slate-500">{vehicle.year} · {vehicle.mileage.toLocaleString()} KM</span>
              {getStatusBadge(vehicle.status)}
            </div>
          </div>
        </div>
        
        <Link href={`/qr/${vehicle.id}`}>
          <Button className="gap-2 shrink-0 w-full md:w-auto">
            <QrCode className="h-4 w-4" />
            QR Code
          </Button>
        </Link>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <div className="border-b border-slate-200">
          <TabsList className="bg-transparent p-0 justify-start w-full overflow-x-auto rounded-none border-b-0 h-auto gap-4">
            {['overview', 'history', 'parts', 'documents', 'resale'].map(tab => (
              <TabsTrigger 
                key={tab}
                value={tab} 
                className="rounded-none border-b-2 border-transparent px-2 py-3 data-[state=active]:border-blue-600 data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:text-blue-600 font-medium bg-transparent shadow-none capitalize"
              >
                {tab === 'history' ? 'Service History' : tab === 'resale' ? 'Resale Value' : tab}
              </TabsTrigger>
            ))}
          </TabsList>
        </div>

        <TabsContent value="overview" className="space-y-6 pt-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            {/* Health Status Column */}
            <div className="md:col-span-2 space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-base font-semibold">Vehicle Health</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {vehicle.components.map((comp, idx) => (
                      <div key={idx} className="flex flex-col sm:flex-row sm:items-center justify-between p-3 rounded-lg border border-slate-100 hover:bg-slate-50 transition-colors">
                        <div className="flex items-center justify-between sm:w-1/3 mb-2 sm:mb-0">
                          <span className="font-medium text-slate-900">{comp.name}</span>
                        </div>
                        <div className="flex items-center justify-between sm:w-2/3">
                          <div className="flex flex-col text-sm">
                            <span className="text-slate-500 text-xs">Replaced</span>
                            <span className="text-slate-700">{comp.lastService}</span>
                          </div>
                          <div className="flex flex-col text-sm text-right sm:text-left">
                            <span className="text-slate-500 text-xs">Next Due</span>
                            <span className="text-slate-700">{comp.nextService}</span>
                          </div>
                          <div className="w-32 text-right">
                            {getStatusBadge(comp.status)}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Side Column */}
            <div className="space-y-6">
              <Card className="border-purple-200 bg-purple-50/50">
                <CardHeader className="pb-3">
                  <CardTitle className="text-base font-semibold text-purple-900">Tax & Documents</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <p className="text-sm text-slate-500">Tax expires</p>
                    <p className="font-medium text-slate-900">
                      {new Date(vehicle.taxExpiration).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}
                    </p>
                    <Badge variant="success" className="mt-2">🟢 Valid</Badge>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-base font-semibold">Vehicle Info</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4 text-sm">
                    <div className="flex justify-between border-b border-slate-100 pb-2">
                      <span className="text-slate-500">Brand</span>
                      <span className="font-medium text-slate-900">{vehicle.brand}</span>
                    </div>
                    <div className="flex justify-between border-b border-slate-100 pb-2">
                      <span className="text-slate-500">Model</span>
                      <span className="font-medium text-slate-900">{vehicle.model}</span>
                    </div>
                    <div className="flex justify-between border-b border-slate-100 pb-2">
                      <span className="text-slate-500">Year</span>
                      <span className="font-medium text-slate-900">{vehicle.year}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500">Mileage</span>
                      <span className="font-medium text-slate-900">{vehicle.mileage.toLocaleString()} KM</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
            
          </div>
        </TabsContent>

        <TabsContent value="history" className="pt-6">
          <Card>
            <CardHeader>
              <CardTitle>Service History</CardTitle>
              <CardDescription>A complete log of maintenance and repairs.</CardDescription>
            </CardHeader>
            <CardContent>
              {/* Similar to RecentServiceTable but just for this vehicle */}
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm text-slate-500">
                  <thead className="bg-slate-50 text-xs font-semibold uppercase text-slate-700 border-y border-slate-200">
                    <tr>
                      <th className="px-4 py-3">Date</th>
                      <th className="px-4 py-3">Service</th>
                      <th className="px-4 py-3">Workshop</th>
                      <th className="px-4 py-3 text-right">Mileage</th>
                      <th className="px-4 py-3 text-right">Cost</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {vehicle.recentServices.map(service => (
                      <tr key={service.id}>
                        <td className="px-4 py-3 font-medium text-slate-900">
                          {new Date(service.date).toLocaleDateString('en-GB')}
                        </td>
                        <td className="px-4 py-3">{service.service}</td>
                        <td className="px-4 py-3">{service.workshop}</td>
                        <td className="px-4 py-3 text-right">{service.mileage}</td>
                        <td className="px-4 py-3 text-right">
                          {service.cost === 0 ? 'Free' : `Rp ${(service.cost/1000)}k`}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="parts" className="pt-6">
           <Card>
            <CardHeader>
              <CardTitle>Installed Parts</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-slate-500 text-sm">Parts management functionality coming soon.</p>
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="documents" className="pt-6">
           <Card>
            <CardHeader>
              <CardTitle>Vehicle Documents</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-slate-500 text-sm">Document management (STNK, BPKB, Insurance) coming soon.</p>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="resale" className="pt-6">
          <Card className="max-w-2xl">
            <CardHeader>
              <CardTitle className="text-lg">Estimated Resale Value</CardTitle>
              <CardDescription>Based on market data, vehicle age, mileage, and condition.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col sm:flex-row items-center gap-6 p-6 bg-slate-50 rounded-lg border border-slate-200">
                <div className="flex-1 text-center sm:text-left">
                  <p className="text-sm font-medium text-slate-500 mb-1">Current Estimate</p>
                  <p className="text-3xl font-bold text-slate-900">Rp 18.5M – Rp 20.2M</p>
                </div>
                <div className="w-px h-16 bg-slate-200 hidden sm:block"></div>
                <div className="flex-1 space-y-2 text-sm text-slate-600">
                  <div className="flex items-center gap-2">
                    <Info className="h-4 w-4 text-blue-500" />
                    <span>Age: 3 Years (-15%)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Info className="h-4 w-4 text-emerald-500" />
                    <span>Good Maintenance (+5%)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Info className="h-4 w-4 text-emerald-500" />
                    <span>Low Mileage (+2%)</span>
                  </div>
                </div>
              </div>
              <p className="text-xs text-slate-400 mt-4 text-center sm:text-left">
                * This is a market estimate and not a guaranteed selling price. Actual value depends on physical inspection.
              </p>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
