// ===== DATA =====
const regionsData = [
    {
        id: 'south-america',
        name: 'Janubiy Amerika Xalqlari',
        icon: '🌎',
        peoples: [
            { id: 'kechua', name: 'Kechua xalqi', emoji: '🏔️' },
            { id: 'aymara', name: 'Aymara xalqi', emoji: '🦙' },
            { id: 'mapuche', name: 'Mapuche xalqi', emoji: '🌿' },
            { id: 'guarani', name: 'Guarani xalqi', emoji: '🌳' },
            { id: 'yanomami', name: 'Yanomami xalqi', emoji: '🌴' },
            { id: 'shipibo', name: 'Shipibo xalqi', emoji: '🎨' },
            { id: 'ashaninka', name: 'Ashaninka xalqi', emoji: '🏹' }
        ]
    },
    {
        id: 'north-america',
        name: 'Shimoliy Amerika Xalqlari',
        icon: '🌎',
        peoples: [
            { id: 'apache', name: 'Apache xalqi', emoji: '🐎' },
            { id: 'cherokee', name: 'Cherokee xalqi', emoji: '🦅' },
            { id: 'iroquois', name: 'Iroquois xalqi', emoji: '🏕️' },
            { id: 'inuit', name: 'Inuit xalqi', emoji: '❄️' },
            { id: 'blackfoot', name: 'Blackfoot xalqi', emoji: '🦬' },
            { id: 'haida', name: 'Haida xalqi', emoji: '🎭' }
        ]
    },
    {
        id: 'south-africa',
        name: 'Janubiy Afrika Xalqlari',
        icon: '🌍',
        peoples: [
            { id: 'zulu', name: 'Zulu xalqi', emoji: '🛡️' },
            { id: 'xhosa', name: 'Xhosa xalqi', emoji: '🏛️' },
            { id: 'san', name: 'San xalqi', emoji: '🏜️' },
            { id: 'ndebele', name: 'Ndebele xalqi', emoji: '🎨' },
            { id: 'tswana', name: 'Tswana xalqi', emoji: '☀️' },
            { id: 'venda', name: 'Venda xalqi', emoji: '🥁' }
        ]
    },
    {
        id: 'east-africa',
        name: 'Sharqiy Afrika Xalqlari',
        icon: '🌍',
        peoples: [
            { id: 'maasai', name: 'Maasai xalqi', emoji: '🦁' },
            { id: 'oromo', name: 'Oromo xalqi', emoji: '⭐' },
            { id: 'amhara', name: 'Amhara xalqi', emoji: '📜' },
            { id: 'somali', name: 'Somali xalqi', emoji: '🐪' },
            { id: 'afar', name: 'Afar xalqi', emoji: '🌋' }
        ]
    },
    {
        id: 'central-africa',
        name: 'Markaziy Afrika Xalqlari',
        icon: '🌍',
        peoples: [
            { id: 'bakongo', name: 'Bakongo xalqi', emoji: '🌊' },
            { id: 'fang', name: 'Fang xalqi', emoji: '🗿' },
            { id: 'mongo', name: 'Mongo xalqi', emoji: '🌿' },
            { id: 'luba', name: 'Luba xalqi', emoji: '👑' },
            { id: 'mbundu', name: 'Mbundu xalqi', emoji: '🎵' },
            { id: 'berber', name: 'Berber xalqi', emoji: '🏜️' }
        ]
    },
    {
        id: 'central-asia',
        name: 'Markaziy Osiyo Xalqlari',
        icon: '🌏',
        peoples: [
            { id: 'qozoq', name: 'Qozoq xalqi', emoji: '🦅' },
            { id: 'uzbek', name: "O'zbek xalqi", emoji: '🕌' },
            { id: 'qirgiz', name: "Qirg'iz xalqi", emoji: '⛰️' },
            { id: 'turkman', name: 'Turkman xalqi', emoji: '🐎' }
        ]
    },
    {
        id: 'north-asia',
        name: 'Shimoliy Osiyo Xalqlari',
        icon: '🌏',
        peoples: [
            { id: 'yakut', name: 'Yakut (Sakha) xalqi', emoji: '🦌' },
            { id: 'evenki', name: 'Evenki xalqi', emoji: '🌲' }
        ]
    },
    {
        id: 'southeast-asia',
        name: 'Janubi-sharqiy Osiyo Xalqlari',
        icon: '🌏',
        peoples: [
            { id: 'tay', name: 'Tay xalqi', emoji: '🛕' },
            { id: 'vyetnam', name: 'Vyetnam xalqi', emoji: '🎋' },
            { id: 'malay', name: 'Malay xalqi', emoji: '🌺' }
        ]
    },
    {
        id: 'oceania',
        name: 'Avstraliya va Okeaniya Xalqlari',
        icon: '🌏',
        peoples: [
            { id: 'aborigen', name: 'Aborigen xalqi', emoji: '🪃' },
            { id: 'maori', name: 'Maori xalqi', emoji: '🗿' },
            { id: 'samoa', name: 'Samoa xalqi', emoji: '🌊' },
            { id: 'tonga', name: 'Tonga xalqi', emoji: '🐚' },
            { id: 'fiji', name: 'Fiji xalqi', emoji: '🌴' },
            { id: 'papua', name: 'Papua xalqi', emoji: '🦜' },
            { id: 'gawaii', name: 'Gawaii xalqi', emoji: '🌺' }
        ]
    }
];

// Content is loaded from external data-*.js files via window.PEOPLES_CONTENT
// Each entry is an array of [sectionTitle, sectionText] pairs
// Build peoplesContent lookup from regionsData + PEOPLES_CONTENT
const peoplesContent = {};
regionsData.forEach(region => {
    region.peoples.forEach(people => {
        const raw = (window.PEOPLES_CONTENT || {})[people.id];
        let html = '';
        if (raw && raw.length) {
            html = raw.map(s => {
                const title = s[0];
                const text = s[1].replace(/\n/g, '</p><p>');
                return `<h3 class="modal-section-title">${title}</h3><p>${text}</p>`;
            }).join('');
        } else {
            html = `<p class="modal-placeholder">${people.name} haqida batafsil ma'lumotlar tez orada qo'shiladi.</p>`;
        }
        peoplesContent[people.id] = { region: region.name, content: html };
    });
});

// ===== DOM ELEMENTS =====
const header = document.getElementById('header');
const nav = document.getElementById('nav');
const menuToggle = document.getElementById('menuToggle');
const regionNavContainer = document.getElementById('regionNav');
const peoplesGrid = document.getElementById('peoplesGrid');
const modalOverlay = document.getElementById('modalOverlay');
const modal = document.getElementById('modal');
const modalClose = document.getElementById('modalClose');
const modalRegion = document.getElementById('modalRegion');
const modalTitle = document.getElementById('modalTitle');
const modalBody = document.getElementById('modalBody');
const heroParticles = document.getElementById('heroParticles');

// ===== STATE =====
let activeRegion = 'all';

// ===== INIT =====
document.addEventListener('DOMContentLoaded', () => {
    createParticles();
    buildRegionNav();
    renderPeoples('all');
    setupScrollEffects();
    setupEventListeners();
});

// ===== PARTICLES =====
function createParticles() {
    const count = 30;
    for (let i = 0; i < count; i++) {
        const particle = document.createElement('div');
        particle.classList.add('particle');
        particle.style.left = Math.random() * 100 + '%';
        particle.style.animationDuration = (8 + Math.random() * 12) + 's';
        particle.style.animationDelay = Math.random() * 10 + 's';
        particle.style.width = (1 + Math.random() * 2) + 'px';
        particle.style.height = particle.style.width;
        heroParticles.appendChild(particle);
    }
}

// ===== REGION NAV =====
function buildRegionNav() {
    // "All" pill
    const allPill = document.createElement('button');
    allPill.className = 'region-pill active';
    allPill.textContent = 'Barchasi';
    allPill.dataset.region = 'all';
    allPill.addEventListener('click', () => handleRegionFilter('all'));
    regionNavContainer.appendChild(allPill);

    regionsData.forEach(region => {
        const pill = document.createElement('button');
        pill.className = 'region-pill';
        pill.textContent = region.name.replace(' Xalqlari', '');
        pill.dataset.region = region.id;
        pill.addEventListener('click', () => handleRegionFilter(region.id));
        regionNavContainer.appendChild(pill);
    });
}

function handleRegionFilter(regionId) {
    activeRegion = regionId;

    // Update pills
    document.querySelectorAll('.region-pill').forEach(pill => {
        pill.classList.toggle('active', pill.dataset.region === regionId);
    });

    // Re-render with animation
    renderPeoples(regionId);
}

// ===== RENDER PEOPLES =====
function renderPeoples(filterRegion) {
    peoplesGrid.innerHTML = '';

    const regionsToShow = filterRegion === 'all'
        ? regionsData
        : regionsData.filter(r => r.id === filterRegion);

    regionsToShow.forEach((region, rIndex) => {
        // Region group header
        const groupHeader = document.createElement('div');
        groupHeader.className = 'region-group';
        groupHeader.innerHTML = `
            <span class="region-group-icon">${region.icon}</span>
            <div class="region-group-info">
                <div class="region-group-name">${region.name}</div>
                <div class="region-group-count">${region.peoples.length} xalq</div>
            </div>
        `;
        peoplesGrid.appendChild(groupHeader);

        // People cards
        region.peoples.forEach((people, pIndex) => {
            const card = document.createElement('div');
            card.className = 'people-card reveal';
            card.style.transitionDelay = `${pIndex * 0.07}s`;
            card.innerHTML = `
                <span class="people-card-emoji">${people.emoji}</span>
                <div class="people-card-name">${people.name}</div>
                <div class="people-card-region">${region.icon} ${region.name.replace(' Xalqlari', '')}</div>
                <div class="people-card-arrow">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
                </div>
            `;
            card.addEventListener('click', () => openModal(people, region));
            peoplesGrid.appendChild(card);
        });
    });

    // Trigger reveal animation
    requestAnimationFrame(() => {
        document.querySelectorAll('.people-card.reveal').forEach((card, i) => {
            setTimeout(() => card.classList.add('visible'), i * 50);
        });
    });
}

// ===== MODAL =====
function openModal(people, region) {
    const data = peoplesContent[people.id];
    modalRegion.textContent = data.region;
    modalTitle.textContent = `${people.emoji} ${people.name}`;
    modalBody.innerHTML = data.content;

    modalOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    modalOverlay.classList.remove('active');
    document.body.style.overflow = '';
}

// ===== SCROLL EFFECTS =====
function setupScrollEffects() {
    // Header scroll effect
    let lastScroll = 0;
    window.addEventListener('scroll', () => {
        const scrollY = window.scrollY;
        header.classList.toggle('scrolled', scrollY > 80);
        lastScroll = scrollY;
    }, { passive: true });

    // Intersection Observer for reveal animations
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

    // Observe stat cards
    document.querySelectorAll('.stat-card').forEach(el => observer.observe(el));
}

// ===== EVENT LISTENERS =====
function setupEventListeners() {
    // Mobile menu
    menuToggle.addEventListener('click', () => {
        menuToggle.classList.toggle('active');
        nav.classList.toggle('active');
    });

    // Close mobile menu on link click
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            menuToggle.classList.remove('active');
            nav.classList.remove('active');
        });
    });

    // Modal close
    modalClose.addEventListener('click', closeModal);
    modalOverlay.addEventListener('click', (e) => {
        if (e.target === modalOverlay) closeModal();
    });
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeModal();
    });

    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', (e) => {
            e.preventDefault();
            const target = document.querySelector(anchor.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });

    // Animate stat numbers on scroll
    const statsSection = document.querySelector('.about-stats');
    if (statsSection) {
        const statsObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    animateNumbers();
                    statsObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });
        statsObserver.observe(statsSection);
    }
}

// ===== ANIMATE NUMBERS =====
function animateNumbers() {
    const statElements = [
        { el: document.getElementById('statRegions'), target: 9 },
        { el: document.getElementById('statPeoples'), target: 46 },
        { el: document.getElementById('statContinents'), target: 5 }
    ];

    statElements.forEach(stat => {
        let current = 0;
        const increment = stat.target / 40;
        const timer = setInterval(() => {
            current += increment;
            if (current >= stat.target) {
                current = stat.target;
                clearInterval(timer);
            }
            stat.el.textContent = Math.round(current);
        }, 30);
    });
}
