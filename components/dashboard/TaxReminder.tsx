'use client'

import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'

export function TaxReminder() {
  return (
    <Card className="border-purple-200 bg-purple-50/50">
      <CardHeader className="pb-2">
        <CardTitle className="text-base font-semibold text-purple-900">Vehicle Tax</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          <div>
            <h4 className="font-medium text-slate-900">Honda Beat</h4>
            <div className="mt-2 flex items-center justify-between rounded-md bg-white p-3 shadow-sm">
              <div>
                <p className="text-xs text-slate-500">Tax expires:</p>
                <p className="font-semibold text-slate-900">01 Sep 2026</p>
              </div>
              <Badge variant="warning">Expires in 23 days</Badge>
            </div>
          </div>
          
          <div className="flex gap-2 pt-2">
            <Button size="sm" className="w-full bg-purple-600 hover:bg-purple-700 text-white">Update Tax</Button>
            <Button size="sm" variant="outline" className="w-full">View Details</Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
