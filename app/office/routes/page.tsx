'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { OfficeLayout } from '@/components/layouts/office-layout'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { getSupabaseClient } from '@/lib/supabase/client'
import type { Route } from '@/lib/types/database'

export default function RoutesPage() {
  const [routes, setRoutes] = useState<Route[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchRoutes()
  }, [])

  async function fetchRoutes() {
    const supabase = getSupabaseClient()
    const { data, error } = await supabase
      .from('routes')
      .select('*')
      .order('name', { ascending: true })

    if (!error && data) {
      setRoutes(data)
    }
    setLoading(false)
  }

  return (
    <OfficeLayout>
      <div className="p-8">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold">Routes</h1>
          <Link href="/office/routes/add">
            <Button>Add New Route</Button>
          </Link>
        </div>

        {loading ? (
          <p>Loading routes...</p>
        ) : (
          <div className="space-y-4">
            {routes.length === 0 ? (
              <p className="text-muted-foreground">No routes found.</p>
            ) : (
              routes.map((route) => (
                <Card key={route.id}>
                  <CardContent className="p-6">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="text-lg font-semibold">{route.name}</h3>
                        {route.description && (
                          <p className="text-muted-foreground mt-2">{route.description}</p>
                        )}
                        {route.area_coverage && (
                          <p className="text-sm text-muted-foreground mt-1">
                            Coverage: {route.area_coverage}
                          </p>
                        )}
                        <span
                          className={`inline-block mt-2 px-2 py-1 rounded text-xs ${
                            route.active
                              ? 'bg-green-100 text-green-800'
                              : 'bg-gray-100 text-gray-800'
                          }`}
                        >
                          {route.active ? 'Active' : 'Inactive'}
                        </span>
                      </div>
                      <div className="flex gap-2">
                        <Link href={`/office/routes/${route.id}`}>
                          <Button variant="outline">View</Button>
                        </Link>
                        <Link href={`/office/routes/${route.id}/edit`}>
                          <Button variant="outline">Edit</Button>
                        </Link>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))
            )}
          </div>
        )}
      </div>
    </OfficeLayout>
  )
}

