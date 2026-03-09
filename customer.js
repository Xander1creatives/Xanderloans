import { supabase } from 'supabase.js'

const tbody = document.querySelector('#customersTable tbody')
const addFormDiv = document.getElementById('addForm')
const showAddBtn = document.getElementById('showAddForm')
const cancelBtn = document.getElementById('cancelAdd')
const customerForm = document.getElementById('customerForm')

// Toggle add form
showAddBtn.addEventListener('click', () => {
  addFormDiv.style.display = 'block'
  showAddBtn.style.display = 'none'
})
cancelBtn.addEventListener('click', () => {
  addFormDiv.style.display = 'none'
  showAddBtn.style.display = 'inline-block'
  customerForm.reset()
})

// Load customers
async function loadCustomers() {
  const { data: customers, error } = await supabase
    .from('customers')
    .select('*')
    .order('name')
  if (error) console.error(error)
  else renderCustomers(customers)
}

function renderCustomers(customers) {
  tbody.innerHTML = customers.map(c => `
    <tr>
      <td>${c.name}</td>
      <td>${c.email || '-'}</td>
      <td>${c.phone || '-'}</td>
      <td>
        <a href="customer.html?id=${c.id}">View</a>
      </td>
    </tr>
  `).join('')
}

// Add customer
customerForm.addEventListener('submit', async (e) => {
  e.preventDefault()
  const newCustomer = {
    name: document.getElementById('name').value,
    email: document.getElementById('email').value || null,
    phone: document.getElementById('phone').value || null,
    address: document.getElementById('address').value || null
  }
  const { error } = await supabase.from('customers').insert(newCustomer)
  if (error) {
    alert('Error: ' + error.message)
  } else {
    customerForm.reset()
    addFormDiv.style.display = 'none'
    showAddBtn.style.display = 'inline-block'
    loadCustomers()
  }
})

loadCustomers()