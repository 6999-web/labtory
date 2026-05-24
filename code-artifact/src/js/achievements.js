// ================= TABLE RENDERING =================
function renderAllTables() {
  // Papers
  const papersBody = document.getElementById('papers-table-body');
  if (papersBody) {
    papersBody.innerHTML = papersDatabase.map(p => `
      <tr class="hover:bg-cyan-500/10 transition-all cursor-pointer ${p.id === activePaper.id ? 'bg-cyan-500/15' : ''}" onclick="selectPaper('${p.id}')">
        <td class="py-2 pr-2 font-bold text-slate-200 max-w-[180px] truncate" title="${p.title}">${p.title}</td>
        <td class="py-2 text-cyan-400 font-medium">${p.type}</td>
        <td class="py-2 text-right text-slate-400 font-cyber">${p.date}</td>
      </tr>
    `).join('');
  }

  // IP
  const ipBody = document.getElementById('ip-table-body');
  if (ipBody) {
    ipBody.innerHTML = ipDatabase.map(ip => `
      <tr class="hover:bg-cyan-500/10 transition-all cursor-pointer ${ip.id === activeIP.id ? 'bg-cyan-500/15' : ''}" onclick="selectIP('${ip.id}')">
        <td class="py-2 pr-2 font-bold text-slate-200 max-w-[180px] truncate" title="${ip.name}">${ip.name}</td>
        <td class="py-2 text-cyan-400">${ip.type}</td>
        <td class="py-2 text-right text-slate-400 font-cyber">${ip.date}</td>
      </tr>
    `).join('');
  }

  // Comps
  const compBody = document.getElementById('comp-table-body');
  if (compBody) {
    compBody.innerHTML = compDatabase.map(c => `
      <tr class="hover:bg-cyan-500/10 transition-all cursor-pointer ${c.id === activeComp.id ? 'bg-cyan-500/15' : ''}" onclick="selectCompetition('${c.id}')">
        <td class="py-2 pr-2 font-bold text-slate-200 truncate max-w-[180px]">${c.name}</td>
        <td class="py-2 text-amber-400">${c.prize}</td>
        <td class="py-2 text-right text-slate-400 font-cyber">${c.date}</td>
      </tr>
    `).join('');
  }

  // Projects
  const projectsBody = document.getElementById('projects-table-body');
  if (projectsBody) {
    projectsBody.innerHTML = projectsDatabase.map(p => {
      let statusBadgeColor = 'text-cyan-400 bg-cyan-500/10 border-cyan-500/20';
      if (p.status === '已结题') {
        statusBadgeColor = 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20';
      }
      return `
        <tr class="hover:bg-cyan-500/10 transition-all cursor-pointer ${p.id === activeProject.id ? 'bg-cyan-500/15' : ''}" onclick="selectProject('${p.id}')">
          <td class="py-2 pr-1 font-bold text-slate-200 max-w-[190px] truncate" title="${p.name}">${p.name}</td>
          <td class="py-2 text-slate-400">${p.leader.replace(' 教授','').replace(' 副教授','').replace(' 博士','').replace(' 工程师','')}</td>
          <td class="py-2 text-right">
            <span class="block font-cyber font-semibold text-amber-400 text-[9px]">${p.budget}</span>
            <span class="inline-block px-1 rounded text-[7px] border ${statusBadgeColor}">${p.status}</span>
          </td>
        </tr>
      `;
    }).join('');
  }
}

function filterPapersList() {
  const q = document.getElementById('paper-search-input').value.toLowerCase();
  const body = document.getElementById('papers-table-body');
  body.innerHTML = papersDatabase.filter(p => p.title.toLowerCase().includes(q) || p.author.toLowerCase().includes(q)).map(p => `
    <tr class="hover:bg-cyan-500/10 transition-all cursor-pointer ${p.id === activePaper.id ? 'bg-cyan-500/15' : ''}" onclick="selectPaper('${p.id}')">
      <td class="py-2 pr-2 font-bold text-slate-200 max-w-[180px] truncate">${p.title}</td>
      <td class="py-2 text-cyan-400 font-medium">${p.type}</td>
      <td class="py-2 text-right text-slate-400 font-cyber">${p.date}</td>
    </tr>
  `).join('');
}

function filterIPList() {
  const q = document.getElementById('ip-search-input').value.toLowerCase();
  const body = document.getElementById('ip-table-body');
  body.innerHTML = ipDatabase.filter(ip => ip.name.toLowerCase().includes(q) || ip.code.toLowerCase().includes(q)).map(ip => `
    <tr class="hover:bg-cyan-500/10 transition-all cursor-pointer ${ip.id === activeIP.id ? 'bg-cyan-500/15' : ''}" onclick="selectIP('${ip.id}')">
      <td class="py-2 pr-2 font-bold text-slate-200 max-w-[180px] truncate">${ip.name}</td>
      <td class="py-2 text-cyan-400">${ip.type}</td>
      <td class="py-2 text-right text-slate-400 font-cyber">${ip.date}</td>
    </tr>
  `).join('');
}

function filterCompList() {
  const q = document.getElementById('comp-search-input').value.toLowerCase();
  const body = document.getElementById('comp-table-body');
  body.innerHTML = compDatabase.filter(c => c.name.toLowerCase().includes(q)).map(c => `
    <tr class="hover:bg-cyan-500/10 transition-all cursor-pointer ${c.id === activeComp.id ? 'bg-cyan-500/15' : ''}" onclick="selectCompetition('${c.id}')">
      <td class="py-2 pr-2 font-bold text-slate-200 truncate max-w-[180px]">${c.name}</td>
      <td class="py-2 text-amber-400">${c.prize}</td>
      <td class="py-2 text-right text-slate-400 font-cyber">${c.date}</td>
    </tr>
  `).join('');
}

function filterProjList() {
  const q = document.getElementById('proj-search-input').value.toLowerCase();
  const body = document.getElementById('projects-table-body');
  if (!body) return;
  body.innerHTML = projectsDatabase.filter(p => p.name.toLowerCase().includes(q) || p.leader.toLowerCase().includes(q) || p.tech.join(' ').toLowerCase().includes(q)).map(p => {
    let statusBadgeColor = 'text-cyan-400 bg-cyan-500/10 border-cyan-500/20';
    if (p.status === '已结题') statusBadgeColor = 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20';
    return `
      <tr class="hover:bg-cyan-500/10 transition-all cursor-pointer ${p.id === activeProject.id ? 'bg-cyan-500/15' : ''}" onclick="selectProject('${p.id}')">
        <td class="py-2 pr-1 font-bold text-slate-200 max-w-[190px] truncate" title="${p.name}">${p.name}</td>
        <td class="py-2 text-slate-400">${p.leader.replace(' 教授','').replace(' 副教授','').replace(' 博士','').replace(' 工程师','')}</td>
        <td class="py-2 text-right">
          <span class="block font-cyber font-semibold text-amber-400 text-[9px]">${p.budget}</span>
          <span class="inline-block px-1 rounded text-[7px] border ${statusBadgeColor}">${p.status}</span>
        </td>
      </tr>
    `;
  }).join('');
}

function selectPaper(id) {
  const p = papersDatabase.find(item => item.id === id);
  if (!p) return;
  activePaper = p;
  document.getElementById('active-paper-title').textContent = p.title;
  document.getElementById('active-paper-authors').textContent = p.authors;
  document.getElementById('active-paper-author-detail').textContent = p.author;
  renderAllTables();
}

function selectIP(id) {
  const ip = ipDatabase.find(item => item.id === id);
  if (!ip) return;
  activeIP = ip;
  document.getElementById('active-cert-name').textContent = ip.name;
  document.getElementById('active-cert-number').textContent = ip.code;
  renderAllTables();
}

function selectCompetition(id) {
  const comp = compDatabase.find(item => item.id === id);
  if (!comp) return;
  activeComp = comp;

  // Update badge at the top
  const badge = document.getElementById('comp-showcase-badge');
  if (badge) {
    badge.textContent = comp.level === '国家级' ? 'NATIONAL CHAMPION' : 'PROVINCIAL HONOR';
    badge.className = comp.level === '国家级' 
      ? 'text-[8px] bg-amber-500/10 text-amber-400 px-1.5 rounded font-cyber'
      : 'text-[8px] bg-cyan-500/10 text-cyan-400 px-1.5 rounded font-cyber';
  }

  const hashSeeds = {
    'comp1': '8f4c39fa9e102bc0f0581d7f4b8a2e1d',
    'comp2': '3c1a2e7d4f9b0c8e7f12a34b56c78d9e',
    'comp3': '7d1f9b2c5e1a3b4c5d6e7f8a9b0c1d2e',
    'comp4': 'a8b3c5e1a2f3d4e5b6c7d8e9f0a1b2c3',
    'comp5': 'b6c7d8e9f0a1b2c3d4e5f6a7b8c9d0e1',
    'comp6': 'd4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9'
  };
  const hash = hashSeeds[comp.id] || 'e3b0c44298fc1c149afbf4c8996fb924';

  let strokeColor = 'rgba(255, 215, 0, 0.3)';
  let glowColor = 'rgba(255, 215, 0, 0.15)';
  let borderColor = '#ffd700';
  let gradName = 'medalGold';

  if (comp.level !== '国家级') {
    strokeColor = 'rgba(6, 182, 212, 0.3)';
    glowColor = 'rgba(6, 182, 212, 0.15)';
    borderColor = '#00f0ff';
    gradName = 'medalSilver';
  }

  const showcaseContent = document.getElementById('comp-showcase-content');
  if (showcaseContent) {
    showcaseContent.innerHTML = `
      <div class="p-3 bg-slate-900 border ${comp.level === '国家级' ? 'border-amber-500/30' : 'border-cyan-500/30'} rounded text-center relative flex flex-col justify-between min-h-[120px] transition-all duration-300 shadow-[0_0_15px_rgba(0,0,0,0.5)]">
        <span class="text-[9px] ${comp.level === '国家级' ? 'text-amber-400' : 'text-cyan-400'} font-bold block">${comp.level} // ${comp.prize}</span>
        <p class="text-[10px] my-3 leading-relaxed text-slate-200 font-semibold">${comp.name}</p>
        <span class="text-[8px] text-slate-500">${comp.issuer}</span>
      </div>
      <div class="flex flex-col gap-2">
        <div class="w-full h-28 bg-slate-950 rounded border border-cyan-500/10 flex items-center justify-center relative overflow-hidden group">
          <!-- Laser scanner line -->
          <div class="absolute inset-x-0 h-[1.5px] bg-gradient-to-r from-transparent via-cyan-400 to-transparent top-0 animate-scanline"></div>
          
          <svg class="w-full h-full text-cyan-400/25" viewBox="0 0 200 80">
            <defs>
              <linearGradient id="medalGold" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="#ffb700" stop-opacity="0.85"/>
                <stop offset="50%" stop-color="#ffd700" stop-opacity="1"/>
                <stop offset="100%" stop-color="#b58900" stop-opacity="0.85"/>
              </linearGradient>
              <linearGradient id="medalSilver" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="#e2e8f0" stop-opacity="0.85"/>
                <stop offset="50%" stop-color="#00f0ff" stop-opacity="1"/>
                <stop offset="100%" stop-color="#0891b2" stop-opacity="0.85"/>
              </linearGradient>
            </defs>
            
            <!-- Tech HUD circles -->
            <circle cx="100" cy="38" r="30" fill="${glowColor}" />
            <circle cx="100" cy="38" r="26" fill="none" stroke="${strokeColor}" stroke-width="1.5" stroke-dasharray="4 6" class="animate-spin-slow" />
            <circle cx="100" cy="38" r="21" fill="none" stroke="${strokeColor}" stroke-width="0.75" />
            <circle cx="100" cy="38" r="32" fill="none" stroke="rgba(0, 240, 255, 0.1)" stroke-width="1" />
            
            <!-- Trophy or Medal Path -->
            <g transform="translate(88, 14) scale(0.5)">
              <path d="M 24 2 L 44 14 L 44 38 C 44 48 24 58 24 58 C 24 58 4 48 4 38 L 4 14 Z" fill="url(#${gradName})" stroke="${borderColor}" stroke-width="1.5" />
              <path d="M 24 8 L 38 17 L 38 35 C 38 42 24 50 24 50 C 24 50 10 42 10 35 L 10 17 Z" fill="#020617" opacity="0.8" />
              <polygon points="24,17 27,24 35,24 28,28 31,36 24,31 17,36 20,28 13,24 21,24" fill="${borderColor}" />
            </g>
            
            <!-- HUD brackets -->
            <path d="M 15,12 L 8,12 L 8,19" fill="none" stroke="#00f0ff" stroke-width="1" opacity="0.5"/>
            <path d="M 185,12 L 192,12 L 192,19" fill="none" stroke="#00f0ff" stroke-width="1" opacity="0.5"/>
            <path d="M 15,68 L 8,68 L 8,61" fill="none" stroke="#00f0ff" stroke-width="1" opacity="0.5"/>
            <path d="M 185,68 L 192,68 L 192,61" fill="none" stroke="#00f0ff" stroke-width="1" opacity="0.5"/>
            
            <text x="100" y="73" text-anchor="middle" font-size="6" font-family="monospace" fill="#475569" letter-spacing="1">VERIFIED HASH // ${hash}</text>
          </svg>
        </div>
        <div class="grid grid-cols-2 gap-2 text-[9px] bg-slate-950/40 p-1.5 rounded border border-cyan-950/40">
          <div><span class="text-slate-400">参赛课题：</span><span class="text-slate-200">${comp.project}</span></div>
          <div><span class="text-slate-400">指导教师：</span><span class="text-cyan-400">${comp.leader}</span></div>
        </div>
        <div class="text-[9px] text-slate-400 leading-normal bg-cyan-950/10 p-2 rounded border border-cyan-500/5 mt-0.5">
          ${comp.desc}
        </div>
      </div>
    `;
  }
  renderAllTables();
}

// Select Active Project
function selectProject(id) {
  const p = projectsDatabase.find(item => item.id === id);
  if (!p) return;
  activeProject = p;

  document.getElementById('active-proj-name').textContent = p.name;
  document.getElementById('active-proj-leader').textContent = p.leader;
  document.getElementById('active-proj-type').textContent = p.type;
  document.getElementById('active-proj-budget').textContent = p.budget;
  document.getElementById('active-proj-date').textContent = p.date;
  document.getElementById('active-proj-abstract').textContent = p.abstract;
  
  // Update technology tags
  const techBox = document.getElementById('active-proj-tech');
  if (techBox) {
    techBox.innerHTML = p.tech.map(t => `
      <span class="px-2 py-0.5 rounded text-[8px] font-cyber font-bold bg-cyan-500/10 border border-cyan-400/25 text-cyan-300">${t}</span>
    `).join('');
  }

  // Update progress bar
  document.getElementById('active-proj-progress-text').textContent = `${p.progress}%`;
  document.getElementById('active-proj-progress-bar').style.width = `${p.progress}%`;

  // Update milestone highlights
  updateMilestones(p.progress);

  renderAllTables();
}

function updateMilestones(progress) {
  const steps = [
    { id: 'mile-step-1', threshold: 25 },
    { id: 'mile-step-2', threshold: 50 },
    { id: 'mile-step-3', threshold: 75 },
    { id: 'mile-step-4', threshold: 100 }
  ];

  steps.forEach(step => {
    const el = document.getElementById(step.id);
    if (!el) return;
    const iconCircle = el.querySelector('div');
    if (progress >= step.threshold) {
      el.classList.remove('opacity-40');
      el.classList.add('opacity-100');
      if (iconCircle) {
        iconCircle.className = "w-5 h-5 rounded-full flex items-center justify-center bg-cyan-500 border border-cyan-400 text-[8px] text-slate-950 mb-1 font-bold shadow-[0_0_8px_#00f0ff]";
      }
    } else {
      el.classList.add('opacity-40');
      el.classList.remove('opacity-100');
      if (iconCircle) {
        iconCircle.className = "w-5 h-5 rounded-full flex items-center justify-center bg-slate-900 border border-slate-700 text-[8px] text-slate-400 mb-1 font-bold";
      }
    }
  });
}

function selectCertificate(typeId) {
  const seedMap = { '310-printer': 0, '310-robot': 1 };
  const idx = seedMap[typeId] !== undefined ? seedMap[typeId] : 0;
  selectIP(ipDatabase[idx].id);
}
