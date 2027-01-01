window.Adilou = window.Adilou || {};

// Real geographic SVG maps from Natural Earth 110m (offline, print-sharp A4)
// + bonus interactive OpenStreetMap / Leaflet.js explorer (zero API key).
window.Adilou.CollegeMaps = {
  UE27: ['FRA','DEU','ITA','ESP','PRT','BEL','NLD','LUX','IRL','DNK','SWE','FIN','POL','CZE','SVK','HUN','AUT','ROU','BGR','GRC','HRV','SVN','EST','LVA','LTU','CYP','MLT'],

  CONFIGS: {
    hg6_orient: {
      title: 'L’Orient ancien & le Croissant fertile',
      kind: 'Histoire',
      bbox: [20, 20, 56, 41],
      highlight: { EGY: '#fde68a', IRQ: '#34d399', SYR: '#34d399', LBN: '#34d399', ISR: '#34d399', JOR: '#a7f3d0', TUR: '#e9e0cc', IRN: '#e9e0cc' },
      pins: [
        { lon: 31.2, lat: 30.0, label: 'Gizeh (Nil)', color: '#fb7185' },
        { lon: 46.1, lat: 31.0, label: 'Ur (Mésopotamie)', color: '#2563eb' },
        { lon: 44.4, lat: 33.3, label: 'Babylone', color: '#2563eb' }
      ],
      osm: { center: [31.5, 38.0], zoom: 5 },
      legend: 'Vert = Croissant fertile · Jaune = Égypte antique'
    },
    hg6_rome: {
      title: 'Méditerranée antique (Athènes & Rome)',
      kind: 'Histoire',
      bbox: [-12, 30, 38, 52],
      highlight: { ITA: '#fb7185', GRC: '#facc15', FRA: '#93c5fd', ESP: '#fde68a', TUN: '#fde68a', EGY: '#fde68a', TUR: '#fde68a' },
      pins: [
        { lon: 12.5, lat: 41.9, label: 'Rome', color: '#be123c' },
        { lon: 23.7, lat: 38.0, label: 'Athènes', color: '#b45309' },
        { lon: 4.5, lat: 47.5, label: 'Alésia (Gaule)', color: '#2563eb' }
      ],
      osm: { center: [40.5, 14.0], zoom: 5 },
      legend: 'Rouge = Rome · Jaune = Grèce antique · Bleu = Gaule'
    },
    hg6_ville: {
      title: 'Grandes métropoles mondiales',
      kind: 'Géographie',
      bbox: [-130, -40, 155, 65],
      highlight: { JPN: '#fb7185', CHN: '#facc15', IND: '#facc15', USA: '#93c5fd', FRA: '#2563eb', BRA: '#34d399', EGY: '#facc15' },
      pins: [
        { lon: 2.35, lat: 48.85, label: 'Paris', color: '#2563eb' },
        { lon: -74.0, lat: 40.7, label: 'New York', color: '#2563eb' },
        { lon: 139.7, lat: 35.7, label: 'Tokyo', color: '#be123c' },
        { lon: 31.2, lat: 30.0, label: 'Le Caire', color: '#b45309' },
        { lon: -46.6, lat: -23.5, label: 'São Paulo', color: '#059669' }
      ],
      osm: { center: [48.85, 2.35], zoom: 11 },
      legend: 'Points = grandes métropoles · Jaune = grands foyers asiatiques'
    },
    hg6_littoraux: {
      title: 'Grands ports & façades maritimes',
      kind: 'Géographie',
      bbox: [-15, 22, 130, 62],
      highlight: { FRA: '#2563eb', NLD: '#34d399', CHN: '#facc15', SGP: '#fb7185', BEL: '#34d399' },
      pins: [
        { lon: 4.48, lat: 51.92, label: 'Rotterdam', color: '#059669' },
        { lon: 5.37, lat: 43.3, label: 'Marseille-Fos', color: '#2563eb' },
        { lon: 121.5, lat: 31.2, label: 'Shanghai', color: '#b45309' }
      ],
      osm: { center: [51.92, 4.48], zoom: 10 },
      legend: 'Grands ports industriels et commerciaux (ZIP)'
    },
    hg5_decouvertes: {
      title: 'Routes des Grandes Découvertes (1492–1522)',
      kind: 'Histoire',
      bbox: [-105, -45, 115, 62],
      highlight: { ESP: '#facc15', PRT: '#34d399', IND: '#fb7185', MEX: '#bbf7d0', BRA: '#bbf7d0' },
      routes: [
        { pts: [[-6.5, 37.2], [-35, 30], [-74, 24]], color: '#be123c', dash: '6 4', label: '1492 Colomb' },
        { pts: [[-9.1, 38.7], [-12, 8], [18, -36], [55, -20], [75, 11]], color: '#2563eb', label: '1498 Gama' }
      ],
      pins: [
        { lon: -9.1, lat: 38.7, label: 'Lisbonne', color: '#059669' },
        { lon: -74.0, lat: 24.0, label: 'Antilles (1492)', color: '#be123c' },
        { lon: 75.8, lat: 11.2, label: 'Calicut (1498)', color: '#2563eb' }
      ],
      osm: { center: [38.7, -9.14], zoom: 5 },
      legend: 'Rouge = Colomb (1492) · Bleu = Vasco de Gama (1498)'
    },
    hg5_islam: {
      title: 'Byzance & Méditerranée médiévale',
      kind: 'Histoire',
      bbox: [-10, 22, 52, 48],
      highlight: { TUR: '#facc15', IRQ: '#34d399', EGY: '#34d399', ESP: '#93c5fd', SYR: '#34d399', MAR: '#a7f3d0', DZA: '#a7f3d0', TUN: '#a7f3d0' },
      pins: [
        { lon: 29.0, lat: 41.0, label: 'Constantinople', color: '#b45309' },
        { lon: 44.4, lat: 33.3, label: 'Bagdad', color: '#059669' },
        { lon: -4.8, lat: 37.9, label: 'Cordoue', color: '#2563eb' }
      ],
      osm: { center: [36.0, 22.0], zoom: 4 },
      legend: 'Jaune = Empire byzantin · Vert = Monde musulman médiéval'
    },
    hg5_ressources: {
      title: 'Espaces arides & stress hydrique',
      kind: 'Géographie',
      bbox: [-20, -35, 110, 58],
      highlight: { EGY: '#fb7185', SAU: '#fb7185', DZA: '#facc15', MAR: '#facc15', IND: '#facc15', AUS: '#fde68a', FRA: '#34d399' },
      pins: [
        { lon: 31.2, lat: 30.0, label: 'Nil (Egypte)', color: '#be123c' },
        { lon: 45.0, lat: 24.0, label: 'Arabie', color: '#be123c' }
      ],
      osm: { center: [26.0, 30.0], zoom: 4 },
      legend: 'Rouge/jaune = stress hydrique fort · Vert = ressource plus abondante'
    },
    hg4_revolution: {
      title: 'La France en 1789',
      kind: 'Histoire',
      bbox: [-8, 40, 14, 53],
      highlight: { FRA: '#93c5fd' },
      pins: [
        { lon: 2.35, lat: 48.85, label: 'Paris (Bastille 14/07)', color: '#be123c' },
        { lon: 4.83, lat: 45.76, label: 'Lyon', color: '#2563eb' },
        { lon: 5.37, lat: 43.3, label: 'Marseille', color: '#2563eb' }
      ],
      osm: { center: [48.853, 2.369], zoom: 11 },
      legend: '1789 : prise de la Bastille & DDHC à Paris'
    },
    hg4_napoleon: {
      title: 'L’Europe napoléonienne (1804–1815)',
      kind: 'Histoire',
      bbox: [-12, 36, 30, 58],
      highlight: { FRA: '#2563eb', BEL: '#93c5fd', NLD: '#93c5fd', ITA: '#93c5fd', DEU: '#fde68a', ESP: '#fde68a', AUT: '#facc15' },
      pins: [
        { lon: 2.35, lat: 48.85, label: 'Paris (Sacre 1804)', color: '#be123c' },
        { lon: 4.4, lat: 50.7, label: 'Waterloo (1815)', color: '#182230' },
        { lon: 16.37, lat: 48.2, label: 'Vienne (1815)', color: '#b45309' }
      ],
      osm: { center: [50.68, 4.41], zoom: 9 },
      legend: 'Bleu = Empire français · Jaune = États alliés / remodelés'
    },
    hg4_mondialisation: {
      title: 'Routes maritimes de la mondialisation',
      kind: 'Géographie',
      bbox: [-125, -40, 155, 65],
      highlight: { USA: '#93c5fd', CHN: '#fb7185', NLD: '#34d399', FRA: '#34d399', DEU: '#34d399' },
      routes: [
        { pts: [[-74, 40.7], [-35, 44], [4.5, 51.9]], color: '#2563eb', label: 'Atlantique' },
        { pts: [[4.5, 51.9], [-6, 36], [32.5, 30], [72, 10], [104, 1.3], [121.5, 31.2]], color: '#be123c', label: 'Europe–Asie' }
      ],
      pins: [
        { lon: -74.0, lat: 40.7, label: 'New York', color: '#2563eb' },
        { lon: 4.5, lat: 51.9, label: 'Rotterdam', color: '#059669' },
        { lon: 121.5, lat: 31.2, label: 'Shanghai', color: '#be123c' }
      ],
      osm: { center: [30.0, 32.5], zoom: 6 },
      legend: '+80 % des marchandises circulent par porte-conteneurs'
    },
    hg3_gm: {
      title: 'L’Europe pendant les Guerres mondiales',
      kind: 'Histoire',
      bbox: [-12, 38, 42, 60],
      highlight: { FRA: '#93c5fd', GBR: '#93c5fd', DEU: '#fb7185', RUS: '#fde68a', POL: '#facc15', ITA: '#fca5a5' },
      pins: [
        { lon: 5.38, lat: 49.16, label: 'Verdun (1916)', color: '#2563eb' },
        { lon: 13.4, lat: 52.5, label: 'Berlin', color: '#be123c' },
        { lon: 37.6, lat: 55.75, label: 'Moscou', color: '#b45309' }
      ],
      osm: { center: [49.16, 5.38], zoom: 10 },
      legend: '1914–1918 & 1939–1945 : théâtres européens majeurs'
    },
    hg3_gf: {
      title: 'Le monde bipolaire (Guerre froide)',
      kind: 'Histoire',
      bbox: [-140, 0, 165, 72],
      highlight: { USA: '#2563eb', CAN: '#93c5fd', FRA: '#93c5fd', GBR: '#93c5fd', DEU: '#facc15', RUS: '#fb7185', CHN: '#fca5a5' },
      pins: [
        { lon: -77.0, lat: 38.9, label: 'Washington', color: '#2563eb' },
        { lon: 37.6, lat: 55.75, label: 'Moscou', color: '#be123c' },
        { lon: 13.4, lat: 52.5, label: 'Mur de Berlin (1989)', color: '#b45309' }
      ],
      osm: { center: [52.516, 13.377], zoom: 12 },
      legend: 'Bleu = Bloc de l’Ouest (OTAN) · Rouge = Bloc de l’Est (URSS)'
    },
    hg3_decolonisation: {
      title: 'Décolonisation (Inde, Algérie, Bandung)',
      kind: 'Histoire',
      bbox: [-15, -18, 125, 45],
      highlight: { IND: '#34d399', DZA: '#facc15', IDN: '#fb7185', MAR: '#a7f3d0', TUN: '#a7f3d0' },
      pins: [
        { lon: 77.2, lat: 28.6, label: 'Inde (1947)', color: '#059669' },
        { lon: 3.05, lat: 36.75, label: 'Algérie (1962)', color: '#b45309' },
        { lon: 107.6, lat: -6.9, label: 'Bandung (1955)', color: '#be123c' }
      ],
      osm: { center: [28.6, 77.2], zoom: 5 },
      legend: 'Vert = Inde (1947) · Jaune = Algérie (1962) · Rouge = Bandung (1955)'
    },
    hg3_france_ue: {
      title: 'La France dans l’Union européenne (27 États)',
      kind: 'Géographie',
      bbox: [-12, 35, 34, 68],
      highlight: Object.fromEntries([
        ...['DEU','ITA','ESP','PRT','BEL','NLD','LUX','IRL','DNK','SWE','FIN','POL','CZE','SVK','HUN','AUT','ROU','BGR','GRC','HRV','SVN','EST','LVA','LTU','CYP','MLT'].map(k => [k, '#93c5fd']),
        ['FRA', '#2563eb']
      ]),
      pins: [
        { lon: 2.35, lat: 48.85, label: 'Paris', color: '#facc15' },
        { lon: 1.44, lat: 43.6, label: 'Toulouse (Airbus)', color: '#34d399' },
        { lon: 4.35, lat: 50.85, label: 'Bruxelles (UE)', color: '#fb7185' }
      ],
      osm: { center: [46.6, 2.5], zoom: 5 },
      legend: 'Bleu foncé = France · Bleu clair = 26 autres membres de l’UE'
    }
  },

  getConfig(chapter) {
    if (!chapter) return null;
    if (this.CONFIGS[chapter.id]) return this.CONFIGS[chapter.id];
    const isHist = /histoire|antiquit|moyen|révolution|guerre|napo|lumières|orient|découverte|islam|décol|république/i.test(chapter.title || '');
    return {
      title: chapter.title || 'Carte du chapitre',
      kind: isHist ? 'Histoire' : 'Géographie',
      bbox: [-15, 25, 42, 62],
      highlight: { FRA: '#2563eb' },
      pins: [{ lon: 2.35, lat: 48.85, label: 'Paris', color: '#facc15' }],
      osm: { center: [46.6, 2.5], zoom: 5 },
      legend: 'Fond de carte réel Natural Earth (110m)'
    };
  },

  buildRealSvg(cfg, width = 560, height = 270) {
    const data = window.Adilou.NaturalEarth || [];
    const [minLon, minLat, maxLon, maxLat] = cfg.bbox;
    const project = (lon, lat) => {
      const x = ((lon - minLon) / (maxLon - minLon)) * width;
      const y = ((maxLat - lat) / (maxLat - minLat)) * height;
      return [Math.round(x * 10) / 10, Math.round(y * 10) / 10];
    };

    const paths = [];
    for (const c of data) {
      const fill = (cfg.highlight && cfg.highlight[c.id]) || '#f4eee1';
      let d = '';
      for (const ring of c.r) {
        let inBox = false;
        const pts = ring.map(([lo, la]) => {
          if (lo >= minLon - 8 && lo <= maxLon + 8 && la >= minLat - 8 && la <= maxLat + 8) inBox = true;
          return project(lo, la);
        });
        if (!inBox || pts.length < 3) continue;
        d += 'M' + pts.map(p => `${p[0]},${p[1]}`).join('L') + 'Z ';
      }
      if (d) {
        paths.push(`<path d="${d}" fill="${fill}" stroke="#182230" stroke-width="0.9"/>`);
      }
    }

    const routesSvg = (cfg.routes || []).map(rt => {
      const d = 'M' + rt.pts.map(([lo, la]) => {
        const [x, y] = project(lo, la);
        return `${x},${y}`;
      }).join('L');
      return `<path d="${d}" fill="none" stroke="${rt.color}" stroke-width="3" stroke-linecap="round" ${rt.dash ? `stroke-dasharray="${rt.dash}"` : ''}/>`;
    }).join('');

    const pinsSvg = (cfg.pins || []).map(p => {
      const [x, y] = project(p.lon, p.lat);
      const anchor = x > width * 0.72 ? 'end' : 'start';
      const lx = anchor === 'end' ? x - 8 : x + 8;
      return `
        <g>
          <circle cx="${x}" cy="${y}" r="5.5" fill="${p.color || '#fb7185'}" stroke="#182230" stroke-width="2"/>
          <text x="${lx}" y="${y + 4}" text-anchor="${anchor}" font-size="11.5" font-weight="800" fill="#182230" stroke="#ffffff" stroke-width="3" paint-order="stroke">${p.label}</text>
        </g>
      `;
    }).join('');

    return `
      <svg viewBox="0 0 ${width} ${height}" class="col-real-map-svg" role="img" aria-label="${cfg.title}">
        <rect width="${width}" height="${height}" fill="#e0f2fe"/>
        ${paths.join('')}
        ${routesSvg}
        ${pinsSvg}
      </svg>
    `;
  },

  renderActions(chapter, subject) {
    if (!subject || subject.id !== 'hg') return '';
    const cfg = this.getConfig(chapter);
    const svg = this.buildRealSvg(cfg, 620, 290);
    return `
      <figure class="col-inline-map-wrap">
        <div class="col-inline-map-head">
          <span class="col-print-tag">${cfg.kind}</span>
          <span class="col-inline-map-title">${cfg.title}</span>
        </div>
        <div class="col-inline-map-stage">${svg}</div>
        <figcaption class="col-inline-map-foot">
          <span class="col-inline-map-legend"><strong>Légende :</strong> ${cfg.legend}</span>
          <div class="col-map-actions">
            <button type="button" class="col-btn col-btn-teal" id="col-print-map-btn">🖨️ Imprimer cette carte (A4)</button>
            <button type="button" class="col-btn" id="col-osm-map-btn">🌍 Explorer sur OpenStreetMap</button>
          </div>
        </figcaption>
      </figure>
    `;
  },

  openPrintableCard(chapter, level) {
    const cfg = this.getConfig(chapter);
    const svg = this.buildRealSvg(cfg, 760, 390);
    const pts = (chapter.sheet?.points || []).map(p => `<li>${p}</li>`).join('');
    const html = `
      <div class="col-print-card">
        <div class="col-print-head">
          <span class="col-print-tag">${cfg.kind} · ${level}</span>
          <strong>${cfg.title}</strong>
        </div>
        <div class="col-print-map">${svg}</div>
        <div class="col-print-legend"><strong>Légende :</strong> ${cfg.legend}</div>
        <ul class="col-print-pts">${pts}</ul>
        ${chapter.sheet?.formula ? `<div class="col-print-memo"><strong>Repères :</strong> ${chapter.sheet.formula}</div>` : ''}
        <div class="col-print-footer-btns">
          <button type="button" class="col-btn col-btn-primary" id="col-do-print">🖨️ Imprimer / PDF</button>
          <button type="button" class="col-btn" id="col-close-print">Fermer</button>
        </div>
      </div>
    `;
    window.Adilou.App?.openModal(html);
    document.getElementById('col-do-print')?.addEventListener('click', () => window.print());
    document.getElementById('col-close-print')?.addEventListener('click', () => window.Adilou.App?.closeModal());
  },

  openLeafletModal(chapter) {
    const cfg = this.getConfig(chapter);
    const [lat, lng] = cfg.osm.center;
    const zoom = cfg.osm.zoom || 5;
    window.Adilou.App?.openModal(`
      <div class="col-osm-modal">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;margin-bottom:10px;">
          <strong style="font-size:1.05rem;">🌍 ${cfg.title} (OpenStreetMap)</strong>
          <button type="button" class="col-btn" id="col-osm-close">Fermer</button>
        </div>
        <div id="col-leaflet-box" style="width:100%;height:360px;border:2px solid #182230;border-radius:12px;overflow:hidden;background:#e0f2fe;display:flex;align-items:center;justify-content:center;font-weight:700;color:#182230;">
          Chargement d’OpenStreetMap…
        </div>
        <p style="margin:8px 0 0;font-size:0.8rem;font-weight:600;color:#465466;">
          100 % gratuit, sans clé API (OpenStreetMap / Leaflet). Si tu es hors-ligne, utilise la <strong>Carte imprimable</strong>.
        </p>
      </div>
    `);
    document.getElementById('col-osm-close')?.addEventListener('click', () => window.Adilou.App?.closeModal());

    const initMap = () => {
      const box = document.getElementById('col-leaflet-box');
      if (!box || !window.L) return;
      box.innerHTML = '';
      const map = window.L.map(box).setView([lat, lng], zoom);
      window.L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; OpenStreetMap'
      }).addTo(map);
      (cfg.pins || []).forEach(p => {
        window.L.marker([p.lat, p.lon]).addTo(map).bindPopup(`<strong>${p.label}</strong>`);
      });
      setTimeout(() => map.invalidateSize(), 150);
    };

    if (window.L) {
      initMap();
      return;
    }
    if (!document.getElementById('leaflet-css')) {
      const link = document.createElement('link');
      link.id = 'leaflet-css';
      link.rel = 'stylesheet';
      link.href = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css';
      document.head.appendChild(link);
    }
    const script = document.createElement('script');
    script.src = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js';
    script.onload = initMap;
    script.onerror = () => {
      const box = document.getElementById('col-leaflet-box');
      if (box) box.innerHTML = 'Mode hors-ligne détecté — utilise la carte imprimable Natural Earth.';
    };
    document.head.appendChild(script);
  }
};
