// js/common.js
import { requireAuth, logout } from 'auth.js'

// Protect page
await requireAuth()

// Inject sidebar HTML
document.body.insertAdjacentHTML('afterbegin', `
  <div class="sidebar">
    <h2>Loan Manager</h2>
    <a href="index.html">Dashboard</a>
    <a href="customers.html">Customers</a>
    <a href="loans.html">Loans</a>
    <a href="payments.html">Payments</a>
    <a href="#" id="logoutBtn" class="logout-btn">Logout</a>
  </div>
  <div class="main-content" id="mainContent">
    <!-- Page content will be placed here -->
  </div>
`)

// Move the original content into mainContent
const mainContent = document.getElementById('mainContent')
while (document.body.children.length > 1) {
  mainContent.appendChild(document.body.children[1])
}

// Logout handler
document.getElementById('logoutBtn').addEventListener('click', async () => {
  await logout()
  window.location.href = 'login.html'
})