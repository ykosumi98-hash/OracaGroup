// Catalog Database of Construction Materials & Products for Oraca Group
const products = [
  // ═══════════════════════════════════════════════
  // Category: Suva & Llaç (Plasters & Mortars)
  // ═══════════════════════════════════════════════
  {
    id: 'baumit-mpi-25',
    name: 'Baumit MPI 25',
    brand: 'Baumit',
    category: 'suva',
    weight: '25 kg',
    desc: 'Llaç makinerik me bazë gëlqere-çimento për suvatimin e mureve dhe tavanëve të brendshëm. Sipërfaqe e lëmuar, rregullon lagështinë e ajrit.',
    image: 'baumit_mpi25.png',
    features: ['Sipërfaqe e lëmuar', 'Rregullon lagështinë', 'Aplikim makinerik']
  },
  {
    id: 'baumit-perla-decor',
    name: 'Baumit Perla Decor',
    brand: 'Baumit',
    category: 'suva',
    weight: '25 kg',
    desc: 'Llaç dekorativ mineral i bardhë (Extra White) për dekorimin e mureve dhe tavanëve të brendshme. Cilësi premium.',
    image: 'baumit_perladecor.png',
    features: ['Extra White', 'Strukturë dekorative', 'Ekologjik']
  },
  {
    id: 'baumit-nivello-quattro',
    name: 'Baumit Nivello Quattro',
    brand: 'Baumit',
    category: 'suva',
    weight: '25 kg',
    desc: 'Llaç vetë-nivelues për nivelimin e dyshemeve përpara shtrimit të laminatit ose pllakave. Trashësi 1-20 mm.',
    image: 'baumit_nivello.png',
    features: ['Vetë-nivelim', 'Trashësi 1-20 mm', 'Për ngrohje dyshemeje']
  },
  {
    id: 'rigips-super',
    name: 'Rigips Super (Saint-Gobain)',
    brand: 'Rigips',
    category: 'suva',
    weight: '25 kg',
    desc: 'Fugenspachtel – masë për mbushjen e fugave të pllakave gipsi Rigips. Tharje e shpejtë, sipërfaqe perfekte.',
    image: 'rigips_super.png',
    features: ['Fugenspachtel', 'Tharje e shpejtë', 'Saint-Gobain']
  },
  {
    id: 'baumit-filltop',
    name: 'Baumit FillTop',
    brand: 'Baumit',
    category: 'suva',
    weight: '25 kg',
    desc: 'Llaç universal lëmues/rrafshues i gatshëm për finalizimin e mureve të brendshme dhe të jashtme.',
    image: 'baumit_filltop.png',
    features: ['Universal', 'I gatshëm', 'Lëmim final']
  },
  {
    id: 'baumit-finish-expert',
    name: 'Baumit FinishExpert',
    brand: 'Baumit',
    category: 'suva',
    weight: '20 kg',
    desc: 'Masë fine lëmuese premium për finalizimin e mureve. Rezultat profesional me sipërfaqe si xham.',
    image: 'baumit_finishexpert.png',
    features: ['Lëmim profesional', 'Sipërfaqe ultra-fine', 'Premium']
  },
  {
    id: 'baumit-duotop',
    name: 'Baumit DuoTop',
    brand: 'Baumit',
    category: 'suva',
    weight: '25 kg',
    desc: 'Llaç fasade i jashtëm akrilik i gatshëm për përdorim, me strukturë të gërvishtur ose kokrrizuar.',
    image: 'baumit_duotop.png',
    features: ['I gatshëm', 'Ujë-repellent', 'Rezistent ndaj goditjeve']
  },

  // ═══════════════════════════════════════════════
  // Category: Ngjitës & Izolim (Adhesives & Insulation)
  // ═══════════════════════════════════════════════
  {
    id: 'baumit-duofix',
    name: 'Baumit DuoFix',
    brand: 'Baumit',
    category: 'ngjites',
    weight: '25 kg',
    desc: 'Llaç ngjitës (Mort za ljepljenje) për ngjitjen e pllakave termoizoluese EPS dhe leshi guri në fasada.',
    image: 'baumit_duofix.png',
    features: ['Ngjitje e fortë', 'Për EPS & lesh guri', 'Fasadë e jashtme']
  },
  {
    id: 'baumit-baumacol-basic',
    name: 'Baumit Baumacol Basic',
    brand: 'Baumit',
    category: 'ngjites',
    weight: '25 kg',
    desc: 'Ngjitës universal me bazë çimentoje (C1T) për pllaka qeramike në ambiente të brendshme dhe të jashtme.',
    image: 'baumacol_basic.png',
    features: ['Klasifikimi C1T', 'Universal', 'Brendshme & jashtme']
  },
  {
    id: 'maxbau-plattenkleber',
    name: 'MaxBau Plattenkleber Weiss',
    brand: 'MaxBau',
    category: 'ngjites',
    weight: '25 kg',
    desc: 'Ngjitës i bardhë me fibra për ngjitjen e pllakave të stiroporit (EPS) dhe realizimin e llaçit përforcues.',
    image: 'maxbau_plattenkleber.png',
    features: ['Me fibra përforcuese', 'Ngjyrë e bardhë', 'Për EPS/Stiropor']
  },
  {
    id: 'baumit-duocontact',
    name: 'Baumit DuoContact',
    brand: 'Baumit',
    category: 'ngjites',
    weight: '25 kg',
    desc: 'Llaç dhe ngjitës mineral për pllaka termoizoluese (stiropor dhe lesh guri) dhe për përforcim me rrjetë.',
    image: 'baumit_duocontact.png',
    features: ['Rezistencë ndaj goditjeve', 'Ngjitje e fortë', 'Avull-depërtues']
  },
  {
    id: 'baumit-easypro',
    name: 'Baumit EasyPro',
    brand: 'Baumit',
    category: 'ngjites',
    weight: 'Spraj',
    desc: 'Shkumë poliuretani profesionale për ngjitjen e shpejtë të pllakave termoizoluese EPS pa llaç.',
    image: 'baumit_easypro.png',
    features: ['Instalim i shpejtë', 'Pa llaç', 'Poliuretan']
  },

  // ═══════════════════════════════════════════════
  // Category: Ngjyra & Lyerje (Paints & Coatings)
  // ═══════════════════════════════════════════════
  {
    id: 'baumit-silikatcolor',
    name: 'Baumit SilikatColor',
    brand: 'Baumit',
    category: 'ngjyra',
    weight: '14 L',
    desc: 'Ngjyrë silikati premium për fasada me rezistencë të lartë ndaj agjentëve atmosferikë dhe rrezatimit UV.',
    image: 'baumit_silikatcolor.png',
    features: ['Super avull-depërtuese', 'Mbrojtje ndaj algave', 'Për fasada']
  },
  {
    id: 'baumit-lasur',
    name: 'Baumit Lasur',
    brand: 'Baumit',
    category: 'ngjyra',
    weight: '14 L',
    desc: 'Lazur dekorativ transparent për mure dhe fasada, jep efekt teksture natyrale dhe mbrojtje.',
    image: 'baumit_lasur.png',
    features: ['Efekt transparent', 'Dekorativ', 'Mbrojtje fasade']
  },
  {
    id: 'baumit-puracolor',
    name: 'Baumit PuraColor',
    brand: 'Baumit',
    category: 'ngjyra',
    weight: '5 L',
    desc: 'Ngjyrë premium akrilke (polikolor) për mure të brendshme. Mbulueshmëri e shkëlqyer me një shtresë.',
    image: 'baumit_puracolor.png',
    features: ['Premium akrilke', 'Mbulueshmëri e lartë', 'Brendshme']
  },

  // ═══════════════════════════════════════════════
  // Category: Panele PVC (PVC Marble Panels)
  // ═══════════════════════════════════════════════
  {
    id: 'pvc-marble-black-nero',
    name: 'Panel PVC — Black Nero Marquina',
    brand: 'Premium',
    category: 'panele',
    weight: '2.8m x 1.2m',
    desc: 'Panel dekorativ PVC me shkëlqim të lartë dhe teksturë luksoze mermeri të zi me vija të bardha (Nero Marquina).',
    image: 'panel_nero_marquina.png',
    features: ['Mermer i zi', 'High-Gloss', 'Rezistent ndaj ujit']
  },
  {
    id: 'pvc-marble-green-onyx',
    name: 'Panel PVC — Green Onyx',
    brand: 'Premium',
    category: 'panele',
    weight: '2.8m x 1.2m',
    desc: 'Panel dekorativ PVC me teksturë oniks të gjelbër, pamje luksoze dhe shkëlqim pasqyre.',
    image: 'panel_green_onyx.png',
    features: ['Oniks i gjelbër', 'Shkëlqim 3D', 'Për veshje muresh']
  },
  {
    id: 'pvc-marble-portoro',
    name: 'Panel PVC — Black & Gold (Portoro)',
    brand: 'Premium',
    category: 'panele',
    weight: '2.8m x 1.2m',
    desc: 'Panel dekorativ PVC me teksturë mermeri të zi me vija ari/bakri. Stili Portoro elegant.',
    image: 'panel_portoro.png',
    features: ['Mermer i zi & ar', 'Luksoz', 'Pastrim i lehtë']
  },
  {
    id: 'pvc-marble-beige',
    name: 'Panel PVC — Beige Cream',
    brand: 'Premium',
    category: 'panele',
    weight: '2.8m x 1.2m',
    desc: 'Panel PVC dekorativ me teksturë mermeri krem-bezhë me vija natyrale. Elegant dhe i ngrohtë.',
    image: 'panel_beige_cream.png',
    features: ['Mermer krem/bezhë', 'Ngjyrë e ngrohtë', 'Ujë-rezistent']
  },
  {
    id: 'pvc-marble-travertine',
    name: 'Panel PVC — Travertine',
    brand: 'Premium',
    category: 'panele',
    weight: '2.8m x 1.2m',
    desc: 'Panel PVC me teksturë travertini natyral me nuanca bezhë-kafe. Dizajn klasik i përhershëm.',
    image: 'panel_travertine.png',
    features: ['Teksturë travertini', 'Dizajn klasik', 'Montim i shpejtë']
  },

  // ═══════════════════════════════════════════════
  // Category: Aksesorë (Accessories - Mesh & Membrane)
  // ═══════════════════════════════════════════════
  {
    id: 'protek-foil-membrane',
    name: 'PROTEK Foil Membrane',
    brand: 'PROTEK',
    category: 'aksesore',
    weight: 'Roll',
    desc: 'Membranë/foli çatie e cilësisë së lartë, ujë-rezistente dhe avull-depërtuese (frymëmarrëse).',
    image: 'protek_foil.png',
    features: ['High Quality', 'Ujë-rezistente', 'Frymëmarrëse']
  },
  {
    id: 'protek-glass-mesh',
    name: 'PROTEK Glass Fiber Mesh',
    brand: 'PROTEK',
    category: 'aksesore',
    weight: '50m x 1m',
    desc: 'Rrjetë fasade me fibra qelqi, rezistente ndaj alkaleve. Pesha: 145 g/m². Për përforcim të fasadave termike.',
    image: 'protek_mesh.png',
    features: ['145 g/m²', 'Alkali-rezistente', '50m x 1m']
  }
];

let currentCategory = 'all';
let searchQuery = '';

// DOM Elements
const productGrid = document.getElementById('product-grid');
const searchInput = document.getElementById('search-input');
const filterBtns = document.querySelectorAll('.filter-btn');
const modalOverlay = document.getElementById('modal-overlay');
const closeBtn = document.getElementById('modal-close');
const modalBody = document.getElementById('modal-body');

// Render Products
function renderProducts() {
  productGrid.innerHTML = '';
  
  const filtered = products.filter(product => {
    const matchesCategory = currentCategory === 'all' || product.category === currentCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          product.brand.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          product.desc.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  if (filtered.length === 0) {
    productGrid.innerHTML = `
      <div class="no-results">
        <svg viewBox="0 0 24 24" width="48" height="48">
          <path d="M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/>
        </svg>
        <h3>Nuk u gjet asnjë produkt</h3>
        <p>Provo të kërkosh me terma të tjerë ose ndrysho kategorinë.</p>
      </div>
    `;
    return;
  }

  filtered.forEach(product => {
    const card = document.createElement('div');
    card.className = 'product-card';
    
    const mediaHTML = `
      <img src="${imageData[product.image] ? imageData[product.image] : 'assets/' + product.image}" alt="${product.name}" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
      <div class="product-fallback" style="display:none; align-items:center; justify-content:center; width:100%; height:100%; background:linear-gradient(135deg, #1e293b 0%, #334155 100%);">
        <span style="color:#f59e0b; font-weight:800; font-size:1.1rem; text-transform:uppercase; text-align:center; padding:1rem;">${product.brand}<br><span style="color:#e2e8f0; font-weight:400; font-size:0.85rem;">${product.name}</span></span>
      </div>`;

    const specsHTML = product.features ? product.features.map(f => `<span class="spec-tag">${f}</span>`).join('') : '';

    card.innerHTML = `
      <div class="product-image-container">
        ${mediaHTML}
        <span class="product-badge">${product.weight}</span>
      </div>
      <div class="product-info">
        <div class="product-brand">${product.brand}</div>
        <h3 class="product-title">${product.name}</h3>
        <p class="product-desc">${product.desc}</p>
        <div class="product-specs">
          ${specsHTML}
        </div>
        <button class="product-action" data-id="${product.id}">
          <svg viewBox="0 0 24 24">
            <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/>
          </svg>
          Kërko Çmimin
        </button>
      </div>
    `;

    productGrid.appendChild(card);
  });

  // Attach inquiry event listeners
  document.querySelectorAll('.product-action').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const prodId = btn.getAttribute('data-id');
      openQuoteModal(prodId);
    });
  });
}

// Modal handling — shows ONLY contact phone number
// Modal handling — shows ONLY contact phone number
function openQuoteModal(prodId) {
  // Simple modal with only contact info and close button
  modalBody.innerHTML = `
    <div style="text-align:center; padding:1rem;">
      <h3 style="font-size:1.1rem; color:#4b5563; font-weight:700; margin-bottom:0.75rem; text-transform:uppercase;">Kontakt</h3>
      <a href="tel:049622654" style="display:flex; align-items:center; justify-content:center; gap:0.75rem; background-color:#f59e0b; color:#000000; font-size:1.6rem; font-weight:850; padding:1.25rem; border-radius:4px; text-decoration:none; margin-bottom:1.5rem; border:1px solid #d97706; transition:0.2s;">
        <svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor"><path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/></svg>
        049622654
      </a>
      <button class="submit-btn" id="modal-success-close" style="background:#1a1e26; color:#fff; font-weight:700;">MBYLL</button>
    </div>
  `;
  document.getElementById('modal-success-close').addEventListener('click', closeQuoteModal);
  modalOverlay.classList.add('active');
  document.body.style.overflow = 'hidden';
}
  // Find product (optional if you need product data)
  const product = products.find(p => p.id === prodId);
  if (!product) return;

  modalBody.innerHTML = `
    <div style="text-align:center; padding:1rem;">
      <h3 style="font-size:1.1rem; color:#4b5563; font-weight:700; margin-bottom:0.75rem; text-transform:uppercase;">Kontakt</h3>
      <a href="tel:049622654" style="display:flex; align-items:center; justify-content:center; gap:0.75rem; background-color:#f59e0b; color:#000000; font-size:1.6rem; font-weight:850; padding:1.25rem; border-radius:4px; text-decoration:none; margin-bottom:1.5rem; border:1px solid #d97706; transition:0.2s;">
        <svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor"><path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/></svg>
        049622654
      </a>
      <button class="submit-btn" id="modal-success-close" style="background:#1a1e26; color:#fff; font-weight:700;">MBYLL</button>
    </div>`;
  document.getElementById('modal-success-close').addEventListener('click', closeQuoteModal);
  modalOverlay.classList.add('active');
  document.body.style.overflow = 'hidden';
}
  const product = products.find(p => p.id === prodId);
  if (!product) return;

  modalBody.innerHTML = `
    <div style="text-align:center; padding:1rem;">
      <h3 style="font-size:1.1rem; color:#4b5563; font-weight:700; margin-bottom:0.75rem; text-transform:uppercase;">Kontakt</h3>
      <a href="tel:049622654" style="display:flex; align-items:center; justify-content:center; gap:0.75rem; background-color:#f59e0b; color:#000000; font-size:1.6rem; font-weight:850; padding:1.25rem; border-radius:4px; text-decoration:none; margin-bottom:1.5rem; border:1px solid #d97706; transition:0.2s;">
        <svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor">
          <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/>
        </svg>
        049622654
      </a>
      <button class="submit-btn" id="modal-success-close" style="background:#1a1e26; color:#fff; font-weight:700;">MBYLL</button>
    </div>
  `;

  const product = products.find(p => p.id === prodId);
  if (!product) return;

  modalBody.innerHTML = `
    <div style="text-align:center; padding:1rem;">
      <h3 style="font-size:1.1rem; color:#4b5563; font-weight:700; margin-bottom:0.75rem; text-transform:uppercase;">Kontakt</h3>
      <a href="tel:049622654" style="display:flex; align-items:center; justify-content:center; gap:0.75rem; background-color:#f59e0b; color:#000000; font-size:1.6rem; font-weight:850; padding:1.25rem; border-radius:4px; text-decoration:none; margin-bottom:1.5rem; border:1px solid #d97706; transition:0.2s;">
        <svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor">
          <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/>
        </svg>
        049622654
      </a>
      <button class="submit-btn" id="modal-success-close" style="background:#1a1e26; color:#fff; font-weight:700;">MBYLL</button>
    </div>`;

  document.getElementById('modal-success-close').addEventListener('click', closeQuoteModal);
  modalOverlay.classList.add('active');
  document.body.style.overflow = 'hidden';
}
  const product = products.find(p => p.id === prodId);
  if (!product) return;

  const mediaHTML = `
      <img src="${imageData[product.image] ? imageData[product.image] : 'assets/' + product.image}" alt="${product.name}" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
      <div class="product-fallback" style="display:none; align-items:center; justify-content:center; width:100%; height:100%; background:linear-gradient(135deg, #1e293b 0%, #334155 100%);">
        <span style="color:#f59e0b; font-weight:800; font-size:1.1rem; text-transform:uppercase; text-align:center; padding:1rem;">${product.brand}<br><span style="color:#e2e8f0; font-weight:400; font-size:0.85rem;">${product.name}</span></span>
      </div>`;

  modalBody.innerHTML = `
    <div class="modal-product-summary" style="margin-bottom: 2rem;">
      ${mediaHTML}
      <div class="modal-product-details">
        <h4>${product.name}</h4>
        <p>Prodhuesi: <strong>${product.brand}</strong> | Pesha/Pako: ${product.weight}</p>
      </div>
    </div>
    
    <div style="text-align: center; padding: 1rem 0;">
      <h3 style="font-size: 1.1rem; color: #4b5563; font-weight: 700; margin-bottom: 0.75rem; text-transform: uppercase;">Kontakt</h3>
      
      <a href="tel:049622654" style="display: flex; align-items: center; justify-content: center; gap: 0.75rem; background-color: #f59e0b; color: #000000; font-size: 1.6rem; font-weight: 850; padding: 1.25rem; border-radius: 4px; text-decoration: none; margin-bottom: 1.5rem; border: 1px solid #d97706; transition: 0.2s;">
        <svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor">
          <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/>
        </svg>
        049622654
      </a>
      
      <button class="submit-btn" id="modal-success-close" style="background:#1a1e26; color:#fff; font-weight:700;">MBYLL</button>
    </div>
  `;

  document.getElementById('modal-success-close').addEventListener('click', closeQuoteModal);

  modalOverlay.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeQuoteModal() {
  modalOverlay.classList.remove('active');
  document.body.style.overflow = '';
}

// Map Initialization (Leaflet.js)
function initMap() {
  const cordsPodujeve = [42.913821213448216, 21.190745230686847];
  const cordsPrishtine = [42.6886946, 21.1204615];
  
  const map = L.map('map', {
    scrollWheelZoom: false
  }).setView([42.8012, 21.1556], 10);

  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
  }).addTo(map);

  const markerIcon = L.divIcon({
    html: `
      <div style="background-color: #f59e0b; width: 20px; height: 20px; border-radius: 50%; border: 3px solid #ffffff; box-shadow: 0 2px 5px rgba(0,0,0,0.3); position: relative;">
        <div style="width: 6px; height: 6px; background-color: #1a1e26; border-radius: 50%; position: absolute; top: 4px; left: 4px;"></div>
      </div>
    `,
    className: 'custom-map-marker',
    iconSize: [20, 20],
    iconAnchor: [10, 10]
  });

  // Marker 1: Podujevë
  const marker1 = L.marker(cordsPodujeve, { icon: markerIcon }).addTo(map);
  marker1.bindPopup(`
    <div style="font-family: 'Inter', sans-serif; font-size: 13px; color: #111827; padding: 2px;">
      <strong style="font-weight: 800; display: block; margin-bottom: 3px; color: #f59e0b; font-size:13px; text-transform:uppercase;">ORACA GROUP - Depoja 1</strong>
      <p style="margin: 0; color: #4b5563;">Podujevë<br>Telefon: <strong>049622654</strong></p>
    </div>
  `);

  // Marker 2: Prishtinë
  const marker2 = L.marker(cordsPrishtine, { icon: markerIcon }).addTo(map);
  marker2.bindPopup(`
    <div style="font-family: 'Inter', sans-serif; font-size: 13px; color: #111827; padding: 2px;">
      <strong style="font-weight: 800; display: block; margin-bottom: 3px; color: #f59e0b; font-size:13px; text-transform:uppercase;">ORACA GROUP - Depoja 2</strong>
      <p style="margin: 0; color: #4b5563;">Prishtinë<br>Telefon: <strong>049622654</strong></p>
    </div>
  `);

  marker1.openPopup();
}

// Event Listeners
searchInput.addEventListener('input', (e) => {
  searchQuery = e.target.value;
  renderProducts();
});

filterBtns.forEach(btn => {
  btn.addEventListener('click', (e) => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    currentCategory = btn.getAttribute('data-category');
    renderProducts();
  });
});

closeBtn.addEventListener('click', closeQuoteModal);
modalOverlay.addEventListener('click', (e) => {
  if (e.target === modalOverlay) closeQuoteModal();
});

// Run on page load
document.addEventListener('DOMContentLoaded', () => {
  renderProducts();
  initMap();
});
