const cards = document.getElementById('cards');
const search = document.getElementById('search');
const stage = document.getElementById('stage');
const followOn = document.getElementById('followOn');
const resetFilters = document.getElementById('resetFilters');
const resultCount = document.getElementById('resultCount');

function avgScore(d) {
  return ((d.strategicFit + d.urgency + d.budgetOwner + d.partnershipLikelihood) / 4).toFixed(1);
}

function unique(values) {
  return [...new Set(values)].filter(Boolean).sort();
}

function populateFilters() {
  unique(deals.map(d => d.stage)).forEach(v => {
    stage.insertAdjacentHTML('beforeend', `<option value="${v}">${v}</option>`);
  });

  unique(deals.map(d => d.followOn)).forEach(v => {
    followOn.insertAdjacentHTML('beforeend', `<option value="${v}">${v}</option>`);
  });

  const cvcCount = new Set(deals.flatMap(d => d.cvc.split(',').map(x => x.trim()))).size;
  document.getElementById('metricCVCs').textContent = `${cvcCount}`;
  document.getElementById('metricCompanies').textContent = deals.length;
  document.getElementById('metricScore').textContent = (
    deals.reduce((sum, d) => sum + Number(avgScore(d)), 0) / deals.length
  ).toFixed(1);
}

function scoreBar(label, value) {
  return `<div class="score-row"><span>${label}</span><div class="bar"><i style="width:${value * 10}%"></i></div><b>${value}</b></div>`;
}

function render() {
  const q = search.value.toLowerCase().trim();

  const filtered = deals.filter(d => {
    const text = Object.values(d).join(' ').toLowerCase();
    return (stage.value === 'all' || d.stage === stage.value) &&
      (followOn.value === 'all' || d.followOn === followOn.value) &&
      (!q || text.includes(q));
  }).sort((a, b) => avgScore(b) - avgScore(a));

  resultCount.textContent = `Showing ${filtered.length} of ${deals.length} companies`;

  cards.innerHTML = filtered.map((d, index) => `
    <article class="card interactive-card" data-index="${index}">
      <div class="card-top">
        <div>
          <p class="tag">${d.category}</p>
          <h3>${d.company}</h3>
          <p class="mini-meta">${d.stage} · Follow-on: ${d.followOn}</p>
        </div>
        <div class="score"><span>${avgScore(d)}</span><small>score</small></div>
      </div>

      <p class="problem">${d.problem}</p>

      <div class="detail">
        <strong>CVC targets</strong>
        <span>${d.cvc}</span>
      </div>

      <div class="card-expanded">
        <div class="detail"><strong>Business units</strong><span>${d.businessUnit}</span></div>
        <div class="detail"><strong>Intro value</strong><span>${d.introValue}</span></div>
        <div class="thesis">${d.thesis}</div>
        <div class="score-grid">
          ${scoreBar('Fit', d.strategicFit)}
          ${scoreBar('Urgency', d.urgency)}
          ${scoreBar('Buyer', d.budgetOwner)}
          ${scoreBar('Partner', d.partnershipLikelihood)}
        </div>
      </div>

      <button class="expand-button" type="button">View full thesis</button>
    </article>
  `).join('') || '<p class="empty">No matches found. Try clearing the filters.</p>';

  document.querySelectorAll('.interactive-card').forEach(card => {
    card.addEventListener('click', () => {
      card.classList.toggle('open');
      const button = card.querySelector('.expand-button');
      button.textContent = card.classList.contains('open') ? 'Hide thesis' : 'View full thesis';
    });
  });
}

[search, stage, followOn].forEach(el => {
  el.addEventListener('input', render);
  el.addEventListener('change', render);
});

resetFilters.addEventListener('click', () => {
  search.value = '';
  stage.value = 'all';
  followOn.value = 'all';
  render();
});

populateFilters();
render();
