// ── SIAKAR DASHBOARD JS ──

document.addEventListener('DOMContentLoaded', () => {
  setupNotifToggle();
  animateProgressBars();
  animateCounters();
  setupNavItems();
  setupLogout();
  loadUserInfo();
});

function loadUserInfo() {
  const user = getSession();
  if (!user) return;
  const nameEls = document.querySelectorAll('.user-name, .topbar-username');
  nameEls.forEach(el => {
    el.textContent = user.name || user.company || 'Pengguna';
  });
  const avatarEls = document.querySelectorAll('.user-avatar, .topbar-avatar');
  avatarEls.forEach(el => {
    const nm = user.name || user.company || 'U';
    el.textContent = nm.charAt(0).toUpperCase();
  });
}

function animateProgressBars() {
  document.querySelectorAll('.progress-fill').forEach(bar => {
    const target = bar.dataset.width || '0';
    bar.style.width = '0';
    setTimeout(() => { bar.style.width = target; }, 300);
  });
  document.querySelectorAll('.skill-fill').forEach(bar => {
    const target = bar.dataset.width || '0';
    bar.style.width = '0';
    setTimeout(() => { bar.style.width = target; }, 500);
  });
}

function animateCounters() {
  document.querySelectorAll('.stat-value[data-count]').forEach(el => {
    const target = parseInt(el.dataset.count);
    let start = 0;
    const step = Math.ceil(target / 30);
    const timer = setInterval(() => {
      start = Math.min(start + step, target);
      el.textContent = start;
      if (start >= target) clearInterval(timer);
    }, 40);
  });
}

function setupNavItems() {
  document.querySelectorAll('.nav-item[data-id]').forEach(item => {
    item.addEventListener('click', () => {
      document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
      item.classList.add('active');
    });
  });
}

function setupLogout() {
  const btn = document.getElementById('logoutBtn');
  if (btn) {
    btn.addEventListener('click', () => {
      clearSession();
      // Redirect based on type
      const path = window.location.pathname;
      if (path.includes('/rekrut/')) {
        window.location.href = '../rekrut/login.html';
      } else {
        window.location.href = '../karir/login.html';
      }
    });
  }
}
