const cards = document.querySelectorAll('.card');

cards.forEach(card => {
  card.addEventListener('click', () => {
    const details = card.querySelector('.details');
    details.hidden = !details.hidden;
  });
});

const allSkills = [
  { title: 'Python Tutoring', category: 'Programming', price: 20 },
  { title: 'JavaScript Help', category: 'Programming', price: 25 },
  { title: 'Guitar Lessons', category: 'Music', price: 15 },
  { title: 'Resume Review', category: 'Career', price: 0 }
];

function renderSkills(container, list) {
  container.innerHTML = '';
  if (list.length === 0) {
    container.textContent = 'No skills found.';
    return;
  }
  list.forEach((skill) => {
    const card = document.createElement('div');
    card.className = 'skill-card';
    const title = document.createElement('h3');
    title.textContent = skill.title;
    const details = document.createElement('p');
    const price = skill.price === 0 ? 'Free' : `$${skill.price}/hr`;
    details.textContent = `${skill.category} - ${price}`;
    card.append(title, details);
    container.appendChild(card);
  });
}

const skillList = document.getElementById('skill-list');

document.querySelectorAll('[data-category]').forEach((button) => {
  button.addEventListener('click', () => {
    renderSkills(skillList, filterSkillsByCategory(allSkills, button.dataset.category));
  });
});

renderSkills(skillList, allSkills);

document.getElementById('calculate-btn').addEventListener('click', () => {
  const rate = document.getElementById('rate').value;
  const hours = document.getElementById('hours').value;
  const result = document.getElementById('cost-result');

  if (rate === '' || hours === '' || Number(rate) < 0 || Number(hours) < 0) {
    result.textContent = 'Enter a rate and hours of 0 or more.';
    return;
  }
  const total = calculateTotalCosts(Number(rate), Number(hours));
  result.textContent = `Total: $${total.toFixed(2)}`;
});

document.getElementById('match-btn').addEventListener('click', () => {
  const category = document.getElementById('match-category').value;
  const maxPrice = document.getElementById('max-price').value;
  const results = document.getElementById('match-results');

  if (maxPrice === '' || Number(maxPrice) < 0) {
    results.textContent = 'Enter a max price of 0 or more.';
    return;
  }
  const needs = { category, maxPrice: Number(maxPrice) };
  renderSkills(results, matchSkillsToUser(needs, allSkills));
});