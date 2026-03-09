// js/dashboard.js
import { supabase } from 'supabase.js'

async function loadDashboard() {
  // Total customers
  const { count: customerCount } = await supabase
    .from('customers')
    .select('*', { count: 'exact', head: true })

  // Total loans (active)
  const { data: loans } = await supabase
    .from('loans')
    .select('loan_amount, status')
    .eq('status', 'active')

  const totalLoanAmount = loans?.reduce((sum, loan) => sum + +loan.loan_amount, 0) || 0

  // Total payments received
  const { data: payments } = await supabase
    .from('payments')
    .select('amount_paid')

  const totalPaid = payments?.reduce((sum, p) => sum + +p.amount_paid, 0) || 0

  // Outstanding balance (total loans - total paid)
  const outstanding = totalLoanAmount - totalPaid

  document.getElementById('stats').innerHTML = `
    <div class="card">Total Customers: ${customerCount}</div>
    <div class="card">Total Active Loans: $${totalLoanAmount.toFixed(2)}</div>
    <div class="card">Total Paid: $${totalPaid.toFixed(2)}</div>
    <div class="card">Outstanding Balance: $${outstanding.toFixed(2)}</div>
  `
}

loadDashboard()