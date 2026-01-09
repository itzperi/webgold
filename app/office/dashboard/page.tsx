'use client'

import { useEffect, useState } from 'react'
import { OfficeLayout } from '@/components/layouts/office-layout'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { getSupabaseClient } from '@/lib/supabase/client'
import { format } from 'date-fns'

export default function OfficeDashboardPage() {
  const [stats, setStats] = useState({
    todayCollections: 0,
    todayPayments: 0,
    pendingWithdrawals: 0,
    activeCustomers: 0,
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchStats() {
      const supabase = getSupabaseClient()
      const today = format(new Date(), 'yyyy-MM-dd')

      // Today's collections
      const { data: payments } = await supabase
        .from('payments')
        .select('amount, status')
        .eq('payment_date', today)
        .eq('status', 'completed')
        .eq('is_reversal', false)

      // Pending withdrawals
      const { data: withdrawals } = await supabase
        .from('withdrawals')
        .select('id')
        .eq('status', 'pending')

      // Active customers
      const { data: customers } = await supabase
        .from('customers')
        .select('id')
        .limit(1000)

      setStats({
        todayCollections: payments?.reduce((sum, p) => sum + Number(p.amount), 0) || 0,
        todayPayments: payments?.length || 0,
        pendingWithdrawals: withdrawals?.length || 0,
        activeCustomers: customers?.length || 0,
      })
      setLoading(false)
    }

    fetchStats()
  }, [])

  return (
    <OfficeLayout>
      <div className="p-8">
        <h1 className="text-3xl font-bold mb-8">Office Dashboard</h1>

        {loading ? (
          <p>Loading...</p>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Today's Collections</CardTitle>
                <CardDescription>Total amount collected today</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">
                  ₹{stats.todayCollections.toLocaleString()}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Today's Payments</CardTitle>
                <CardDescription>Number of payments today</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">{stats.todayPayments}</div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Pending Withdrawals</CardTitle>
                <CardDescription>Awaiting approval</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">{stats.pendingWithdrawals}</div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Active Customers</CardTitle>
                <CardDescription>Total customers</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">{stats.activeCustomers}</div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </OfficeLayout>
  )
}

