import { supabase } from 'supabase.js'

const urlParams = new URLSearchParams(window.location.search)
const customerId = urlParams.get('id')

if (!customerId) {
  window.location.href = '/customers.html'
}

// Load customer details
async function loadCustomer() {
  const { data: customer, error } = await supabase
    .from('customers')
    .select('*')
    .eq('id', customerId)
    .single()
  if (error) console.error(error)
  else {
    document.getElementById('customerInfo').innerHTML = `
      <h2>${customer.name}</h2>
      <p>Email: ${customer.email || '-'}</p>
      <p>Phone: ${customer.phone || '-'}</p>
      <p>Address: ${customer.address || '-'}</p>
    `
  }
}

// Load loans for this customer
async function loadLoans() {
  const { data: loans, error } = await supabase
    .from('loans')
    .select(`
      *,
      payments ( amount_paid )
    `)
    .eq('customer_id', customerId)
    .order('created_at', { ascending: false })

  if (error) console.error(error)
  else {
    const tbody = document.querySelector('#loansTable tbody')
    tbody.innerHTML = loans.map(loan => {
      const totalPaid = loan.payments?.reduce((sum, p) => sum + +p.amount_paid, 0) || 0
      const balance = loan.loan_amount - totalPaid
      return `
        <tr>
          <td>$${loan.loan_amount}</td>
          <td>${loan.interest_rate}%</td>
          <td>${loan.start_date}</td>
          <td>${loan.status}</td>
          <td>$${totalPaid.toFixed(2)}</td>
          <td>$${balance.toFixed(2)}</td>
        </tr>
      `
    }).join('')
  }
}

// Load payments for this customer (via loans)
async function loadPayments() {
  const { data: payments, error } = await supabase
    .from('payments')
    .select(`
      amount_paid,
      payment_date,
      loans ( loan_amount )
    `)
    .eq('loans.customer_id', customerId)
    .order('payment_date', { ascending: false })

  if (error) console.error(error)
  else {
    const tbody = document.querySelector('#paymentsTable tbody')
    tbody.innerHTML = payments.map(p => `
      <tr>
        <td>$${p.loans.loan_amount}</td>
        <td>$${p.amount_paid}</td>
        <td>${p.payment_date}</td>
      </tr>
    `).join('')
  }
}

loadCustomer()
loadLoans()
loadPayments()