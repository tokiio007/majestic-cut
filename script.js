document.addEventListener('DOMContentLoaded', () => {
  // 1. Loading Screen
  window.addEventListener('load', () => {
    const loader = document.getElementById('loader');
    setTimeout(() => {
      loader.style.opacity = '0';
      setTimeout(() => loader.style.display = 'none', 500);
    }, 800);
  });

  // 2. Sticky Navbar & Mobile Menu
  const navbar = document.getElementById('navbar');
  const menuToggle = document.querySelector('.menu-toggle');
  const navLinks = document.querySelector('.nav-links');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) navbar.classList.add('scrolled');
    else navbar.classList.remove('scrolled');
  });

  menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    const icon = menuToggle.querySelector('i');
    icon.classList.toggle('fa-bars');
    icon.classList.toggle('fa-times');
  });

  // Close menu on link click
  document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('active');
      menuToggle.querySelector('i').classList.replace('fa-times', 'fa-bars');
    });
  });

  // 3. Scroll Reveal Animation
  const reveals = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  reveals.forEach(el => observer.observe(el));

  // 4. Booking Form Logic
  const form = document.getElementById('bookingForm');
  const msgBox = document.getElementById('bookingMessage');

  // Set min date to today
  const dateInput = document.getElementById('date');
  const today = new Date().toISOString().split('T')[0];
  dateInput.setAttribute('min', today);

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Validasi dasar HTML5 sudah berjalan, tambahan validasi custom
    const name = document.getElementById('name').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const service = document.getElementById('service').value;
    const date = document.getElementById('date').value;
    const time = document.getElementById('time').value;

    if (!name || !phone || !service || !date || !time) {
      showMsg('Harap isi semua field dengan benar.', 'error');
      return;
    }

    // Simpan ke localStorage
    const bookings = JSON.parse(localStorage.getItem('barber_bookings') || '[]');
    const newBooking = {
      id: Date.now(),
      name, phone, service, date, time,
      createdAt: new Date().toLocaleString('id-ID')
    };
    bookings.push(newBooking);
    localStorage.setItem('barber_bookings', JSON.stringify(bookings));

    showMsg('✅ Booking berhasil! Kami akan menghubungi Anda.', 'success');
    form.reset();
  });

  function showMsg(text, type) {
    msgBox.textContent = text;
    msgBox.className = `message-box ${type}`;
    msgBox.style.display = 'block';
    setTimeout(() => msgBox.style.display = 'none', 4000);
  }

  // Footer Year
  document.getElementById('year').textContent = new Date().getFullYear();
});