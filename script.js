const cards = document.querySelectorAll('.card');

cards.forEach(card => {
  card.addEventListener('click', () => {
    const details = card.querySelector('.details');
    details.hidden = !details.hidden;
  });
});