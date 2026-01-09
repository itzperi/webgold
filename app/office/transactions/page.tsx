'use client'

import { useEffect, useState } from 'react'
import { OfficeLayout } from '@/components/layouts/office-layout'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent } from '@/components/ui/card'
import { getSupabaseClient } from '@/lib/supabase/client'
import type { Payment } from '@/lib/types/database'
import { format } from 'date-fns'

export default function TransactionsPage() {
  const [payments, setPayments] = useState<Payment[]>([])
  const [loading, setLoading] = useState(true)
  const [dateFilter, setDateFilter] = useState(format(new Date(), 'yyyy-MM-dd'))

  useEffect(() => {
    fetchPayments()
  }, [dateFilter])

  async function fetchPayments() {
    const supabase = getSupabaseClient()
    let query = supabase
      .from('payments')
      .select('*')
      .order('payment_date', { ascending: false })
      .order('created_at', { ascending: false })
      .limit(100)

    if (dateFilter) {
      query = query.eq('payment_date', dateFilter)
    }

    const { data, error } = await query

    if (!error && data) {
      setPayments(data)
    }
    setLoading(false)
  }

  return (
    <OfficeLayout>
      <div className="p-8">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold">Transactions</h1>
          <Button>Add Payment</Button>
        </div>

        <div className="mb-6">
          <Input
            type="date"
            value={dateFilter}
            onChange={(e) => setDateFilter(e.target.value)}
            className="max-w-xs"
          />
        </div>

        {loading ? (
          <p>Loading transactions...</p>
        ) : (
          <div className="space-y-4">
            {payments.length === 0 ? (
              <p className="text-muted-foreground">No transactions found.</p>
            ) : (
              payments.map((payment) => (
                <Card key={payment.id}>
                  <CardContent className="p-6">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="text-lg font-semibold">
                          Receipt: {payment.receipt_number || 'N/A'}
                        </h3>
                        <p className="text-muted-foreground">
                          Date: {format(new Date(payment.payment_date), 'MMM dd, yyyy')}
                        </p>
                        <p className="text-lg font-semibold mt-2">
                          Amount: ₹{Number(payment.amount).toLocaleString()}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          Method: {payment.payment_method}
                        </p>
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

