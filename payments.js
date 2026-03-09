import { supabase } from 'supabase.js'

const tbody = document.querySelector('#paymentsTable tbody')
const loanSelect = document.getElementById('loanId')
const paymentForm = document.getElementById('paymentForm')
const addFormDiv = document.getElementById('addPaymentForm')
const showAddBtn = document.getElementById('showAddPaymentForm')
const cancelBtn = document.getElementById('cancelPaymentAdd')

// Load active loans for dropdown
async function loadLoanOptions() {
  const { data: loans } = await supabase
    .from('loans')
    .select(`
      id,
      loan_amount,
      customers ( name )
    `)
    .eq('status', 'active')
  loanSelect.innerHTML = '<option value="">Select loan</option>' +
    loans.map(l => `<option value="${l.id}">${l.customers.name} - $${l.loan_amount}</option>`).join('')
}

// Toggle form
showAddBtn.addEventListener('click', () => {
  addFormDiv.style.display = 'block'
  showAddBtn.style.display = 'none'
  loadLoanOptions()
})
cancelBtn.addEventListener('click', () => {
  addFormDiv.style.display = 'none'
  showAddBtn.style.display = 'inline-block'
  paymentForm.reset()
})

// Load payments with customer and loan info
async function loadPayments() {
  const { data: payments, error } = await supabase
    .from('payments')
    .select(`
      *,
      loans (
        loan_amount,
        customers ( name )
      )
    `)
    .order('payment_date', { ascending: false })

  if (error) console.error(error)
  else renderPayments(payments)
}

function renderPayments(payments) {
  tbody.innerHTML = payments.map(p => `
    <tr>
      <td>${p.loans?.customers?.name || 'Unknown'}</td>
      <td>$${p.loans?.loan_amount}</td>
      <td>$${p.amount_paid}</td>
      <td>${p.payment_date}</td>
    </tr>
  `).join('')
}

// Add payment
paymentForm.addEventListener('submit', async (e) => {
  e.preventDefault()
  const newPayment = {
    loan_id: document.getElementById('loanId').value,
    amount_paid: document.getElementById('amountPaid').value,
    payment_date: document.getElementById('paymentDate').value
  }
  const { error } = await supabase.from('payments').insert(newPayment)
  if (error) alert('Error: ' + error.message)
  else {
    paymentForm.reset()
    addFormDiv.style.display = 'none'
    showAddBtn.style.display = 'inline-block'
    loadPayments()
  }
})

loadPayments()