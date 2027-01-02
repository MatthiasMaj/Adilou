window.Adilou = window.Adilou || {};

window.Adilou.College = {
  LEVELS: ['6e', '5e', '4e', '3e'],
  SUBJECT_ORDER: ['maths', 'francais', 'pc', 'svt', 'hg', 'anglais', 'techno'],
  XP_PER_LEVEL: 250,

  state: {
    level: '6e',
    subjectId: 'maths',
    chapterId: null,
    tab: 'sheet', // 'sheet' | 'train' | 'eval'
    quiz: null    // { mode, qIndex, score, answered, lastCorrect, userValue, finished, xpGained }
  },

  getProfile() {
    const p = window.Adilou.Storage.getActiveProfile();
    if (!p) return null;
    if (!p.college || typeof p.college !== 'object') {
      p.college = { level: '6e', subjectId: 'maths', xp: 0, chapters: {}, seen: {}, wrong: [] };
    }
    if (!this.LEVELS.includes(p.college.level)) p.college.level = '6e';
    if (!this.SUBJECT_ORDER.includes(p.college.subjectId)) p.college.subjectId = 'maths';
    if (typeof p.college.xp !== 'number' || p.college.xp < 0) p.college.xp = 0;
    if (!p.college.chapters || typeof p.college.chapters !== 'object') p.college.chapters = {};
    if (!p.college.seen || typeof p.college.seen !== 'object') p.college.seen = {};
    if (!Array.isArray(p.college.wrong)) p.college.wrong = [];
    return p;
  },

  getStandaloneData() {
    // Fallback storage if user enters Collège directly from the profile screen without picking a profile yet
    try {
      const raw = localStorage.getItem('adilou_college_guest_v1');
      if (raw) {
        const d = JSON.parse(raw);
        if (d && typeof d === 'object') {
          if (!this.LEVELS.includes(d.level)) d.level = '6e';
          if (!this.SUBJECT_ORDER.includes(d.subjectId)) d.subjectId = 'maths';
          if (typeof d.xp !== 'number') d.xp = 0;
          if (!d.chapters || typeof d.chapters !== 'object') d.chapters = {};
          return d;
        }
      }
    } catch (_) {}
    return { level: '6e', subjectId: 'maths', xp: 0, chapters: {} };
  },

  getData() {
    const p = this.getProfile();
    return p ? p.college : this.getStandaloneData();
  },

  saveData(d) {
    const p = this.getProfile();
    if (p) {
      p.college = d;
      window.Adilou.Storage.save();
    } else {
      try {
        localStorage.setItem('adilou_college_guest_v1', JSON.stringify(d));
      } catch (_) {}
    }
  },

  getSubject(id) {
    const all = window.Adilou.CollegeContent || {};
    return all[id] || all.maths;
  },

  getChapters(subjectId, level) {
    const s = this.getSubject(subjectId);
    return (s && s.levels && s.levels[level]) ? s.levels[level] : [];
  },

  getChapter(subjectId, level, chapterId) {
    return this.getChapters(subjectId, level).find(c => c.id === chapterId) || null;
  },

  getChapterMastery(chId, data) {
    const rec = (data || this.getData()).chapters[chId];
    return rec && typeof rec.mastery === 'number' ? Math.max(0, Math.min(100, Math.round(rec.mastery))) : 0;
  },

  getSubjectMastery(subjectId, level, data) {
    const chs = this.getChapters(subjectId, level);
    if (chs.length === 0) return 0;
    const sum = chs.reduce((acc, ch) => acc + this.getChapterMastery(ch.id, data), 0);
    return Math.round(sum / chs.length);
  },

  getXpInfo(xp) {
    const total = Math.max(0, Math.floor(xp || 0));
    const level = Math.floor(total / this.XP_PER_LEVEL) + 1;
    const inLevel = total % this.XP_PER_LEVEL;
    const pct = Math.min(100, Math.round((inLevel / this.XP_PER_LEVEL) * 100));
    return { total, level, inLevel, next: this.XP_PER_LEVEL, pct };
  },

  addXp(amount) {
    const d = this.getData();
    d.xp = (d.xp || 0) + Math.max(0, Math.round(amount));
    this.saveData(d);
    return d.xp;
  },

  normalizeAnswer(str) {
    return String(str || '')
      .trim()
      .toLowerCase()
      .replace(/,/g, '.')
      .replace(/\s+/g, '')
      .replace(/€/g, '')
      .replace(/cm²|m²|km\/h|wh|kwh|cm|m|°|v|a|w|n|%/gi, '');
  },

  open(level = null, subjectId = null) {
    const d = this.getData();
    if (level && this.LEVELS.includes(level)) {
      d.level = level;
    }
    if (subjectId && this.SUBJECT_ORDER.includes(subjectId)) {
      d.subjectId = subjectId;
    }
    this.state.level = d.level;
    this.state.subjectId = d.subjectId;
    this.state.chapterId = null;
    this.state.tab = 'sheet';
    this.state.quiz = null;
    this.saveData(d);

    if (window.Adilou.Lab) {
      window.Adilou.Lab.fromCollege = false;
      window.Adilou.Lab.tierOverride = null;
    }
    document.body.classList.remove('college-lab-active');
    document.body.classList.add('college-mode');
    window.Adilou.App.showScreen('college');
    this.render();
  },

  exitToPrimaire() {
    if (window.Adilou.Lab) {
      window.Adilou.Lab.fromCollege = false;
      window.Adilou.Lab.tierOverride = null;
    }
    document.body.classList.remove('college-mode', 'college-lab-active');
    const p = window.Adilou.Storage.getActiveProfile();
    if (p) {
      window.Adilou.Village.open();
    } else {
      window.Adilou.App.showScreen('profiles');
      window.Adilou.App.renderProfiles();
    }
  },

  openLabStation(stationId) {
    const d = this.getData();
    const tier = (this.state.level === '6e' || this.state.level === '5e') ? '6e_5e' : '4e_3e';
    const p = window.Adilou.Storage.getActiveProfile();
    if (p) {
      p.lab = p.lab || { completed: [], tier: null };
      p.lab.tier = tier;
      window.Adilou.Storage.save();
    }
    if (!window.Adilou.Lab) return;
    window.Adilou.Lab.fromCollege = true;
    window.Adilou.Lab.tierOverride = tier;
    document.body.classList.add('college-mode', 'college-lab-active');
    window.Adilou.Lab.open(stationId || null);
    this.saveData(d);
  },

  escapeHtml(s) {
    return String(s || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  },

  renderTopbar(xpInfo) {
    const p = window.Adilou.Storage.getActiveProfile();
    const avatar = p ? window.Adilou.Config.getAvatar(p.avatar) : null;
    const voiceEnabled = window.Adilou.Audio ? window.Adilou.Audio.voiceEnabled : true;
    return `
      <header class="col-topbar">
        <div class="col-brand-row">
          <div class="col-brand">Adilou <span>Collège</span></div>
          <button type="button" class="col-back-primaire" id="col-exit-btn">← Primaire</button>
          ${p ? `
            <button type="button" class="col-profile-pill" id="col-profile-pill" title="Options du compte (parcours Primaire / Collège, classe)">
              <span>${avatar ? avatar.emoji : '🎓'}</span>
              <span>${this.escapeHtml(p.name)}</span>
              <span style="opacity:0.7;">⚙️</span>
            </button>
          ` : ''}
        </div>
        <div class="col-controls-row">
          <div class="col-level-tabs" role="group" aria-label="Classe">
            ${this.LEVELS.map(lv => `
              <button type="button" class="col-level-btn ${this.state.level === lv ? 'active' : ''}" data-col-lv="${lv}">${lv}</button>
            `).join('')}
          </div>
          <div class="col-xp-pill" title="Expérience totale en mode Collège">
            ${xpInfo.total.toLocaleString('fr-FR')} XP · Nv. ${xpInfo.level}
          </div>
          <button type="button" class="col-btn col-btn-primary" id="col-sky-btn" title="Ciel d'Adilou : vol multijoueur en temps réel !">✈️ Ciel d’Adilou</button>
          <button type="button" class="col-btn col-btn-primary" id="col-coretd-btn" title="Adilou Core : jeu d'usine et Tower Defense !">🏭 Adilou Core</button>
          <div class="col-utility-btns">
            <button type="button" class="col-icon-btn ${voiceEnabled ? '' : 'muted'}" id="col-voice-btn" title="Activer / couper la voix d’Adilou" aria-label="Voix">🗣️</button>
            <button type="button" class="col-icon-btn" id="col-fs-btn" title="Plein écran" aria-label="Plein écran">⛶</button>
            <button type="button" class="col-icon-btn" id="col-switch-btn" title="Changer de profil" aria-label="Changer de profil">👥</button>
          </div>
        </div>
      </header>
    `;
  },

  renderSidebar(data, xpInfo) {
    return `
      <aside class="col-sidebar" aria-label="Matières">
        <div class="col-side-label">Matières · ${this.state.level}</div>
        ${this.SUBJECT_ORDER.map(id => {
          const s = this.getSubject(id);
          if (!s) return '';
          const pct = this.getSubjectMastery(id, this.state.level, data);
          const active = this.state.subjectId === id;
          return `
            <button type="button" class="col-subj-btn ${active ? 'active' : ''}" data-col-subj="${id}">
              <span class="col-subj-left">
                <span class="col-subj-icon" style="color:${s.color};">${s.icon}</span>
                <span class="col-subj-name">${this.escapeHtml(s.name)}</span>
              </span>
              <span class="col-subj-pct">${pct}%</span>
            </button>
          `;
        }).join('')}
        <div class="col-side-footer">
          <div class="col-side-xp-meta">
            <span>Niveau ${xpInfo.level}</span>
            <span>${xpInfo.inLevel} / ${xpInfo.next} XP</span>
          </div>
          <div class="col-side-xp-bar">
            <div class="col-side-xp-fill" style="width:${xpInfo.pct}%;"></div>
          </div>
        </div>
      </aside>
    `;
  },

  renderLabGridInTechno() {
    const lab = window.Adilou.Lab;
    if (!lab || !Array.isArray(lab.STATIONS)) return '';
    const tier = (this.state.level === '6e' || this.state.level === '5e') ? '6e_5e' : '4e_3e';
    const tierLabel = tier === '6e_5e' ? '6e / 5e' : '4e / 3e';
    return `
      <section class="col-lab-section">
        <div class="col-lab-section-head">
          <div>
            <h3>Ateliers interactifs — Le Labo des Inventeurs</h3>
            <p>Ouvre n’importe quel atelier en palier <strong>${tierLabel}</strong> dans l’interface Collège.</p>
          </div>
          <button type="button" class="col-btn col-btn-teal" data-col-open-lab="">Tous les ateliers →</button>
        </div>
        <div class="col-lab-cards">
          ${lab.STATIONS.map(st => {
            const done = lab.countDoneInTier ? lab.countDoneInTier(st.prefixes, tier) : 0;
            return `
              <button type="button" class="col-lab-card" data-col-open-lab="${st.id}">
                <div class="col-lab-card-top">
                  <span class="col-lab-card-icon" style="background:${st.bg};color:${st.color};">${st.icon}</span>
                  <span class="col-lab-card-count">${done}/${st.total}</span>
                </div>
                <div class="col-lab-card-title">${this.escapeHtml(st.title)}</div>
                <div class="col-lab-card-tag" style="color:${st.color};">${this.escapeHtml(st.tag)}</div>
                <div class="col-lab-card-desc">${this.escapeHtml(st.desc)}</div>
                <div class="col-lab-card-cta">Lancer l’atelier →</div>
              </button>
            `;
          }).join('')}
        </div>
      </section>
    `;
  },

  renderSubjectOverview(subject, data) {
    const chs = this.getChapters(subject.id, this.state.level);
    const subjPct = this.getSubjectMastery(subject.id, this.state.level, data);

    return `
      <div class="col-subj-header">
        <div>
          <span class="col-subj-badge" style="background:${subject.lightBg};color:${subject.color};">Programme ${this.state.level}</span>
          <h1 class="col-subj-title">${this.escapeHtml(subject.name)}</h1>
          <p class="col-subj-desc">${this.escapeHtml(subject.desc)}</p>
        </div>
        <div class="col-mastery-box">
          <div class="col-mastery-label">Maîtrise : <strong>${subjPct}%</strong></div>
          <div class="col-progress-track">
            <div class="col-progress-fill" style="width:${subjPct}%;background:${subject.color};"></div>
          </div>
        </div>
      </div>

      ${subject.hasLabLauncher ? this.renderLabGridInTechno() : ''}

      <div class="col-section-label">${subject.hasLabLauncher ? 'Fiches & quiz de révision' : 'Chapitres au programme'}</div>
      <div class="col-chapter-list">
        ${chs.map(ch => {
          const m = this.getChapterMastery(ch.id, data);
          const doneClass = m >= 75 ? 'done' : '';
          const hasGen = window.Adilou.CollegeGenerators && window.Adilou.CollegeGenerators.hasGenerator(ch.id);
          return `
            <button type="button" class="col-chapter-card" data-col-ch="${ch.id}">
              <div>
                <div class="col-ch-title">${this.escapeHtml(ch.title)}</div>
                <div class="col-ch-sub">${this.escapeHtml(ch.summary)} · Fiche · ${hasGen ? '∞ exercices variés' : `${ch.questions.length} exercices`}</div>
              </div>
              <div class="col-ch-right">
                <span class="col-ch-mastery ${doneClass}">${m}%</span>
                <span class="col-ch-xp">+${ch.xpReward} XP →</span>
              </div>
            </button>
          `;
        }).join('')}
      </div>
    `;
  },

  renderChapterView(subject, chapter, data) {
    const m = this.getChapterMastery(chapter.id, data);
    let bodyHtml = '';

    if (this.state.tab === 'sheet') {
      const diagramHtml = window.Adilou.CollegeDiagrams
        ? window.Adilou.CollegeDiagrams.render(chapter, subject)
        : '';
      const appsHtml = window.Adilou.CollegeApplications
        ? window.Adilou.CollegeApplications.renderGrid(chapter, subject)
        : '';
      const mapActionsHtml = window.Adilou.CollegeMaps
        ? window.Adilou.CollegeMaps.renderActions(chapter, subject)
        : '';
      bodyHtml = `
        <div class="col-sheet">
          ${diagramHtml}
          ${mapActionsHtml}
          <div>
            <h3>Points essentiels</h3>
            <ul class="col-sheet-points">
              ${chapter.sheet.points.map(pt => `<li>${this.escapeHtml(pt)}</li>`).join('')}
            </ul>
          </div>
          ${chapter.sheet.formula ? `<div class="col-formula-box">${this.escapeHtml(chapter.sheet.formula)}</div>` : ''}
          ${chapter.sheet.example ? `<div class="col-example-box"><strong>Exemple :</strong> ${this.escapeHtml(chapter.sheet.example)}</div>` : ''}
          ${appsHtml}
          <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:4px;">
            <button type="button" class="col-btn col-btn-primary" data-col-tab="train">Passer à l’entraînement →</button>
            <button type="button" class="col-btn" data-col-tab="eval">Mini-évaluation (${chapter.questions.length} questions)</button>
          </div>
        </div>
      `;
    } else {
      bodyHtml = this.renderQuiz(chapter, subject);
    }

    return `
      <button type="button" class="col-breadcrumb" id="col-back-subj">← Retour à ${this.escapeHtml(subject.name)} (${this.state.level})</button>
      <div class="col-subj-header" style="margin-bottom:14px;">
        <div>
          <span class="col-subj-badge" style="background:${subject.lightBg};color:${subject.color};">${this.escapeHtml(subject.name)} · ${this.state.level}</span>
          <h1 class="col-subj-title" style="font-size:1.5rem;">${this.escapeHtml(chapter.title)}</h1>
        </div>
        <div class="col-mastery-box">
          <div class="col-mastery-label">Maîtrise du chapitre : <strong>${m}%</strong></div>
          <div class="col-progress-track">
            <div class="col-progress-fill" style="width:${m}%;background:${subject.color};"></div>
          </div>
        </div>
      </div>

      <div class="col-tabs" role="tablist">
        <button type="button" class="col-tab ${this.state.tab === 'sheet' ? 'active' : ''}" data-col-tab="sheet">L’essentiel (Fiche)</button>
        <button type="button" class="col-tab ${this.state.tab === 'train' ? 'active' : ''}" data-col-tab="train">Entraînement</button>
        <button type="button" class="col-tab ${this.state.tab === 'eval' ? 'active' : ''}" data-col-tab="eval">Mini-évaluation</button>
      </div>

      ${bodyHtml}
    `;
  },

  shuffleArray(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  },

  buildSession(chapter, mode) {
    const data = this.getData();
    data.seen = data.seen || {};
    const seenList = Array.isArray(data.seen[chapter.id]) ? data.seen[chapter.id] : [];
    const seenSet = new Set(seenList);

    const staticQs = (chapter.questions || []).map((q, idx) => {
      const clone = Object.assign({}, q, { _key: `${chapter.id}_q${idx}` });
      if (clone.type === 'mcq' && Array.isArray(clone.choices)) {
        clone.choices = this.shuffleArray(clone.choices);
      }
      return clone;
    });

    const unseen = this.shuffleArray(staticQs.filter(q => !seenSet.has(q._key)));
    const seenQs = this.shuffleArray(staticQs.filter(q => seenSet.has(q._key)));
    const targetSize = mode === 'eval' ? Math.max(5, Math.min(6, staticQs.length)) : 6;
    const gen = window.Adilou.CollegeGenerators;
    const hasGen = gen && gen.hasGenerator(chapter.id);

    let session = [];
    if (hasGen) {
      // Mix 2-3 unseen static questions + fresh infinite generated variants
      const pickStatic = unseen.slice(0, 2);
      session = pickStatic.slice();
      const needed = targetSize - session.length;
      const generated = gen.generateBatch(chapter.id, needed);
      session = session.concat(generated);
      // If still short, fill with seen static questions
      if (session.length < targetSize) {
        session = session.concat(seenQs.slice(0, targetSize - session.length));
      }
    } else {
      session = unseen.concat(seenQs).slice(0, Math.min(targetSize, staticQs.length));
    }

    return this.shuffleArray(session);
  },

  startQuiz(chapter, mode) {
    this.state.quiz = {
      mode,
      questions: this.buildSession(chapter, mode),
      qIndex: 0,
      score: 0,
      answered: false,
      lastCorrect: false,
      selectedChoice: null,
      userValue: '',
      finished: false,
      xpGained: 0
    };
  },

  renderQuiz(chapter, subject) {
    if (!this.state.quiz || this.state.quiz.mode !== this.state.tab) {
      this.startQuiz(chapter, this.state.tab);
    }
    const qz = this.state.quiz;
    const list = qz.questions || chapter.questions;
    const total = list.length;

    if (qz.finished) {
      const pct = Math.round((qz.score / total) * 100);
      return `
        <div class="col-result-card">
          <div style="font-size:0.86rem;font-weight:700;color:#465466;text-transform:uppercase;letter-spacing:0.05em;">
            ${qz.mode === 'eval' ? 'Résultat de la mini-évaluation' : 'Entraînement terminé'}
          </div>
          <div class="col-result-score">${qz.score} / ${total} (${pct}%)</div>
          <div class="col-result-xp">+${qz.xpGained} XP gagnés</div>
          <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;">
            <button type="button" class="col-btn" id="col-quiz-retry">🔄 Nouvelle série (${total} ex.)</button>
            <button type="button" class="col-btn col-btn-primary" id="col-quiz-back-list">Autre chapitre →</button>
          </div>
        </div>
      `;
    }

    const q = list[qz.qIndex];
    let interaction = '';

    if (q.type === 'mcq') {
      interaction = `
        <div class="col-choices">
          ${q.choices.map(ch => {
            let cls = 'col-choice-btn';
            if (qz.answered) {
              if (ch === q.answer) cls += ' correct';
              else if (ch === qz.selectedChoice) cls += ' wrong';
            }
            return `<button type="button" class="${cls}" data-col-choice="${this.escapeHtml(ch)}" ${qz.answered ? 'disabled' : ''}>${this.escapeHtml(ch)}</button>`;
          }).join('')}
        </div>
      `;
    } else {
      interaction = `
        <form id="col-input-form" class="col-input-row">
          <input type="text" id="col-answer-input" class="col-answer-input" value="${this.escapeHtml(qz.userValue)}" placeholder="Ta réponse…" autocomplete="off" ${qz.answered ? 'disabled' : ''}>
          ${!qz.answered ? `<button type="submit" class="col-btn col-btn-primary">Valider</button>` : ''}
        </form>
      `;
    }

    const feedback = qz.answered ? `
      <div class="col-feedback ${qz.lastCorrect ? 'ok' : 'ko'}">
        <strong>${qz.lastCorrect ? 'Exact !' : `À revoir — bonne réponse : ${this.escapeHtml(q.answer)}`}</strong><br>
        ${this.escapeHtml(q.explain)}
      </div>
      <div class="col-quiz-actions">
        <button type="button" class="col-btn col-btn-primary" id="col-quiz-next">
          ${qz.qIndex + 1 < total ? 'Question suivante →' : 'Voir mon résultat →'}
        </button>
      </div>
    ` : '';

    const appsToggle = (window.Adilou.CollegeApplications && qz.mode !== 'eval')
      ? window.Adilou.CollegeApplications.renderCompactToggle(chapter, subject)
      : '';

    return `
      <div class="col-quiz-card">
        <div class="col-quiz-meta">
          <span>Question ${qz.qIndex + 1} sur ${total}</span>
          <span>Score : ${qz.score}/${qz.qIndex + (qz.answered ? 1 : 0)}</span>
        </div>
        <div class="col-progress-track" style="margin-bottom:18px;">
          <div class="col-progress-fill" style="width:${Math.round(((qz.qIndex + (qz.answered ? 1 : 0)) / total) * 100)}%;background:#2563eb;"></div>
        </div>
        <p class="col-quiz-prompt">${this.escapeHtml(q.prompt)}</p>
        ${interaction}
        ${feedback}
        ${appsToggle}
      </div>
    `;
  },

  submitAnswer(chapter, rawVal) {
    const qz = this.state.quiz;
    if (!qz || qz.answered || qz.finished) return;
    const list = qz.questions || chapter.questions;
    const q = list[qz.qIndex];
    const ok = q.type === 'mcq'
      ? rawVal === q.answer
      : this.normalizeAnswer(rawVal) === this.normalizeAnswer(q.answer);

    qz.answered = true;
    qz.lastCorrect = ok;
    qz.selectedChoice = rawVal;
    qz.userValue = rawVal;

    // Track seen static questions so next session prioritizes unseen items
    if (q._key) {
      const d = this.getData();
      d.seen = d.seen || {};
      const arr = Array.isArray(d.seen[chapter.id]) ? d.seen[chapter.id] : [];
      if (!arr.includes(q._key)) arr.push(q._key);
      if (arr.length >= (chapter.questions || []).length) {
        // Reset cycle cleanly when all static questions have been seen once
        d.seen[chapter.id] = ok ? [q._key] : [];
      } else {
        d.seen[chapter.id] = arr;
      }
      this.saveData(d);
    }

    if (ok) {
      qz.score += 1;
      const gain = qz.mode === 'eval' ? 15 : 10;
      qz.xpGained += gain;
      this.addXp(gain);
    }
    this.render();
  },

  finishQuiz(chapter) {
    const qz = this.state.quiz;
    if (!qz) return;
    qz.finished = true;
    const list = qz.questions || chapter.questions;
    const total = list.length;
    const pct = Math.round((qz.score / total) * 100);

    const d = this.getData();
    const prev = d.chapters[chapter.id] || { mastery: 0, attempts: 0 };
    prev.attempts = (prev.attempts || 0) + 1;
    if (pct > (prev.mastery || 0)) {
      prev.mastery = pct;
    }
    // Bonus XP if evaluation >= 75% (small bonus on mastery improvement)
    if (qz.mode === 'eval' && pct >= 75 && !prev.bonusPaid) {
      const bonus = Math.round(chapter.xpReward * 0.5);
      d.xp = (d.xp || 0) + bonus;
      qz.xpGained += bonus;
      prev.bonusPaid = true;
    }
    d.chapters[chapter.id] = prev;
    this.saveData(d);
    this.render();
  },

  render() {
    const container = document.getElementById('screen-college');
    if (!container) return;

    const data = this.getData();
    const xpInfo = this.getXpInfo(data.xp);
    const subject = this.getSubject(this.state.subjectId);
    const chapter = this.state.chapterId
      ? this.getChapter(this.state.subjectId, this.state.level, this.state.chapterId)
      : null;

    container.innerHTML = `
      <div class="col-shell">
        ${this.renderTopbar(xpInfo)}
        <div class="col-body">
          ${this.renderSidebar(data, xpInfo)}
          <main class="col-main">
            ${chapter ? this.renderChapterView(subject, chapter, data) : this.renderSubjectOverview(subject, data)}
          </main>
        </div>
      </div>
    `;

    // Bindings
    container.querySelector('#col-exit-btn')?.addEventListener('click', () => this.exitToPrimaire());

    container.querySelector('#col-sky-btn')?.addEventListener('click', () => {
      window.Adilou.Sky?.open('college');
    });

    container.querySelector('#col-coretd-btn')?.addEventListener('click', () => {
      window.Adilou.CoreTD?.open();
    });

    container.querySelector('#col-profile-pill')?.addEventListener('click', () => {
      window.Adilou.App?.openAccountOptions?.();
    });

    container.querySelector('#col-voice-btn')?.addEventListener('click', (e) => {
      if (!window.Adilou.Audio) return;
      const enabled = window.Adilou.Audio.toggleVoice();
      window.Adilou.App?.syncAudioButtons?.();
      e.currentTarget.classList.toggle('muted', !enabled);
      window.Adilou.App?.toast?.(enabled ? 'Voix d’Adilou activée' : 'Voix d’Adilou coupée');
    });

    container.querySelector('#col-fs-btn')?.addEventListener('click', () => {
      window.Adilou.App?.toggleFullscreen?.();
    });

    container.querySelector('#col-switch-btn')?.addEventListener('click', () => {
      if (window.Adilou.Lab) {
        window.Adilou.Lab.fromCollege = false;
        window.Adilou.Lab.tierOverride = null;
        window.Adilou.Lab.stopLoops?.();
      }
      document.body.classList.remove('college-mode', 'college-lab-active');
      window.Adilou.App.profileView = 'list';
      window.Adilou.App.showScreen('profiles');
      window.Adilou.App.renderProfiles();
    });

    container.querySelectorAll('[data-col-lv]').forEach(btn => {
      btn.addEventListener('click', () => {
        const lv = btn.dataset.colLv;
        const d = this.getData();
        d.level = lv;
        this.state.level = lv;
        this.state.chapterId = null;
        this.state.quiz = null;
        this.saveData(d);
        this.render();
      });
    });

    container.querySelectorAll('[data-col-subj]').forEach(btn => {
      btn.addEventListener('click', () => {
        const sid = btn.dataset.colSubj;
        const d = this.getData();
        d.subjectId = sid;
        this.state.subjectId = sid;
        this.state.chapterId = null;
        this.state.quiz = null;
        this.saveData(d);
        this.render();
      });
    });

    container.querySelectorAll('[data-col-ch]').forEach(btn => {
      btn.addEventListener('click', () => {
        this.state.chapterId = btn.dataset.colCh;
        this.state.tab = 'sheet';
        this.state.quiz = null;
        this.render();
      });
    });

    container.querySelectorAll('[data-col-open-lab]').forEach(btn => {
      btn.addEventListener('click', () => {
        const sid = btn.dataset.colOpenLab || null;
        this.openLabStation(sid);
      });
    });

    container.querySelector('#col-back-subj')?.addEventListener('click', () => {
      this.state.chapterId = null;
      this.state.quiz = null;
      this.render();
    });

    container.querySelectorAll('[data-col-tab]').forEach(btn => {
      btn.addEventListener('click', () => {
        const nextTab = btn.dataset.colTab;
        if (nextTab !== this.state.tab) {
          this.state.tab = nextTab;
          this.state.quiz = null;
          this.render();
        }
      });
    });

    if (chapter) {
      container.querySelector('#col-print-map-btn')?.addEventListener('click', () => {
        window.Adilou.CollegeMaps?.openPrintableCard(chapter, this.state.level);
      });
      container.querySelector('#col-osm-map-btn')?.addEventListener('click', () => {
        window.Adilou.CollegeMaps?.openLeafletModal(chapter);
      });
      container.querySelectorAll('[data-col-choice]').forEach(btn => {
        btn.addEventListener('click', () => this.submitAnswer(chapter, btn.dataset.colChoice));
      });
      container.querySelector('#col-input-form')?.addEventListener('submit', (e) => {
        e.preventDefault();
        const val = container.querySelector('#col-answer-input')?.value || '';
        if (!val.trim()) return;
        this.submitAnswer(chapter, val);
      });
      container.querySelector('#col-quiz-next')?.addEventListener('click', () => {
        const qz = this.state.quiz;
        if (!qz) return;
        const list = qz.questions || chapter.questions;
        if (qz.qIndex + 1 < list.length) {
          qz.qIndex += 1;
          qz.answered = false;
          qz.selectedChoice = null;
          qz.userValue = '';
          this.render();
        } else {
          this.finishQuiz(chapter);
        }
      });
      container.querySelector('#col-quiz-retry')?.addEventListener('click', () => {
        this.startQuiz(chapter, this.state.tab);
        this.render();
      });
      container.querySelector('#col-quiz-back-list')?.addEventListener('click', () => {
        this.state.chapterId = null;
        this.state.quiz = null;
        this.render();
      });
      if (this.state.quiz && !this.state.quiz.answered && !this.state.quiz.finished) {
        const inp = container.querySelector('#col-answer-input');
        if (inp) inp.focus();
      }
    }
  }
};
