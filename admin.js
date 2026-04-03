document.addEventListener('DOMContentLoaded', () => {
  const tbody = document.getElementById('tableBody');
  const table = document.getElementById('bookingTable');
  const clearBtn = document.getElementById('clearAll');

  function renderBookings() {
    const bookings = JSON.parse(localStorage.getItem('barber_bookings') || '[]');
    tbody.innerHTML = '';

    if (bookings.length === 0) {
      table.style.display = 'none';
      tbody.parentElement.innerHTML += `<div class="empty">Belum ada booking masuk.</div>`;
      return;
    }

    bookings.sort((a, b) => b.id - a.id); // Terbaru di atas

    bookings.forEach(b => {
      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td>${b.name}</td>
        <td>${b.phone}</td>
        <td><span class="accent">${b.service}</span></td>
        <td>${b.date} • ${b.time}</td>
        <td><button class="btn-del" data-id="${b.id}">Hapus</button></td>
      `;
      tbody.appendChild(tr);
    });

    document.querySelectorAll('.btn-del').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const id = parseInt(e.target.dataset.id);
        if(confirm('Yakin hapus booking ini?')) {
          const updated = bookings.filter(b => b.id !== id);
          localStorage.setItem('barber_bookings', JSON.stringify(updated));
          renderBookings();
        }
      });
    });
  }

  clearBtn.addEventListener('click', () => {
    if(confirm('Hapus semua data booking? Tindakan ini tidak bisa dibatalkan.')) {
      localStorage.removeItem('barber_bookings');
      renderBookings();
    }
  });

  renderBookings();
});