'use client'

import { useEffect, useState } from 'react'
import { AdminLayout } from '@/components/layouts/admin-layout'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { getSupabaseClient } from '@/lib/supabase/client'
import { format, subDays, startOfMonth, endOfMonth } from 'date-fns'

export default function AdminDashboardPage() {
  const [stats, setStats] = useState({
    totalCustomers: 0,
    activeSchemes: 0,
    monthlyInflow: 0,
    monthlyOutflow: 0,
    netCashFlow: 0,
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchStats() {
      const supabase = getSupabaseClient()
      const monthStart = format(startOfMonth(new Date()), 'yyyy-MM-dd')
      const monthEnd = format(endOfMonth(new Date()), 'yyyy-MM-dd')

      // Total customers
      const { count: customerCount } = await supabase
        .from('customers')
        .select('*', { count: 'exact', head: true })

      // Active schemes
      const { count: schemeCount } = await supabase
        .from('user_schemes')
        .select('*', { count: 'exact', head: true })
        .eq('status', 'active')

      // Monthly inflow (payments)
      const { data: payments } = await supabase
        .from('payments')
        .select('amount')
        .gte('payment_date', monthStart)
        .lte('payment_date', monthEnd)
        .eq('status', 'completed')
        .eq('is_reversal', false)

      // Monthly outflow (withdrawals)
      const { data: withdrawals } = await supabase
        .from('withdrawals')
        .select('final_amount')
        .gte('processed_at', monthStart)
        .lte('processed_at', monthEnd)
        .eq('status', 'processed')
        .not('final_amount', 'is', null)

      setStats({
        totalCustomers: customerCount || 0,
        activeSchemes: schemeCount || 0,
        monthlyInflow: payments?.reduce((sum, p) => sum + Number(p.amount), 0) || 0,
        monthlyOutflow: withdrawals?.reduce((sum, w) => sum + Number(w.final_amount || 0), 0) || 0,
        netCashFlow: 0,
      })

      setStats((prev) => ({
        ...prev,
        netCashFlow: prev.monthlyInflow - prev.monthlyOutflow,
      }))

      setLoading(false)
    }

    fetchStats()
  }, [])

  return (
    <AdminLayout>
      <div className="p-8">
        <h1 className="text-3xl font-bold mb-8">Financial Dashboard</h1>

        {loading ? (
          <p>Loading...</p>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Total Customers</CardTitle>
                <CardDescription>All registered customers</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">{stats.totalCustomers}</div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Active Schemes</CardTitle>
                <CardDescription>Currently active enrollments</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">{stats.activeSchemes}</div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Monthly Inflow</CardTitle>
                <CardDescription>This month's collections</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-green-600">
                  ₹{stats.monthlyInflow.toLocaleString()}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Monthly Outflow</CardTitle>
                <CardDescription>This month's withdrawals</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-red-600">
                  ₹{stats.monthlyOutflow.toLocaleString()}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Net Cash Flow</CardTitle>
                <CardDescription>Inflow - Outflow</CardDescription>
              </CardHeader>
              <CardContent>
                <div
                  className={`text-3xl font-bold ${
                    stats.netCashFlow >= 0 ? 'text-green-600' : 'text-red-600'
                  }`}
                >
                  ₹{stats.netCashFlow.toLocaleString()}
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </AdminLayout>
  )
}

