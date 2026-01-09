'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { getSupabaseClient } from '@/lib/supabase/client'
import type { Scheme } from '@/lib/types/database'

export default function ServicesPage() {
  const [schemes, setSchemes] = useState<Scheme[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchSchemes() {
      const supabase = getSupabaseClient()
      const { data, error } = await supabase
        .from('schemes')
        .select('*')
        .eq('active', true)
        .order('asset_type', { ascending: true })
        .order('name', { ascending: true })

      if (!error && data) {
        setSchemes(data)
      }
      setLoading(false)
    }

    fetchSchemes()
  }, [])

  const goldSchemes = schemes.filter(s => s.asset_type === 'gold')
  const silverSchemes = schemes.filter(s => s.asset_type === 'silver')

  return (
    <div className="min-h-screen">
      <header className="border-b">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <Link href="/" className="text-2xl font-bold">SLG Thangangal</Link>
          <nav className="flex gap-4">
            <Link href="/" className="hover:underline">Home</Link>
            <Link href="/about" className="hover:underline">About</Link>
            <Link href="/services" className="hover:underline">Services</Link>
            <Link href="/contact" className="hover:underline">Contact</Link>
            <Link href="/login">
              <Button variant="outline">Login</Button>
            </Link>
          </nav>
        </div>
      </header>

      <main className="container mx-auto px-4 py-16">
        <h1 className="text-4xl font-bold mb-8">Our Investment Schemes</h1>
        
        {loading ? (
          <p>Loading schemes...</p>
        ) : (
          <div className="space-y-12">
            {goldSchemes.length > 0 && (
              <section>
                <h2 className="text-2xl font-bold mb-6">Gold Schemes</h2>
                <div className="grid md:grid-cols-3 gap-6">
                  {goldSchemes.map((scheme) => (
                    <Card key={scheme.id}>
                      <CardHeader>
                        <CardTitle>{scheme.name}</CardTitle>
                        <CardDescription>{scheme.description}</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-2 text-sm">
                          <p><strong>Frequency:</strong> {scheme.frequency}</p>
                          <p><strong>Amount Range:</strong> ₹{scheme.min_daily_amount} - ₹{scheme.max_daily_amount}</p>
                          <p><strong>Duration:</strong> {scheme.duration_months} months</p>
                          <p><strong>Expected:</strong> {scheme.metal_accumulation_text}</p>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </section>
            )}

            {silverSchemes.length > 0 && (
              <section>
                <h2 className="text-2xl font-bold mb-6">Silver Schemes</h2>
                <div className="grid md:grid-cols-3 gap-6">
                  {silverSchemes.map((scheme) => (
                    <Card key={scheme.id}>
                      <CardHeader>
                        <CardTitle>{scheme.name}</CardTitle>
                        <CardDescription>{scheme.description}</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-2 text-sm">
                          <p><strong>Frequency:</strong> {scheme.frequency}</p>
                          <p><strong>Amount Range:</strong> ₹{scheme.min_daily_amount} - ₹{scheme.max_daily_amount}</p>
                          <p><strong>Duration:</strong> {scheme.duration_months} months</p>
                          <p><strong>Expected:</strong> {scheme.metal_accumulation_text}</p>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </section>
            )}

            {schemes.length === 0 && (
              <p className="text-muted-foreground">No active schemes available at the moment.</p>
            )}
          </div>
        )}

        <div className="mt-12 text-center">
          <Link href="/contact">
            <Button size="lg">Contact Us to Get Started</Button>
          </Link>
        </div>
      </main>
    </div>
  )
}

