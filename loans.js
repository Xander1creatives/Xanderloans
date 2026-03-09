import { supabase } from 'supabase.js'

const tbody = document.querySelector('#loansTable tbody')
const customerSelect = document.getElementById('customerId')
const loanForm = document.getElementById('loanForm')
const addFormDiv = document.getElementById('addLoanForm')
const showAddBtn = document.getElementById('showAddLoanForm')
const cancelBtn = document.getElementById('cancelLoanAdd')

// Load customers for dropdown
async function loadCustomerOptions() {
  const { data: customers } = await supabase.from('customers').select('id, name')
  customerSelect.innerHTML = '<option value="">Select customer</option>' +
    customers.map(c => `<option value="${c.id}">${c.name}</option>`).join('')
}

// Toggle form
showAddBtn.addEventListener('click', () => {
  addFormDiv.style.display = 'block'
  showAddBtn.style.display = 'none'
  loadCustomerOptions()
})
cancelBtn.addEventListener('click', () => {
  addFormDiv.style.display = 'none'
  showAddBtn.style.display = 'inline-block'
  loanForm.reset()
})

// Load loans with customer name and total paid
async function loadLoans() {
  const { data: loans, error } = await supabase
    .from('loans')
    .select(`
      *,
      customers ( name ),
      payments ( amount_paid )
    `)
    .order('created_at', { ascending: false })

  if (error) console.error(error)
  else renderLoans(loans)
}

function renderLoans(loans) {
  tbody.innerHTML = loans.map(loan => {
    const totalPaid = loan.payments?.reduce((sum, p) => sum + +p.amount_paid, 0) || 0
    const balance = loan.loan_amount - totalPaid
    return `
      <tr>
        <td>${loan.customers.name}</td>
        <td>$${loan.loan_amount}</td>
        <td>${loan.interest_rate}%</td>
        <td>${loan.start_date}</td>
        <td>${loan.status}</td>
        <td>$${totalPaid.toFixed(2)}</td>
        <td>$${balance.toFixed(2)}</td>
        <td>
          <a href="customer.html?id=${loan.customer_id}">View Customer</a>
        </td>
      </tr>
    `
  }).join('')
}

// Add loan
loanForm.addEventListener('submit', async (e) => {
  e.preventDefault()
  const startDate = new Date(document.getElementById('startDate').value)
  const term = +document.getElementById('termMonths').value
  const endDate = new Date(startDate)
  endDate.setMonth(endDate.getMonth() + term)

  const newLoan = {
    customer_id: document.getElementById('customerId').value,
    loan_amount: document.getElementById('loanAmount').value,
    interest_rate: document.getElementById('interestRate').value,
    term_months: term,
    start_date: startDate.toISOString().split('T')[0],
    end_date: endDate.toISOString().split('T')[0],
    status: 'active'
  }

  const { error } = await supabase.from('loans').insert(newLoan)
  if (error) alert('Error: ' + error.message)
  else {
    loanForm.reset()
    addFormDiv.style.display = 'none'
    showAddBtn.style.display = 'inline-block'
    loadLoans()
  }
})

loadLoans()