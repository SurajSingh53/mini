// Login mock
document.getElementById('loginForm')?.addEventListener('submit', e => {
  e.preventDefault();
  const user = document.getElementById('username').value.trim();
  const pass = document.getElementById('password').value.trim();
  if (user === "admin" && pass === "1234") {
    alert("Login successful!");
    window.location.href = 'dashboard.html';
  } else {
    alert("Invalid credentials!");
  }
});

// Filtering
document.getElementById('filterBtn')?.addEventListener('click', () => {
  const category = document.getElementById('filterCategory').value.toLowerCase();
  const search = document.getElementById('searchInput').value.toLowerCase();
  const rows = document.querySelectorAll('#reportTable tbody tr');

  rows.forEach(row => {
    const rowCategory = (row.dataset.category || "").toLowerCase();
    const rowLocation = (row.dataset.location || "").toLowerCase();
    const matchCategory = !category || rowCategory === category;
    const matchSearch = !search || rowLocation.includes(search);
    row.style.display = (matchCategory && matchSearch) ? "" : "none";
  });
});


// Modal view
const modal = document.getElementById('detailModal');
const modalBody = document.getElementById('modalBody');
const closeBtn = document.querySelector('.close-btn');

document.querySelectorAll('.view-btn').forEach(btn => {
  btn.addEventListener('click', e => {
    const row = e.target.closest('tr');
    const details = `
      <p><b>ID:</b> ${row.cells[0].innerText}</p>
      <p><b>Location:</b> ${row.cells[2].innerText}</p>
      <p><b>Category:</b> ${row.cells[3].innerText}</p>
      <p><b>Description:</b> ${row.cells[4].innerText}</p>
      <p><b>Status:</b> ${row.cells[5].innerText}</p>
    `;
    modalBody.innerHTML = details;
    modal.style.display = "flex";
  });
});

closeBtn?.addEventListener('click', () => modal.style.display = "none");
window.addEventListener('click', e => { if (e.target === modal) modal.style.display = "none"; });
