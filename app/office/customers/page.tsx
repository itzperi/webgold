'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { OfficeLayout } from '@/components/layouts/office-layout'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent } from '@/components/ui/card'
import { getSupabaseClient } from '@/lib/supabase/client'
import type { Customer, Profile } from '@/lib/types/database'

interface CustomerWithProfile extends Customer {
  profile: Profile
}

export default function CustomersPage() {
  const [customers, setCustomers] = useState<CustomerWithProfile[]>([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')

  useEffect(() => {
    fetchCustomers()
  }, [])

  async function fetchCustomers() {
    const supabase = getSupabaseClient()
    const { data, error } = await supabase
      .from('customers')
      .select(`
        *,
        profile:profiles(*)
      `)
      .order('created_at', { ascending: false })

    if (!error && data) {
      setCustomers(data as CustomerWithProfile[])
    }
    setLoading(false)
  }

  const filteredCustomers = customers.filter((customer) => {
    const search = searchTerm.toLowerCase()
    return (
      customer.profile.name.toLowerCase().includes(search) ||
      customer.profile.phone.includes(search) ||
      (customer.address && customer.address.toLowerCase().includes(search))
    )
  })

  return (
    <OfficeLayout>
      <div className="p-8">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold">Customers</h1>
          <Link href="/office/customers/add">
            <Button>Add New Customer</Button>
          </Link>
        </div>

        <div className="mb-6">
          <Input
            placeholder="Search by name, phone, or address..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="max-w-md"
          />
        </div>

        {loading ? (
          <p>Loading customers...</p>
        ) : (
          <div className="space-y-4">
            {filteredCustomers.length === 0 ? (
              <p className="text-muted-foreground">No customers found.</p>
            ) : (
              filteredCustomers.map((customer) => (
                <Card key={customer.id}>
                  <CardContent className="p-6">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="text-lg font-semibold">{customer.profile.name}</h3>
                        <p className="text-muted-foreground">{customer.profile.phone}</p>
                        {customer.address && (
                          <p className="text-sm text-muted-foreground mt-2">{customer.address}</p>
                        )}
                      </div>
                      <div className="flex gap-2">
                        <Link href={`/office/customers/${customer.id}`}>
                          <Button variant="outline">View</Button>
                        </Link>
                        <Link href={`/office/customers/${customer.id}/edit`}>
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

