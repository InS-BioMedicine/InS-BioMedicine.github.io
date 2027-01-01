// Tab navigation & hash routing
const navButtons = document.querySelectorAll('.nav-btn');
const panels = document.querySelectorAll('.tab-panel');

function activateTab(tabId) {
  const target = document.getElementById(tabId) ? tabId : 'home';
  navButtons.forEach(btn => btn.classList.toggle('active', btn.dataset.tab === target));
  panels.forEach(p => p.classList.toggle('active', p.id === target));
  if (window.location.hash !== '#' + target) {
    history.replaceState(null, '', '#' + target);
  }
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

navButtons.forEach(btn => {
  btn.addEventListener('click', () => activateTab(btn.dataset.tab));
});

document.querySelectorAll('[data-goto]').forEach(el => {
  el.addEventListener('click', (e) => {
    e.preventDefault();
    activateTab(el.dataset.goto);
  });
});

window.addEventListener('hashchange', () => {
  const id = window.location.hash.replace('#', '') || 'home';
  activateTab(id);
});

// Publications loader & interactive filter
let allPubs = [];
let activeFilter = 'all';

async function loadPublications() {
  try {
    const res = await fetch('data/publications.json');
    allPubs = await res.json();
    allPubs.sort((a, b) => b.year - a.year);
    renderPublications();
  } catch (err) {
    document.getElementById('pub-list').innerHTML =
      '<div class="card"><p>Unable to load publications database. Please visit <a href="https://github.com/InS-BioMedicine">github.com/InS-BioMedicine</a>.</p></div>';
  }
}

function renderPublications() {
  const query = (document.getElementById('pub-search').value || '').toLowerCase().trim();
  const listEl = document.getElementById('pub-list');
  const countEl = document.getElementById('pub-count');

  const filtered = allPubs.filter(pub => {
    const matchesType = activeFilter === 'all' || pub.type === activeFilter;
    const blob = `${pub.title} ${pub.authors} ${pub.journal} ${pub.year} ${pub.abstract} ${(pub.tags || []).join(' ')}`.toLowerCase();
    const matchesQuery = !query || blob.includes(query);
    return matchesType && matchesQuery;
  });

  countEl.textContent = `Showing ${filtered.length} of ${allPubs.length} publications`;

  if (!filtered.length) {
    listEl.innerHTML = '<div class="card"><p>No publications match your search criteria.</p></div>';
    return;
  }

  listEl.innerHTML = filtered.map(pub => {
    const badgeClass = pub.type === 'article' ? 'teal' : (pub.type === 'preprint' ? 'coral' : '');
    const doiLink = pub.doi ? `<a class="small-btn" href="https://doi.org/${pub.doi}" target="_blank" rel="noopener">DOI: ${pub.doi}</a>` : '';
    const pmidLink = pub.pmid ? `<a class="small-btn" href="https://pubmed.ncbi.nlm.nih.gov/${pub.pmid}/" target="_blank" rel="noopener">PubMed: ${pub.pmid}</a>` : '';
    const viewLink = (!pub.pmid && pub.url) ? `<a class="small-btn" href="${pub.url}" target="_blank" rel="noopener">Repository / Portal</a>` : '';
    const tagsHtml = (pub.tags || []).map(t => `<span class="tag">${t}</span>`).join('');

    return `
      <article class="pub-item ${pub.type}">
        <div class="pub-meta">
          <span class="tag ${badgeClass}">${pub.typeLabel}</span>
          <span class="tag">${pub.year}</span>
        </div>
        <h3 class="pub-title">${pub.title}</h3>
        <div class="pub-authors">${pub.authors}</div>
        <div class="pub-journal">${pub.journal}${pub.volume ? ' · ' + pub.volume : ''}</div>
        <p class="pub-abstract">${pub.abstract}</p>
        <div class="pub-links">
          ${pmidLink}
          ${doiLink}
          ${viewLink}
          <button class="small-btn copy-bib-btn" data-id="${pub.id}">Copy BibTeX</button>
        </div>
        <div class="tag-list">${tagsHtml}</div>
      </article>
    `;
  }).join('');

  document.querySelectorAll('.copy-bib-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const pub = allPubs.find(p => p.id === btn.dataset.id);
      if (pub && pub.bibtex) {
        navigator.clipboard.writeText(pub.bibtex).then(() => {
          const orig = btn.textContent;
          btn.textContent = 'Copied!';
          setTimeout(() => btn.textContent = orig, 1600);
        });
      }
    });
  });
}

document.querySelectorAll('.pill').forEach(pill => {
  pill.addEventListener('click', () => {
    document.querySelectorAll('.pill').forEach(p => p.classList.remove('active'));
    pill.classList.add('active');
    activeFilter = pill.dataset.filter;
    renderPublications();
  });
});

document.getElementById('pub-search').addEventListener('input', renderPublications);

// Initialize
const initialTab = window.location.hash.replace('#', '') || 'home';
activateTab(initialTab);
loadPublications();
