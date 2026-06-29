const cards = document.getElementById('cards');
const search = document.getElementById('search');
const stage = document.getElementById('stage');
const followOn = document.getElementById('followOn');

function avgScore(d) {
  return ((d.strategicFit + d.urgency + d.budgetOwner + d.partnershipLikelihood) / 4).toFixed(1);
}

function unique(values) {
  return [...new Set(values)].filter(Boolean).sort();
}

function populateFilters() {
  unique(deals.map(d => d.stage)).forEach(v => stage.insertAdjacentHTML('beforeend', `<option value="${v}">${v}</option>`));
  unique(deals.map(d => d.followOn)).forEach(v => followOn.insertAdjacentHTML('beforeend', `<option value="${v}">${v}</option>`));
  const cvcCount = new Set(deals.flatMap(d => d.cvc.split(',').map(x => x.trim()))).size;
  document.getElementById('metricCVCs').textContent = `${cvcCount}`;
  document.getElementById('metricCompanies').textContent = deals.length;
  document.getElementById('metricScore').textContent = (deals.reduce((sum, d) => sum + Number(avgScore(d)), 0) / deals.length).toFixed(1);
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

  cards.innerHTML = filtered.map(d => `
    <article class="card">
      <div class="card-top">
        <div><p class="tag">${d.category}</p><h3>${d.company}</h3></div>
        <div class="score"><span>${avgScore(d)}</span><small>score</small></div>
      </div>
      <p class="problem">${d.problem}</p>
      <div class="detail"><strong>CVC targets</strong><span>${d.cvc}</span></div>
      <div class="detail"><strong>Business units</strong><span>${d.businessUnit}</span></div>
      <div class="detail"><strong>Intro value</strong><span>${d.introValue}</span></div>
      <div class="thesis">${d.thesis}</div>
      <div class="score-grid">
        ${scoreBar('Fit', d.strategicFit)}
        ${scoreBar('Urgency', d.urgency)}
        ${scoreBar('Buyer', d.budgetOwner)}
        ${scoreBar('Partner', d.partnershipLikelihood)}
      </div>
      <div class="card-foot"><span>${d.stage}</span><span>Follow-on: ${d.followOn}</span></div>
    </article>
  `).join('') || '<p class="empty">No matches found.</p>';
}

[search, stage, followOn].forEach(el => el.addEventListener('input', render));
populateFilters();
render();
