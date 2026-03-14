// ── SIAKAR AUTH JS ──

const MOCK_USERS = {
  workers: [
    { email: 'budi@email.com', nik: '3275011501900001', password: 'password123', name: 'Budi Santoso', role: 'worker' },
    { email: 'sari@email.com', nik: '3275012802950002', password: 'password123', name: 'Sari Dewi', role: 'worker' },
  ],
  employers: [
    { nib: '1234567890123', kode: 'INST001', password: 'password123', company: 'PT Teknologi Nusantara', role: 'employer' },
    { nib: '9876543210987', kode: 'PEMDA002', password: 'password123', company: 'Dinas Ketenagakerjaan Jakarta', role: 'employer' },
  ]
};

function saveSession(user) {
  localStorage.setItem('siakar_user', JSON.stringify(user));
}
function getSession() {
  const s = localStorage.getItem('siakar_user');
  return s ? JSON.parse(s) : null;
}
function clearSession() {
  localStorage.removeItem('siakar_user');
}

// Worker Login
function loginWorker(identifier, password) {
  const user = MOCK_USERS.workers.find(u =>
    (u.email === identifier || u.nik === identifier) && u.password === password
  );
  return user || null;
}

// Employer Login
function loginEmployer(identifier, password) {
  const user = MOCK_USERS.employers.find(u =>
    (u.nib === identifier || u.kode === identifier) && u.password === password
  );
  return user || null;
}

// OTP input behavior
function setupOTPInputs(containerSelector) {
  const inputs = document.querySelectorAll(containerSelector + ' .otp-input');
  if (!inputs.length) return;
  inputs.forEach((input, i) => {
    input.addEventListener('input', () => {
      if (input.value.length === 1 && inputs[i+1]) inputs[i+1].focus();
    });
    input.addEventListener('keydown', (e) => {
      if (e.key === 'Backspace' && !input.value && inputs[i-1]) inputs[i-1].focus();
    });
  });
}

// Show modal
function showModal(id) {
  const m = document.getElementById(id);
  if (m) { m.classList.add('open'); }
}
function hideModal(id) {
  const m = document.getElementById(id);
  if (m) { m.classList.remove('open'); }
}

// Notification dropdown toggle
function setupNotifToggle() {
  const btn = document.getElementById('notifBtn');
  const dropdown = document.getElementById('notifDropdown');
  if (!btn || !dropdown) return;
  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    dropdown.classList.toggle('open');
  });
  document.addEventListener('click', () => dropdown.classList.remove('open'));
}

// Active nav item
function setActiveNav(menuId) {
  document.querySelectorAll('.nav-item').forEach(item => {
    item.classList.remove('active');
    if (item.dataset.id === menuId) item.classList.add('active');
  });
}

// Toast notification
function showToast(msg, type = 'success') {
  const toast = document.createElement('div');
  toast.style.cssText = `
    position:fixed;bottom:28px;right:28px;z-index:9999;
    background:${type==='success'?'#166534':'#991b1b'};
    color:white;padding:14px 22px;border-radius:10px;
    font-family:Lato,sans-serif;font-size:14px;font-weight:700;
    box-shadow:0 8px 30px rgba(0,0,0,0.2);
    animation:slideUp 0.3s ease;
  `;
  toast.textContent = msg;
  document.body.appendChild(toast);
  setTimeout(() => toast.remove(), 3500);
}
