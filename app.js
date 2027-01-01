// Bilingual EN / FR Translations
const TRANSLATIONS = {
  en: {
    nav_home: 'Overview',
    nav_biomed: 'Biomedicine',
    nav_research: 'Research Programs',
    nav_pubs: 'Publications',
    nav_contact: 'Collaborate',
    hero_badge: 'Translational Biomedical Research Portal',
    hero_title: 'Bridging Molecular Pathophysiology &amp; Clinical Precision Oncology',
    hero_lead: '<strong>InS BioMedicine</strong> applies molecular biology, proteogenomics, and evidence-based clinical trial auditing to decode <strong>post-translational modification (PTM) signaling networks</strong>—translating cytoskeletal (Keratin 8/18) and stress-chaperone (HSPB1) stoichiometry into clinically actionable biomarkers.',
    btn_explore_pubs: 'Explore Publications',
    btn_active_prog: 'Active Research Programs',
    btn_github: 'GitHub Organization',
    logo_caption: '<strong>InS BioMedicine</strong><br />Proteogenomics · Cytoskeletal Oncology · Clinical Biomarkers',
    m1_label: 'CPTAC Primary Tumors Audited (PDAC &amp; LUAD Phosphoproteomics)',
    m2_label: 'CCLE / GDSC Epithelial Cancer Lines Validated In Vitro',
    m3_val: '4 Trials',
    m3_label: 'Randomized Phase II MEK1/2i &amp; Apatorsen Cohorts Audited',
    m4_label: 'Simon–Paik–Hayes Prospective–Retrospective Standards',
    cont_kicker: 'The Translational Continuum',
    cont_title: 'From Fundamental Biology to Clinical Validation',
    cont_desc: 'Rooted in the core paradigm of modern biomedicine, our workflow connects laboratory mechanistic biology to rigorous clinical trial biomarker verification.',
    p1_badge: 'Stage 1 · Basic Research',
    p1_title: 'Molecular &amp; Cellular Mechanisms',
    p1_desc: 'Dissecting intermediate filament phosphorylation (KRT8-Ser431/Ser73), small heat shock protein dynamics (HSPB1-Ser15/Ser82), and MAPK/ERK vs. p38/MK2 signaling cascades in epithelial tumors.',
    p2_badge: 'Stage 2 · Translational Science',
    p2_title: 'Proteogenomics &amp; Assay Engineering',
    p2_desc: 'Normalizing site-specific PTM stoichiometry across CPTAC and CCLE/GDSC cohorts, resolving cold-ischemia FFPE artifacts, and specifying targeted Fe-NTA-PRM mass spectrometry panels.',
    p3_badge: 'Stage 3 · Clinical Validation',
    p3_title: 'Prospective–Retrospective Trials',
    p3_desc: 'Testing formal biomarker × treatment interaction hypotheses in archived biospecimens from completed randomized Phase II trials (Vivli/GSK, SCRI, NCI NCTN Navigator).',
    bio_kicker: 'Scientific Foundation',
    bio_title: 'What Is Biomedicine at InS BioMedicine?',
    bio_desc: 'Biomedicine applies the natural sciences—molecular biology, biochemistry, genetics, pharmacology, and physiology—to uncover the root molecular mechanisms of disease and translate those discoveries into precision diagnostics and targeted therapeutics.',
    b1_title: 'Molecular &amp; Cellular Biology',
    b1_desc: 'Investigating intracellular signaling, protein post-translational modifications, and cytoskeletal remodeling (Keratin 8/18 intermediate filaments and HSPB1 molecular chaperones) that govern cell survival and plasticity.',
    b2_title: 'Pathophysiology of Cancer',
    b2_desc: 'Mapping how disordered MAPK/ERK and p38/MK2 stress pathways drive tumor progression, epithelial–mesenchymal transition (EMT), apoptosis evasion, and ferroptosis resistance in PDAC, NSCLC, and HCC.',
    b3_title: 'Pharmacology &amp; Therapeutics',
    b3_desc: 'Evaluating drug–target interactions and adaptive resistance to allosteric MEK1/2 inhibitors (trametinib, selumetinib), antisense oligonucleotides (apatorsen/OGX-427), and emerging KRAS inhibitors.',
    b4_title: 'Genomics &amp; Proteogenomics',
    b4_desc: 'Integrating somatic mutation profiles (KRAS G12D/G12V/G12R) with global mass-spectrometry proteomics and phosphoproteomics (CPTAC, TCGA) to capture functional signaling heterogeneity invisible to DNA sequencing alone.',
    b5_title: 'Pre-Analytical &amp; Biobank Science',
    b5_desc: 'Addressing real-world pathology constraints—including surgical cold ischemia, FFPE phosphoprotein stability, multi-modal biopsy division, and liquid biopsy (circulating M30/M65 &amp; serum HSPB1) contingencies.',
    b6_title: 'Evidence-Based Clinical Translation',
    b6_desc: 'Designing statistically powered prospective–retrospective biomarker studies aligned with REMARK reporting guidelines and Simon–Paik–Hayes Level IB validation standards.',
    res_kicker: 'Active Portfolio',
    res_title: 'Translational Research Programs',
    res_desc: 'Our research integrates open-source clinical trial auditing, human tumor phosphoproteomics, and pharmacogenomic modeling.',
    r1_title: 'Program 1 · K8-Hi / HSPB1-Hi PTM Retrospective Trial Re-Analysis',
    r1_p1: 'Systematic de-risking of archived biospecimen re-analysis across completed MEK1/2 inhibitor (<strong>NCT01231581</strong>, <strong>NCT01658943 SWOG S1115</strong>) and apatorsen (<strong>NCT01844817 RAINIER</strong>, <strong>NCT01829113 SPRUCE</strong>) randomized Phase II trials.',
    r1_p2: 'Using CPTAC PDAC (<em>N</em> = 140) and LUAD (<em>N</em> = 110), we established that normalized <strong>pKRT8-Ser431 / pHSPB1-Ser15 stoichiometry</strong> tracks KRAS/ERK1/2 flux (<em>ρ</em> = +0.601, <em>p</em> = 4.4 × 10<sup>−15</sup>), whereas <strong>pHSPB1-Ser82</strong> specifically reports MK2 stress signaling (<em>ρ</em> = +0.64 in LUAD).',
    r2_title: 'Program 2 · Pan-Epithelial Keratin 8/18 PTM Multi-Omic Atlas',
    r2_p1: 'Extending foundational wet-lab studies in HepG2/Hep3B hepatocellular carcinoma models linking K8 phosphorylation (pS73, pS431), active Hsp27 (pS82), and PI3K/Akt/NF-κB survival signaling to five major epithelial cohorts (<strong>LIHC, PAAD, LUAD, LUSC, CESC</strong>).',
    r2_p2: 'Focused on early-stage detection biomarkers (normal/premalignant vs. Stage I–II tumors) and companion pharmacogenomic signatures across TCGA, CPTAC, and DepMap/GDSC.',
    fig1_cap: '<strong>Figure 1. CPTAC PDAC (<em>N</em> = 140) &amp; LUAD (<em>N</em> = 110) Phosphoproteomic De-Risking.</strong> Normalized <code>pKRT8-Ser431</code> and <code>pHSPB1-Ser15</code> stoichiometry tightly couples to ERK1/2 activation in PDAC, enriches selectively in <em>KRAS</em>-mutant LUAD (<em>p</em> = 0.045 and <em>p</em> = 0.005), and remains prognostically neutral at baseline (log-rank <em>p</em> = 0.621).',
    fig2_cap: '<strong>Figure 2. CCLE / GDSC <em>In Vitro</em> MEK1/2 Inhibitor Sensitivity Validation.</strong> <code>K8-Hi / HSPB1-Hi</code> epithelial cell lines exhibit 4- to 5-fold lower median trametinib IC50 than <code>K8-Lo / HSPB1-Lo</code> lines (pan-epithelial <em>p</em> = 1.7 × 10<sup>−4</sup>; NSCLC <em>p</em> = 0.034), whereas unmodified total HSPB1 protein is non-predictive.',
    pub_kicker: 'Scientific Output',
    pub_title: 'Publications, Preprints &amp; Theses',
    pub_desc: 'Complete, searchable catalog of peer-reviewed articles, working manuscripts, and theses from InS BioMedicine. Use the filters below or copy formatted BibTeX citations directly.',
    pub_placeholder: 'Search by title, author, biomarker (e.g., KRT8, HSPB1, biopsy, CPTAC)...',
    f_all: 'All',
    f_art: 'Peer-Reviewed',
    f_pre: 'Preprints / In Prep',
    f_the: 'Theses',
    con_kicker: 'Partnerships &amp; Governance',
    con_title: 'Collaborate with InS BioMedicine',
    con_desc: 'We welcome academic, clinical, and biobanking collaborations across translational oncology, targeted FFPE mass spectrometry, and prospective–retrospective biomarker validation.',
    con_c1_title: 'Principal Contact',
    con_c1_p1: '<strong>Christian Ndofusu Mayemba, M.Sc.</strong><br />Founder &amp; Translational Researcher, InS BioMedicine<br />Université de Montréal',
    con_email_lbl: 'Email:',
    con_gh_lbl: 'GitHub Organization:',
    con_c2_title: 'Open-Science &amp; Biobank Pathways',
    con_c2_p1: 'Our retrospective biomarker initiatives adhere to transparent data governance, reproducible computational pipelines, and formal IRB / Material Transfer Agreement (MTA) compliance with:',
    foot_org: 'InS BioMedicine · Translational Oncology, Proteogenomics &amp; Post-Translational Biomarker Research',
    foot_gh: 'GitHub Organization',
    pub_showing: (f, t) => `Showing ${f} of ${t} publications`,
    pub_empty: 'No publications match your search criteria.',
    pub_copy: 'Copy BibTeX',
    pub_copied: 'Copied!',
    pub_repo: 'Repository / Portal',
    type_article: 'Peer-Reviewed Article',
    type_preprint: 'Manuscript / Preprint',
    type_thesis: 'M.Sc. Thesis'
  },
  fr: {
    nav_home: 'Accueil',
    nav_biomed: 'Biomédecine',
    nav_research: 'Programmes',
    nav_pubs: 'Publications',
    nav_contact: 'Collaborer',
    hero_badge: 'Portail de Recherche Biomédicale Translationnelle',
    hero_title: 'Relier la Physiopathologie Moléculaire à l\'Oncologie Clinique de Précision',
    hero_lead: '<strong>InS BioMedicine</strong> mobilise la biologie moléculaire, la protéogénomique et l\'audit d\'essais cliniques pour décrypter les <strong>réseaux de modifications post-traductionnelles (PTM)</strong>—traduisant la stœchiométrie des kératines (KRT8/18) et de la chaperonne de stress HSPB1 en biomarqueurs cliniquement exploitables.',
    btn_explore_pubs: 'Voir les Publications',
    btn_active_prog: 'Programmes de Recherche',
    btn_github: 'Organisation GitHub',
    logo_caption: '<strong>InS BioMedicine</strong><br />Protéogénomique · Oncologie Cytosquelettique · Biomarqueurs Cliniques',
    m1_label: 'Tumeurs Primaires CPTAC Auditées (Phosphoprotéomique PDAC &amp; LUAD)',
    m2_label: 'Lignées Épithéliales CCLE / GDSC Validées In Vitro',
    m3_val: '4 Essais',
    m3_label: 'Essais Randomisés Phase II MEK1/2i &amp; Apatorsen Audités',
    m4_label: 'Standards Prospectifs–Rétrospectifs Simon–Paik–Hayes',
    cont_kicker: 'Le Continuum Translationnel',
    cont_title: 'De la Biologie Fondamentale à la Validation Clinique',
    cont_desc: 'Ancrée dans le paradigme central de la biomédecine moderne, notre démarche relie la biologie mécanistique de laboratoire à la validation rigoureuse de biomarqueurs en essais cliniques.',
    p1_badge: 'Étape 1 · Recherche Fondamentale',
    p1_title: 'Mécanismes Moléculaires &amp; Cellulaires',
    p1_desc: 'Étude de la phosphorylation des filaments intermédiaires (KRT8-Ser431/Ser73), de la dynamique de HSPB1 (Ser15/Ser82) et des cascades MAPK/ERK vs p38/MK2 dans les tumeurs épithéliales.',
    p2_badge: 'Étape 2 · Science Translationnelle',
    p2_title: 'Protéogénomique &amp; Ingénierie d\'Essais',
    p2_desc: 'Normalisation de la stœchiométrie PTM sur CPTAC et CCLE/GDSC, maîtrise des artefacts d\'ischémie froide en FFPE et conception de panels ciblés Fe-NTA-PRM-MS.',
    p3_badge: 'Étape 3 · Validation Clinique',
    p3_title: 'Essais Prospectifs–Rétrospectifs',
    p3_desc: 'Tests formels d\'interaction biomarqueur × traitement sur biospécimens archivés d\'essais de phase II randomisés (Vivli/GSK, SCRI, NCI NCTN Navigator).',
    bio_kicker: 'Fondements Scientifiques',
    bio_title: 'La Biomédecine chez InS BioMedicine',
    bio_desc: 'La biomédecine applique les sciences naturelles—biologie moléculaire, biochimie, génétique, pharmacologie et physiologie—pour élucider les mécanismes moléculaires des maladies et les traduire en diagnostics de précision et thérapies ciblées.',
    b1_title: 'Biologie Moléculaire &amp; Cellulaire',
    b1_desc: 'Exploration de la signalisation intracellulaire, des modifications post-traductionnelles et du remodelage cytosquelettique (Kératines 8/18 et chaperonne HSPB1) régissant la survie et la plasticité tumorales.',
    b2_title: 'Physiopathologie du Cancer',
    b2_desc: 'Cartographie de la dérégulation des voies MAPK/ERK et p38/MK2 dans la progression tumorale, la transition épithélio-mésenchymateuse (EMT) et la résistance à l\'apoptose et à la ferroptose (PDAC, NSCLC, CHC).',
    b3_title: 'Pharmacologie &amp; Thérapeutique',
    b3_desc: 'Évaluation des interactions médicament–cible et de la résistance adaptative aux inhibiteurs allostériques de MEK1/2 (trametinib, sélumétinib), aux oligonucléotides antisens (apatorsen/OGX-427) et aux inhibiteurs de KRAS.',
    b4_title: 'Génomique &amp; Protéogénomique',
    b4_desc: 'Intégration des profils mutationnels (KRAS G12D/G12V/G12R) avec la protéomique et la phosphoprotéomique par spectrométrie de masse (CPTAC, TCGA) pour capturer l\'hétérogénéité fonctionnelle invisible à l\'ADN seul.',
    b5_title: 'Science Pré-Analytique &amp; Biobanques',
    b5_desc: 'Gestion des contraintes pathologiques réelles : ischémie froide chirurgicale, stabilité des phosphoprotéines en FFPE, division multimodale des biopsies et alternatives liquides (M30/M65 &amp; HSPB1 sérique).',
    b6_title: 'Translation Clinique Fondée sur les Preuves',
    b6_desc: 'Conception d\'études prospectives–rétrospectives statistiquement calibrées selon les recommandations REMARK et les critères de niveau IB de Simon–Paik–Hayes.',
    res_kicker: 'Portefeuille Actif',
    res_title: 'Programmes de Recherche Translationnelle',
    res_desc: 'Nos programmes combinent audit d\'essais cliniques open-source, phosphoprotéomique tumorale humaine et modélisation pharmacogénomique.',
    r1_title: 'Programme 1 · Ré-Analyse Rétrospective PTM K8-Hi / HSPB1-Hi',
    r1_p1: 'Dé-risquage systématique de la ré-analyse d\'échantillons archivés issus d\'essais randomisés de phase II d\'inhibiteurs de MEK1/2 (<strong>NCT01231581</strong>, <strong>NCT01658943 SWOG S1115</strong>) et d\'apatorsen (<strong>NCT01844817 RAINIER</strong>, <strong>NCT01829113 SPRUCE</strong>).',
    r1_p2: 'Sur CPTAC PDAC (<em>N</em> = 140) et LUAD (<em>N</em> = 110), la stœchiométrie normalisée <strong>pKRT8-Ser431 / pHSPB1-Ser15</strong> reflète fidèlement le flux KRAS/ERK1/2 (<em>ρ</em> = +0,601, <em>p</em> = 4,4 × 10<sup>−15</sup>), tandis que <strong>pHSPB1-Ser82</strong> signe spécifiquement la voie de stress MK2 (<em>ρ</em> = +0,64 en LUAD).',
    r2_title: 'Programme 2 · Atlas Multi-Omique Pan-Épithélial des PTM K8/K18',
    r2_p1: 'Extension des travaux expérimentaux sur modèles hépatocellulaires HepG2/Hep3B (axe K8 pS73/pS431, Hsp27 pS82 et survie PI3K/Akt/NF-κB) à cinq cohortes épithéliales majeures (<strong>LIHC, PAAD, LUAD, LUSC, CESC</strong>).',
    r2_p2: 'Axé sur les biomarqueurs de détection précoce (tissu normal/prémalin vs stades I–II) et les signatures pharmacogénomiques compagnons (TCGA, CPTAC, DepMap/GDSC).',
    fig1_cap: '<strong>Figure 1. Dé-risquage Phosphoprotéomique CPTAC PDAC (<em>N</em> = 140) &amp; LUAD (<em>N</em> = 110).</strong> La stœchiométrie <code>pKRT8-Ser431</code> / <code>pHSPB1-Ser15</code> est fortement couplée à ERK1/2 dans le PDAC, enrichie dans les LUAD mutés <em>KRAS</em> (<em>p</em> = 0,045 et <em>p</em> = 0,005), et pronostiquement neutre à l\'état basal (log-rank <em>p</em> = 0,621).',
    fig2_cap: '<strong>Figure 2. Validation Pharmacogénomique <em>In Vitro</em> CCLE / GDSC (Inhibiteurs MEK1/2).</strong> Les lignées épithéliales <code>K8-Hi / HSPB1-Hi</code> présentent une IC50 médiane au trametinib 4 à 5 fois plus faible que les lignées <code>K8-Lo / HSPB1-Lo</code> (pan-épithélial <em>p</em> = 1,7 × 10<sup>−4</sup> ; NSCLC <em>p</em> = 0,034), alors que la protéine HSPB1 totale non modifiée n\'est pas prédictive.',
    pub_kicker: 'Production Scientifique',
    pub_title: 'Publications, Prépublications &amp; Mémoires',
    pub_desc: 'Catalogue complet et interrogeable des articles révisés par les pairs, manuscrits en cours et mémoires d\'InS BioMedicine. Filtrez par catégorie ou copiez directement les citations BibTeX.',
    pub_placeholder: 'Rechercher par titre, auteur, biomarqueur (ex. KRT8, HSPB1, biopsie, CPTAC)...',
    f_all: 'Tous',
    f_art: 'Articles Publiés',
    f_pre: 'Prépublications / En cours',
    f_the: 'Mémoires',
    con_kicker: 'Partenariats &amp; Gouvernance',
    con_title: 'Collaborer avec InS BioMedicine',
    con_desc: 'Nous accueillons les collaborations académiques, cliniques et de biobanques en oncologie translationnelle, spectrométrie de masse ciblée sur FFPE et validation de biomarqueurs.',
    con_c1_title: 'Contact Principal',
    con_c1_p1: '<strong>Christian Ndofusu Mayemba, M.Sc.</strong><br />Fondateur &amp; Chercheur Translationnel, InS BioMedicine<br />Université de Montréal',
    con_email_lbl: 'Courriel :',
    con_gh_lbl: 'Organisation GitHub :',
    con_c2_title: 'Science Ouverte &amp; Accès Biobanques',
    con_c2_p1: 'Nos initiatives rétrospectives respectent une gouvernance transparente des données, des pipelines reproductibles et les procédures éthiques (CER/IRB &amp; MTA) auprès de :',
    foot_org: 'InS BioMedicine · Oncologie Translationnelle, Protéogénomique &amp; Biomarqueurs Post-Traductionnels',
    foot_gh: 'Organisation GitHub',
    pub_showing: (f, t) => `Affichage de ${f} sur ${t} publications`,
    pub_empty: 'Aucune publication ne correspond à votre recherche.',
    pub_copy: 'Copier BibTeX',
    pub_copied: 'Copié !',
    pub_repo: 'Dépôt / Portail',
    type_article: 'Article révisé par les pairs',
    type_preprint: 'Manuscrit / Prépublication',
    type_thesis: 'Mémoire de maîtrise (M.Sc.)'
  }
};

let currentLang = localStorage.getItem('ins_lang') || ((navigator.language || '').toLowerCase().startsWith('fr') ? 'fr' : 'en');
let allPubs = [];
let activeFilter = 'all';

function setLanguage(lang) {
  currentLang = lang === 'fr' ? 'fr' : 'en';
  localStorage.setItem('ins_lang', currentLang);
  document.documentElement.lang = currentLang;

  document.querySelectorAll('.lang-btn').forEach(b => b.classList.toggle('active', b.dataset.lang === currentLang));
  const dict = TRANSLATIONS[currentLang];
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.dataset.i18n;
    if (dict[key]) el.innerHTML = dict[key];
  });
  const searchEl = document.getElementById('pub-search');
  if (searchEl) searchEl.placeholder = dict.pub_placeholder;
  if (allPubs.length) renderPublications();
}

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

navButtons.forEach(btn => btn.addEventListener('click', () => activateTab(btn.dataset.tab)));
document.querySelectorAll('[data-goto]').forEach(el => {
  el.addEventListener('click', (e) => {
    e.preventDefault();
    activateTab(el.dataset.goto);
  });
});
document.querySelectorAll('.lang-btn').forEach(btn => {
  btn.addEventListener('click', () => setLanguage(btn.dataset.lang));
});
window.addEventListener('hashchange', () => activateTab(window.location.hash.replace('#', '') || 'home'));

// Publications loader & interactive filter
async function loadPublications() {
  try {
    const res = await fetch('data/publications.json');
    allPubs = await res.json();
    allPubs.sort((a, b) => b.year - a.year);
    renderPublications();
  } catch (err) {
    document.getElementById('pub-list').innerHTML =
      '<div class="card"><p>Unable to load publications database. Visit <a href="https://github.com/InS-BioMedicine">github.com/InS-BioMedicine</a>.</p></div>';
  }
}

function renderPublications() {
  const dict = TRANSLATIONS[currentLang];
  const query = (document.getElementById('pub-search').value || '').toLowerCase().trim();
  const listEl = document.getElementById('pub-list');
  const countEl = document.getElementById('pub-count');

  const filtered = allPubs.filter(pub => {
    const matchesType = activeFilter === 'all' || pub.type === activeFilter;
    const blob = `${pub.title} ${pub.authors} ${pub.journal} ${pub.year} ${pub.abstract} ${(pub.tags || []).join(' ')}`.toLowerCase();
    return matchesType && (!query || blob.includes(query));
  });

  countEl.textContent = dict.pub_showing(filtered.length, allPubs.length);

  if (!filtered.length) {
    listEl.innerHTML = `<div class="card"><p>${dict.pub_empty}</p></div>`;
    return;
  }

  listEl.innerHTML = filtered.map(pub => {
    const badgeClass = pub.type === 'article' ? 'teal' : (pub.type === 'preprint' ? 'coral' : '');
    const typeText = pub.type === 'article' ? dict.type_article : (pub.type === 'preprint' ? dict.type_preprint : dict.type_thesis);
    const doiLink = pub.doi ? `<a class="small-btn" href="https://doi.org/${pub.doi}" target="_blank" rel="noopener">DOI: ${pub.doi}</a>` : '';
    const pmidLink = pub.pmid ? `<a class="small-btn" href="https://pubmed.ncbi.nlm.nih.gov/${pub.pmid}/" target="_blank" rel="noopener">PubMed: ${pub.pmid}</a>` : '';
    const viewLink = (!pub.pmid && pub.url) ? `<a class="small-btn" href="${pub.url}" target="_blank" rel="noopener">${dict.pub_repo}</a>` : '';
    const tagsHtml = (pub.tags || []).map(t => `<span class="tag">${t}</span>`).join('');

    return `
      <article class="pub-item ${pub.type}">
        <div class="pub-meta">
          <span class="tag ${badgeClass}">${typeText}</span>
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
          <button class="small-btn copy-bib-btn" data-id="${pub.id}">${dict.pub_copy}</button>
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
          btn.textContent = dict.pub_copied;
          setTimeout(() => btn.textContent = dict.pub_copy, 1600);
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
setLanguage(currentLang);
activateTab(window.location.hash.replace('#', '') || 'home');
loadPublications();
