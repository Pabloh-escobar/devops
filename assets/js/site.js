(function () {
  'use strict';
  const D = window.COURSE_DATA;
  if (!D) return;
  const $ = (selector, scope = document) => scope.querySelector(selector);
  const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];
  const esc = (value = '') => String(value).replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
  const link = (url, label, cls = '') => `<a class="${cls}" href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(label)} ↗</a>`;

  function header() {
    const current = document.body.dataset.page || 'home';
    const nav = [
      ['home', 'index.html', 'Overview'],
      ['roadmap', 'roadmap.html', 'The Study'],
      ['projects', 'projects.html', 'The Projects'],
      ['security', 'security.html', 'DevSecOps'],
      ['resources', 'resources.html', 'Learning Library']
    ];
    $('#site-header').innerHTML = `
      <header class="site-header" id="top">
        <div class="nav-inner">
          <a class="brand" href="index.html" aria-label="DevOps Fieldnotes home"><span class="brand-mark" aria-hidden="true"></span><span class="brand-name">DEVOPS FIELDNOTES<small>LEARN · BUILD · OPERATE</small></span></a>
          <nav class="nav-links" id="primary-navigation" aria-label="Main navigation">
            ${nav.map(([id, href, title]) => `<a href="${href}" class="${current === id ? 'active' : ''}" ${current === id ? 'aria-current="page"' : ''}>${title}</a>`).join('')}
          </nav>
          <a class="nav-cta" href="roadmap.html">START WEEK 01 ↗</a>
          <button class="menu-toggle" id="menu-toggle" aria-label="Open navigation" aria-controls="primary-navigation" aria-expanded="false"><span></span><span></span></button>
        </div>
      </header>`;
    const button = $('#menu-toggle');
    const menu = $('#primary-navigation');
    button?.addEventListener('click', () => {
      const isOpen = button.getAttribute('aria-expanded') === 'true';
      button.setAttribute('aria-expanded', String(!isOpen));
      button.setAttribute('aria-label', isOpen ? 'Open navigation' : 'Close navigation');
      menu.classList.toggle('open', !isOpen);
      document.body.classList.toggle('menu-open', !isOpen);
    });
    $$('.nav-links a').forEach(a => a.addEventListener('click', () => {
      menu.classList.remove('open');
      button?.setAttribute('aria-expanded', 'false');
      document.body.classList.remove('menu-open');
    }));
    window.addEventListener('scroll', () => $('#site-header .site-header')?.classList.toggle('scrolled', window.scrollY > 20), { passive: true });
  }

  function footer() {
    $('#site-footer').innerHTML = `
      <footer class="site-footer">
        <div class="footer-top">
          <div class="footer-brand">
            <a class="brand" href="index.html"><span class="brand-mark" aria-hidden="true"></span><span class="brand-name">DEVOPS FIELDNOTES<small>LEARN · BUILD · OPERATE</small></span></a>
            <p class="footer-note">A personal learning companion for the 24-session DevOps & Cloud Engineering roadmap, expanded into a six-day weekly practice.</p>
          </div>
          <nav class="footer-links" aria-label="Footer navigation">
            <a href="index.html">Overview</a><a href="roadmap.html">72-day plan</a><a href="projects.html">Projects</a><a href="security.html">DevSecOps</a><a href="resources.html">Learning library</a>
          </nav>
        </div>
        <div class="footer-bottom"><span>© ${new Date().getFullYear()} DEVOPS FIELDNOTES · PERSONAL STUDY RESOURCE</span><span>BUILT AROUND PRACTICE, EVIDENCE & RESPONSIBLE OPERATIONS</span></div>
      </footer>`;
  }

  function diagramFor(project) {
    const labels = {
      monitor: ['CPU', 'MEMORY', 'DISK', 'ALERT'], cli: ['LOGS', 'CLI', 'REPORT'], cloud: ['VPC', 'IAM', 'EC2'],
      container: ['API', 'IMAGE', 'RUNTIME'], pipeline: ['COMMIT', 'TEST', 'BUILD', 'SHIP'], kubernetes: ['PODS', 'SERVICE', 'HPA'],
      secureedge: ['CLIENT', 'INGRESS', 'TLS', 'APP'], ansible: ['INVENTORY', 'PLAYBOOK', 'NODES'], observability: ['METRICS', 'PROM', 'GRAFANA'],
      gitops: ['GIT', 'ARGO CD', 'CLUSTER', 'SYNC'], vault: ['IDENTITY', 'SECRET', 'ROTATE'], threat: ['AUDIT', 'DETECT', 'ALERT', 'RESPOND'],
      resilience: ['BACKUP', 'RESTORE', 'VERIFY'], finops: ['TAGS', 'BUDGET', 'REPORT'], capstone: ['TERRAFORM', 'PIPELINE', 'GITOPS', 'OBSERVE']
    }[project.visual] || ['INPUT', 'PROCESS', 'OUTPUT'];
    const w = 360, h = 145, count = labels.length, boxW = count === 4 ? 68 : 82, boxH = 40, gap = (w - count * boxW) / (count + 1);
    let nodes = '';
    labels.forEach((label, i) => {
      const x = gap + i * (boxW + gap);
      const y = i % 2 === 0 ? 48 : 60;
      if (i < count - 1) {
        const nextX = gap + (i + 1) * (boxW + gap);
        nodes += `<path class="line" d="M ${x + boxW} ${y + 20} L ${nextX} ${i % 2 === 0 ? 80 : 68}"/><path class="line" d="M ${nextX - 5} ${i % 2 === 0 ? 75 : 63} l 5 5 -5 5"/>`;
      }
      nodes += `<rect class="node" x="${x}" y="${y}" width="${boxW}" height="${boxH}" rx="1"/><text x="${x + boxW / 2}" y="${y + 24}" text-anchor="middle">${esc(label)}</text>`;
    });
    return `<svg class="diagram-svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(project.name)} system flow diagram" xmlns="http://www.w3.org/2000/svg"><path d="M20 22 H340" stroke="#c6d1c3" stroke-width="1"/><circle cx="20" cy="22" r="3" fill="#526d58"/><circle cx="340" cy="22" r="3" fill="#526d58"/><text x="20" y="14">${esc(project.name.toUpperCase())}</text><text x="340" y="14" text-anchor="end">ENGINEERING FLOW</text>${nodes}<path d="M20 122 H340" stroke="#c6d1c3" stroke-width="1"/><text x="20" y="137">INPUT</text><text x="340" y="137" text-anchor="end">EVIDENCE / OUTPUT</text></svg>`;
  }

  function sessionDiagram(session) {
    const labels = session.concepts.slice(0, 4).map(x => {
      const cleaned = x.replace(/[^A-Za-z0-9 /-]/g, '').trim();
      return cleaned.length > 17 ? cleaned.slice(0, 16) + '…' : cleaned;
    });
    const count = labels.length || 3;
    const w = 360, boxW = count === 4 ? 76 : 88, gap = (w - count * boxW) / (count + 1);
    let nodes = '';
    labels.forEach((label, i) => {
      const x = gap + i * (boxW + gap);
      if (i < count - 1) nodes += `<path class="line" d="M ${x + boxW} 47 H ${gap + (i + 1) * (boxW + gap) - 6}"/><path class="line" d="M ${gap + (i + 1) * (boxW + gap) - 11} 42 l 5 5 -5 5"/>`;
      nodes += `<rect class="node" x="${x}" y="27" width="${boxW}" height="40" rx="1"/><text x="${x + boxW / 2}" y="51" text-anchor="middle">${esc(label.toUpperCase())}</text>`;
    });
    return `<div class="session-concept-visual"><svg class="diagram-svg" viewBox="0 0 ${w} 88" role="img" aria-label="Concept map for ${esc(session.title)}" xmlns="http://www.w3.org/2000/svg"><text x="10" y="12">SESSION ${String(session.no).padStart(2, '0')} / CONCEPT MAP</text>${nodes}<text x="350" y="83" text-anchor="end">UNDERSTAND THE RELATIONSHIPS</text></svg></div>`;
  }

  function renderWeeks() {
    const host = $('#home-week-grid');
    if (!host) return;
    host.innerHTML = D.weeks.map(w => {
      const s = w.sessions.map(n => D.sessions.find(x => x.no === n)).filter(Boolean);
      return `<a class="week-card" href="roadmap.html#week-${w.no}"><div class="week-kicker"><span>WEEK ${String(w.no).padStart(2, '0')}</span><span>${w.phase}</span></div><h3>${esc(w.theme)}</h3><p>${esc(s.map(x => x.title).join(' / '))}</p><p>${esc(w.outcome)}</p><span class="week-tools">${s.map(x => x.no.toString().padStart(2, '0')).join(' + ')} · VIEW DAYS ↗</span></a>`;
    }).join('');
  }

  function renderHomePhases() {
    const host = $('#home-phases');
    if (!host) return;
    host.innerHTML = D.phases.map(p => `<article class="phase-map-item"><span class="phase-chip">PHASE ${String(p.id).padStart(2, '0')} · ${esc(p.sessions)} SESSIONS</span><h3>${esc(p.name)}</h3><p>${esc(p.tools)}</p><small>${esc(p.weeks)}</small></article>`).join('');
  }

  function renderHomeProjects() {
    const host = $('#home-projects');
    if (!host) return;
    const chosen = [D.projects[0], D.projects[2], D.projects[4], D.projects[9], D.projects[11], D.projects[14]];
    host.innerHTML = chosen.map(p => `<a class="project-highlight" href="projects.html#project-${p.id}"><div class="project-highlight-visual">${diagramFor(p)}</div><div class="project-highlight-meta"><span>${p.group === 'Original course project' ? 'ORIGINAL PROJECT' : p.group === 'Final 12-week capstone' ? 'FINAL CAPSTONE' : 'ADDED EXTENSION'}</span><span>${esc(p.session)}</span></div><h3>${esc(p.name)}</h3><p>${esc(p.purpose)}</p></a>`).join('');
  }

  const completionKey = 'devops-fieldnotes-complete-v1';
  function loadCompleted() {
    try { return new Set(JSON.parse(localStorage.getItem(completionKey) || '[]')); } catch (_) { return new Set(); }
  }
  function saveCompleted(set) {
    try { localStorage.setItem(completionKey, JSON.stringify([...set])); } catch (_) { /* storage may be unavailable */ }
  }
  let completedDays = loadCompleted();
  function updateProgress() {
    const count = $('#progress-count');
    const fill = $('#progress-fill');
    const value = Math.min(72, completedDays.size);
    if (count) count.textContent = `${value} / 72 DAYS COMPLETE`;
    if (fill) fill.style.width = `${(value / 72) * 100}%`;
  }

  function renderDayCard(week, session, stage, dayNo, globalDay) {
    const stageData = {
      0: { label: 'UNDERSTAND', title: `Understand · ${session.title}`, description: `Map the system, vocabulary and mental model behind ${session.title.toLowerCase()}.`, activity: `Read the core concepts and then explain them in your own words. Start with the “why” before memorising commands. Draw a small system map: show the components, what each one does, what talks to what, and where a failure or security boundary could appear.`, output: 'A one-page concept note, glossary and diagram that you can explain without copying the documentation.', test: 'Explain the difference between the key components and why this topic matters to a DevOps engineer.' },
      1: { label: 'PRACTISE', title: `Guided lab · ${session.title}`, description: `Work hands-on with the tools and concepts from Session ${String(session.no).padStart(2, '0')}.`, activity: session.lab, output: 'A repeatable lab log with commands/configuration, expected output, one failure case and notes about how you diagnosed it.', test: 'Repeat the lab from a clean starting point. Change one input or condition and describe the effect.' },
      2: { label: 'BUILD', title: `Build & prove · ${session.title}`, description: 'Turn the session into a small artefact that can be reviewed and reproduced.', activity: session.build, output: session.deliverable, test: session.check }
    }[stage];
    const isDone = completedDays.has(String(globalDay));
    const conceptList = stage === 0 ? `<p class="session-focus">${esc(session.focus)}</p>${sessionDiagram(session)}<h4>Concepts to understand</h4><ul>${session.concepts.map(x => `<li>${esc(x)}</li>`).join('')}</ul><h4>Why this matters</h4><p>${esc(session.why)}</p>` : '';
    const mistakes = stage === 1 || stage === 2 ? `<h4>Common mistakes to avoid</h4><p>${esc(session.mistakes)}</p>` : '';
    const security = `<h4>Security lens</h4><p>${esc(session.security)}</p>`;
    const done = `<div class="done-note"><strong>Definition of done:</strong> ${esc(stageData.output)}<br><br><strong>Self-check:</strong> ${esc(stageData.test)}</div>`;
    const resources = session.resource.map(id => D.resources.find(r => r.id === id)).filter(Boolean).map(r => link(r.url, r.name)).join(' · ');
    return `<article class="day-card" data-search="${esc([session.title, session.focus, stageData.title, stageData.activity, session.concepts.join(' '), session.security].join(' ').toLowerCase())}">
      <details>
        <summary><div class="day-meta"><span>DAY ${String(globalDay).padStart(2, '0')}</span><span class="day-type">${stageData.label}</span><span>SESSION ${String(session.no).padStart(2, '0')}</span></div><h3>${esc(stageData.title)}</h3><p>${esc(stageData.description)}</p></summary>
        <div class="day-detail"><p>${esc(stageData.activity)}</p>${conceptList}${security}${mistakes}<h4>Your evidence</h4>${done}<h4>Study material</h4><p class="day-resource-links">${resources || 'Use the linked learning library for this topic.'}</p>
          <label class="complete-toggle"><input type="checkbox" data-complete-day="${globalDay}" ${isDone ? 'checked' : ''}><span>Mark Day ${globalDay} complete</span></label>
        </div>
      </details>
    </article>`;
  }

  function renderRoadmap() {
    const host = $('#daily-schedule');
    if (!host) return;
    const filter = $('#week-filter');
    const search = $('#day-search');
    if (filter) filter.innerHTML = '<option value="all">All 12 weeks</option>' + D.weeks.map(w => `<option value="${w.no}">Week ${String(w.no).padStart(2, '0')} · ${esc(w.theme)}</option>`).join('');
    host.insertAdjacentHTML('beforebegin', `<div class="shell progress-wrap"><div class="progress-meta"><span>YOUR LOCAL STUDY PROGRESS</span><strong id="progress-count">0 / 72 DAYS COMPLETE</strong></div><div class="progress-track"><span id="progress-fill"></span></div></div>`);

    function paint() {
      const selected = filter?.value || 'all';
      const term = (search?.value || '').trim().toLowerCase();
      let globalDay = 0;
      let output = '';
      let visibleCount = 0;
      D.weeks.forEach(week => {
        const first = D.sessions.find(s => s.no === week.sessions[0]);
        const second = D.sessions.find(s => s.no === week.sessions[1]);
        const cards = [];
        for (let i = 0; i < 6; i++) {
          globalDay++;
          const session = i < 3 ? first : second;
          const stage = i % 3;
          const card = renderDayCard(week, session, stage, i + 1, globalDay);
          if (!term || week.extension.toLowerCase().includes(term) || card.toLowerCase().includes(term)) cards.push(card);
        }
        if ((selected === 'all' || Number(selected) === week.no) && cards.length) {
          visibleCount += cards.length;
          const sessionLabels = `${String(first.no).padStart(2, '0')} ${esc(first.title)} &nbsp; / &nbsp; ${String(second.no).padStart(2, '0')} ${esc(second.title)}`;
          output += `<section class="week-block" id="week-${week.no}"><div class="week-block-head"><div class="week-stamp">${String(week.no).padStart(2, '0')}</div><div><p class="week-kicker">${esc(week.phase)} · WEEK ${String(week.no).padStart(2, '0')}</p><h2>${esc(week.theme)}</h2><p>${sessionLabels}</p></div><div class="week-outcome"><span>WEEKLY OUTCOME</span><p>${esc(week.outcome)}</p></div></div><div class="day-grid">${cards.join('')}</div><div class="week-extension"><span>EXTENSION PROJECTS</span><p>${esc(week.extension)}</p></div></section>`;
        }
      });
      host.innerHTML = output || `<div class="empty-state"><strong>No matching days.</strong><p>Try another keyword or select a different week.</p></div>`;
      updateProgress();
      $$('[data-complete-day]', host).forEach(input => input.addEventListener('change', () => {
        const key = input.dataset.completeDay;
        if (input.checked) completedDays.add(key); else completedDays.delete(key);
        saveCompleted(completedDays);
        updateProgress();
      }));
    }
    filter?.addEventListener('change', paint);
    search?.addEventListener('input', paint);
    paint();
    if (location.hash.startsWith('#week-')) setTimeout(() => $(location.hash)?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 180);
  }

  function renderProjects() {
    const host = $('#projects-list');
    if (!host) return;
    const groups = [
      ['Original course projects', 'Original course project'],
      ['Five added extension projects', 'Added extension project'],
      ['Final integrated capstone', 'Final 12-week capstone']
    ];
    function card(p) {
      const num = p.id === 15 ? 'CAPSTONE' : `PROJECT ${String(p.id).padStart(2, '0')}`;
      return `<article class="project-card" id="project-${p.id}" data-project-group="${esc(p.group)}"><details><summary><div class="project-card-top"><div class="project-visual">${diagramFor(p)}</div><div class="project-info"><span class="project-number">${num} · ${esc(p.session)}</span><h3>${esc(p.name)}</h3><p class="project-type">${esc(p.type)}</p><span class="project-tag">${esc(p.status)}</span></div></div></summary><div class="project-detail"><p>${esc(p.purpose)}</p><h4>What to build</h4><p>${esc(p.build)}</p><h4>Suggested stack</h4><div class="stack-list">${p.stack.map(s => `<span>${esc(s)}</span>`).join('')}</div><h4>Deliverables to publish</h4><ul>${p.outputs.map(x => `<li>${esc(x)}</li>`).join('')}</ul><div class="success-note"><strong>Success looks like:</strong> ${esc(p.success)}</div></div></details></article>`;
    }
    host.innerHTML = groups.map(([title, group]) => {
      const projects = D.projects.filter(p => p.group === group);
      return `<section class="project-group"><div class="project-group-label"><span>${title}</span><span>${String(projects.length).padStart(2, '0')} BUILDS</span></div><div class="project-grid">${projects.map(card).join('')}</div></section>`;
    }).join('');
    $$('#project-filters .filter-pill').forEach(btn => btn.addEventListener('click', () => {
      $$('#project-filters .filter-pill').forEach(b => b.classList.toggle('active', b === btn));
      const value = btn.dataset.filter;
      $$('.project-card').forEach(el => el.hidden = value !== 'all' && el.dataset.projectGroup !== value);
      $$('.project-group').forEach(section => {
        const visible = $$('.project-card:not([hidden])', section).length;
        section.hidden = visible === 0;
      });
    }));
    if (location.hash.startsWith('#project-')) {
      const target = $(location.hash);
      if (target) setTimeout(() => { target.scrollIntoView({ behavior: 'smooth', block: 'center' }); $('details', target)?.setAttribute('open', ''); }, 150);
    }
  }

  function renderSecurity() {
    const host = $('#security-module-list');
    if (!host) return;
    host.innerHTML = D.securityModules.map(m => {
      const resource = D.resources.find(r => r.id === m.link);
      return `<article class="security-module"><div class="security-module-number">${m.no}</div><div><h3>${esc(m.name)}</h3><span class="when">${esc(m.when)}</span></div><div class="security-module-copy"><p>${esc(m.why)}</p><h4>Topics to cover</h4><ul>${m.topics.map(x => `<li>${esc(x)}</li>`).join('')}</ul><h4>Hands-on lab</h4><p>${esc(m.lab)}</p><p class="module-evidence"><strong>Portfolio evidence:</strong> ${esc(m.evidence)}</p>${resource ? link(resource.url, `Open ${resource.name}`) : ''}</div></article>`;
    }).join('');
  }

  function renderResources() {
    const host = $('#resource-list');
    if (!host) return;
    const search = $('#resource-search');
    const select = $('#resource-category');
    const categories = [...new Set(D.resources.map(r => r.category))].sort();
    select.innerHTML = '<option value="all">All categories</option>' + categories.map(c => `<option value="${esc(c)}">${esc(c)}</option>`).join('');
    function paint() {
      const term = (search.value || '').toLowerCase().trim();
      const category = select.value;
      const filtered = D.resources.filter(r => (category === 'all' || r.category === category) && (!term || `${r.name} ${r.category} ${r.desc} ${r.kind}`.toLowerCase().includes(term)));
      const byCategory = categories.map(c => [c, filtered.filter(r => r.category === c)]).filter(([, items]) => items.length);
      host.innerHTML = byCategory.length ? byCategory.map(([cat, items]) => `<section class="resource-group"><div><h2>${esc(cat)}</h2><span class="resource-count">${items.length} REFERENCE${items.length === 1 ? '' : 'S'}</span></div><div class="resource-entries">${items.map(r => `<article class="resource-entry"><div><h3>${esc(r.name)}</h3><p>${esc(r.desc)}</p></div><span class="resource-kind">${esc(r.kind)}</span><a href="${esc(r.url)}" target="_blank" rel="noopener noreferrer">Open ↗</a></article>`).join('')}</div></section>`).join('') : `<div class="empty-state"><strong>No resources found.</strong><p>Try another search term or category.</p></div>`;
    }
    search.addEventListener('input', paint);
    select.addEventListener('change', paint);
    paint();
  }

  function setupReveal() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;
    const targets = $$('.week-card, .project-highlight, .principle-grid article, .resource-group');
    targets.forEach(el => { el.style.opacity = '0'; el.style.transform = 'translateY(12px)'; el.style.transition = 'opacity .55s ease, transform .55s ease'; });
    const io = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.style.opacity = '1'; entry.target.style.transform = 'translateY(0)'; io.unobserve(entry.target); }
    }), { threshold: .12 });
    targets.forEach(el => io.observe(el));
  }

  function init() {
    header(); footer();
    renderWeeks(); renderHomePhases(); renderHomeProjects(); renderRoadmap(); renderProjects(); renderSecurity(); renderResources();
    setupReveal();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
