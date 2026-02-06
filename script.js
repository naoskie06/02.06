function go(n) {
  document.querySelectorAll('.screen')
    .forEach(s => s.classList.remove('active'));
  document.getElementById('s' + n).classList.add('active');
}

function openGift(giftNumber) {
  const modal = document.getElementById('giftModal' + giftNumber);
  modal.classList.add('show');
}

function closeGift() {
  document.querySelectorAll('.gift-modal').forEach(m => m.classList.remove('show'));
}