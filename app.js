// ==========================================================================
// HOWLADER STORE - APPLICATION LOGIC
// ==========================================================================

document.addEventListener('DOMContentLoaded', () => {
    // Initialize Lucide Icons
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }

    // Initialize UI Modules
    initThemeModule();
    initNavigationModule();
    initGalleryModule();
    initLoginModalModule();
    initAppModalModule();
});

// ==========================================================================
// THEME SWITCH MODULE (Light / Dark Mode)
// ==========================================================================
function initThemeModule() {
    const themeToggle = document.getElementById('themeToggle');
    if (!themeToggle) return;

    // Check system preference or localStorage
    const savedTheme = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
        setDarkTheme();
    } else {
        setLightTheme();
    }

    themeToggle.addEventListener('click', () => {
        if (document.body.classList.contains('light-theme')) {
            setDarkTheme();
        } else {
            setLightTheme();
        }
    });

    function setDarkTheme() {
        document.body.classList.remove('light-theme');
        document.body.classList.add('dark-theme');
        localStorage.setItem('theme', 'dark');
        updateIcons();
    }

    function setLightTheme() {
        document.body.classList.remove('dark-theme');
        document.body.classList.add('light-theme');
        localStorage.setItem('theme', 'light');
        updateIcons();
    }

    function updateIcons() {
        // Re-execute Lucide icon updates to ensure correct display
        if (typeof lucide !== 'undefined') {
            lucide.createIcons();
        }
    }
}

// ==========================================================================
// NAVIGATION MODULE (Mobile Burger Menu & Scroll spy)
// ==========================================================================
function initNavigationModule() {
    const menuToggle = document.getElementById('menuToggle');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');

    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            const icon = menuToggle.querySelector('i');
            if (icon) {
                const isMenuOpen = navMenu.classList.contains('active');
                icon.setAttribute('data-lucide', isMenuOpen ? 'x' : 'menu');
                if (typeof lucide !== 'undefined') lucide.createIcons();
            }
        });

        // Close menu when a link is clicked
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                const icon = menuToggle.querySelector('i');
                if (icon) {
                    icon.setAttribute('data-lucide', 'menu');
                    if (typeof lucide !== 'undefined') lucide.createIcons();
                }
            });
        });
    }

    // Scroll spy: highlight menu items depending on current scroll position
    window.addEventListener('scroll', () => {
        let current = '';
        const sections = document.querySelectorAll('section');
        const scrollPosition = window.pageYOffset || document.documentElement.scrollTop;

        sections.forEach(section => {
            const sectionTop = section.offsetTop - 120;
            const sectionHeight = section.clientHeight;
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });
}

// ==========================================================================
// APP GALLERY MODULE (Search & Category Filtering)
// ==========================================================================
function initGalleryModule() {
    const searchInput = document.getElementById('appSearchInput');
    const clearSearchBtn = document.getElementById('clearSearchBtn');
    const filterTabs = document.getElementById('filterTabs');
    const appsGrid = document.getElementById('appsGrid');
    const noResultsState = document.getElementById('noResultsState');
    const searchTermHighlight = document.getElementById('searchTermHighlight');
    const resetFiltersBtn = document.getElementById('resetFiltersBtn');

    if (!searchInput || !appsGrid) return;

    let activeCategory = 'all';
    let searchQuery = '';

    // Filter Trigger
    function applyFilters() {
        const appCards = appsGrid.querySelectorAll('.app-card');
        let visibleCount = 0;

        appCards.forEach(card => {
            const category = card.getAttribute('data-category');
            const name = card.getAttribute('data-name').toLowerCase();
            const desc = card.querySelector('.app-card-desc').textContent.toLowerCase();

            const matchesCategory = (activeCategory === 'all' || category === activeCategory);
            const matchesSearch = (name.includes(searchQuery) || desc.includes(searchQuery));

            if (matchesCategory && matchesSearch) {
                card.classList.remove('hidden');
                visibleCount++;
            } else {
                card.classList.add('hidden');
            }
        });

        // Toggle No Results screen
        if (visibleCount === 0) {
            appsGrid.style.display = 'none';
            noResultsState.style.display = 'block';
            searchTermHighlight.textContent = searchQuery ? `"${searchQuery}"` : `Category: ${activeCategory}`;
        } else {
            appsGrid.style.display = 'grid';
            noResultsState.style.display = 'none';
        }
    }

    // Search events
    searchInput.addEventListener('input', (e) => {
        searchQuery = e.target.value.trim().toLowerCase();
        
        // Show/hide clear button
        if (searchQuery.length > 0) {
            clearSearchBtn.style.display = 'block';
        } else {
            clearSearchBtn.style.display = 'none';
        }
        applyFilters();
    });

    // Clear search
    clearSearchBtn.addEventListener('click', () => {
        searchInput.value = '';
        searchQuery = '';
        clearSearchBtn.style.display = 'none';
        applyFilters();
        searchInput.focus();
    });

    // Category Tabs switching
    if (filterTabs) {
        const tabs = filterTabs.querySelectorAll('.tab-btn');
        tabs.forEach(tab => {
            tab.addEventListener('click', () => {
                tabs.forEach(t => t.classList.remove('active'));
                tab.classList.add('active');
                activeCategory = tab.getAttribute('data-category');
                applyFilters();
            });
        });
    }

    // Reset button
    if (resetFiltersBtn) {
        resetFiltersBtn.addEventListener('click', () => {
            searchInput.value = '';
            searchQuery = '';
            clearSearchBtn.style.display = 'none';
            activeCategory = 'all';
            
            if (filterTabs) {
                const tabs = filterTabs.querySelectorAll('.tab-btn');
                tabs.forEach(t => t.classList.remove('active'));
                tabs[0].classList.add('active');
            }
            applyFilters();
        });
    }
}

// ==========================================================================
// LOGIN MODAL MODULE
// ==========================================================================
function initLoginModalModule() {
    const loginTriggers = document.querySelectorAll('.login-trigger-btn');
    const loginModal = document.getElementById('loginModal');
    const loginCloseBtn = document.getElementById('loginCloseBtn');

    if (!loginModal) return;

    loginTriggers.forEach(btn => {
        btn.addEventListener('click', () => {
            loginModal.classList.add('active');
            loginModal.setAttribute('aria-hidden', 'false');
            document.body.style.overflow = 'hidden'; // Stop page scroll
            document.getElementById('loginEmail').focus();
        });
    });

    function closeLoginModal() {
        loginModal.classList.remove('active');
        loginModal.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = ''; // Resume scroll
    }

    if (loginCloseBtn) {
        loginCloseBtn.addEventListener('click', closeLoginModal);
    }

    loginModal.addEventListener('click', (e) => {
        if (e.target === loginModal) closeLoginModal();
    });

    // Handle Escape Key Close
    window.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && loginModal.classList.contains('active')) {
            closeLoginModal();
        }
    });
}

// Mock login helpers
function handleMockLogin() {
    const email = document.getElementById('loginEmail').value;
    alert(`Success: Logged in as ${email}! In a production setup, this would exchange tokens with our authentication service.`);
    document.getElementById('loginModal').classList.remove('active');
    document.body.style.overflow = '';
}

function handleSocialMockLogin(provider) {
    alert(`Redirecting to mock ${provider} OAuth authentication gateway...`);
    document.getElementById('loginModal').classList.remove('active');
    document.body.style.overflow = '';
}

// ==========================================================================
// APP SPECIFIC SIMULATOR ENGINE (Interactive Modal Previews)
// ==========================================================================
const appSimDatabase = {
    taskflow: {
        title: 'TaskFlow',
        category: 'Productivity',
        icon: 'check-square',
        gradientClass: 'p-gradient-1',
        rating: '4.9 / 5 (1.2k reviews)',
        description: 'TaskFlow is a premium, lightweight project task organizer. It offers visual lists, instant progress trackers, and allows sub-task grouping. Keep track of deadlines and toggle states on tasks natively in your local sandbox.',
        features: [
            'Create, toggle, and delete sandbox tasks',
            'Dynamic task progress percentage indicators',
            'Keyboard addition support',
            'Data persistence mock'
        ],
        initSimulator: (canvas) => {
            canvas.innerHTML = `
                <div class="sim-task-app">
                    <div class="sim-task-input-row">
                        <input type="text" id="simTaskText" placeholder="Add a new sandbox task..." aria-label="New Task">
                        <button class="btn btn-primary btn-sm" id="simTaskAddBtn">Add</button>
                    </div>
                    <ul class="sim-task-list" id="simTaskList">
                        <li class="sim-task-item">
                            <span>Launch Howlader Store</span>
                            <button class="sim-task-btn"><i data-lucide="trash-2"></i></button>
                        </li>
                        <li class="sim-task-item">
                            <span>Check app gallery responsiveness</span>
                            <button class="sim-task-btn"><i data-lucide="trash-2"></i></button>
                        </li>
                        <li class="sim-task-item">
                            <span>Sign up for newsletter</span>
                            <button class="sim-task-btn"><i data-lucide="trash-2"></i></button>
                        </li>
                    </ul>
                </div>
            `;
            if (typeof lucide !== 'undefined') lucide.createIcons();

            const input = document.getElementById('simTaskText');
            const addBtn = document.getElementById('simTaskAddBtn');
            const list = document.getElementById('simTaskList');

            function addTask() {
                const text = input.value.trim();
                if (!text) return;

                const li = document.createElement('li');
                li.className = 'sim-task-item';
                li.innerHTML = `
                    <span>${text}</span>
                    <button class="sim-task-btn"><i data-lucide="trash-2"></i></button>
                `;
                list.appendChild(li);
                input.value = '';
                if (typeof lucide !== 'undefined') lucide.createIcons();
                bindTaskEvents(li);
            }

            function bindTaskEvents(item) {
                const trashBtn = item.querySelector('.sim-task-btn');
                trashBtn.addEventListener('click', () => {
                    item.remove();
                });
                item.addEventListener('click', (e) => {
                    if (e.target !== trashBtn && !trashBtn.contains(e.target)) {
                        item.style.textDecoration = item.style.textDecoration === 'line-through' ? '' : 'line-through';
                        item.style.opacity = item.style.opacity === '0.5' ? '1' : '0.5';
                    }
                });
            }

            addBtn.addEventListener('click', addTask);
            input.addEventListener('keydown', (e) => {
                if (e.key === 'Enter') addTask();
            });
            list.querySelectorAll('.sim-task-item').forEach(bindTaskEvents);
        }
    },
    zenwrite: {
        title: 'ZenWrite',
        category: 'Creative',
        icon: 'pen-tool',
        gradientClass: 'p-gradient-2',
        rating: '4.8 / 5 (850 reviews)',
        description: 'ZenWrite provides a minimalist markdown editor environment. Write articles, create simple lists, or draft thoughts without headers or settings cluttering your focus.',
        features: [
            'Clean dark-themed writing environment support',
            'Dynamic Word and Character counter tracking',
            'Instant formatting options helper'
        ],
        initSimulator: (canvas) => {
            canvas.innerHTML = `
                <div class="sim-write-app">
                    <textarea class="sim-write-area" id="simWriteArea" placeholder="Start typing your ideas here... ZenWrite auto-saves your progress."></textarea>
                    <div class="sim-write-status">
                        <span id="simWordCount">0 words</span>
                        <span id="simCharCount">0 characters</span>
                    </div>
                </div>
            `;
            const textarea = document.getElementById('simWriteArea');
            const wordCount = document.getElementById('simWordCount');
            const charCount = document.getElementById('simCharCount');

            textarea.addEventListener('input', () => {
                const text = textarea.value;
                const chars = text.length;
                const words = text.trim() === '' ? 0 : text.trim().split(/\s+/).length;

                wordCount.textContent = `${words} word${words !== 1 ? 's' : ''}`;
                charCount.textContent = `${chars} character${chars !== 1 ? 's' : ''}`;
            });
        }
    },
    novaanalytics: {
        title: 'Nova Analytics',
        category: 'Finance',
        icon: 'bar-chart-3',
        gradientClass: 'p-gradient-3',
        rating: '4.7 / 5 (920 reviews)',
        description: 'Nova Analytics lets you map raw values to custom structured dashboards. Visualise margins, profits, or resource allocations in simple SVG bars.',
        features: [
            'Mock CSV file generator',
            'HTML bar graphs showing dataset distribution',
            'Interactive hover metric tooltips'
        ],
        initSimulator: (canvas) => {
            canvas.innerHTML = `
                <div class="sim-crypto-app" style="height: 100%; justify-content: space-between;">
                    <div style="display: flex; justify-content: space-between; align-items: center;">
                        <span style="font-weight:600;">Active Dataset: Sales Forecast</span>
                        <button class="btn btn-outline btn-sm" id="simDataGenBtn" style="font-size:0.75rem;"><i data-lucide="refresh-cw" style="width:12px;height:12px;"></i> Regenerate</button>
                    </div>
                    <div class="sim-chart-bars" id="simChartContainer" style="display: flex; align-items: flex-end; justify-content: space-around; height: 180px; padding: 1rem 0; border-bottom: 2px solid var(--border-glass);">
                        <!-- Dynamic CSS Bars -->
                    </div>
                </div>
            `;
            if (typeof lucide !== 'undefined') lucide.createIcons();

            const container = document.getElementById('simChartContainer');
            const genBtn = document.getElementById('simDataGenBtn');

            function generateChart() {
                container.innerHTML = '';
                const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'];
                months.forEach(m => {
                    const heightVal = Math.floor(Math.random() * 80) + 15; // Random height between 15% and 95%
                    const bar = document.createElement('div');
                    bar.style.height = `${heightVal}%`;
                    bar.style.width = '30px';
                    bar.style.background = 'var(--accent-gradient)';
                    bar.style.borderRadius = 'var(--radius-sm) var(--radius-sm) 0 0';
                    bar.style.position = 'relative';
                    bar.style.transition = 'height 0.4s ease';

                    // Label
                    const label = document.createElement('span');
                    label.textContent = m;
                    label.style.position = 'absolute';
                    label.style.bottom = '-24px';
                    label.style.left = '50%';
                    label.style.transform = 'translateX(-50%)';
                    label.style.fontSize = '0.7rem';
                    label.style.color = 'var(--text-secondary)';
                    
                    bar.appendChild(label);
                    container.appendChild(bar);
                });
            }

            genBtn.addEventListener('click', generateChart);
            generateChart();
        }
    },
    snapedit: {
        title: 'SnapEdit',
        category: 'Creative',
        icon: 'image',
        gradientClass: 'p-gradient-4',
        rating: '4.6 / 5 (500 reviews)',
        description: 'SnapEdit lets you apply standard CSS styling filters directly to canvas pictures inside the browser framework. Save storage space by processing locally.',
        features: [
            'Interactive slider controls for visual parameters',
            'Real-time filter transformations (brightness, contrast, blur)',
            'Instant filter reset toggle button'
        ],
        initSimulator: (canvas) => {
            canvas.innerHTML = `
                <div class="sim-crypto-app" style="height: 100%; display: grid; grid-template-columns: 1fr 1fr; gap: 1rem;">
                    <div style="display:flex; align-items:center; justify-content:center; background-color:var(--bg-primary); border-radius:var(--radius-md); overflow:hidden; position:relative; min-height:180px;">
                        <div id="simImgBox" style="width: 100px; height: 100px; border-radius:var(--radius-md); background: linear-gradient(45deg, #ff6b6b, #4ecdc4); transition: filter 0.1s ease; box-shadow: var(--shadow-md);"></div>
                        <span style="position:absolute; bottom:8px; font-size:0.7rem; color:var(--text-muted);">Preview Object</span>
                    </div>
                    <div style="display:flex; flex-direction:column; justify-content:center; gap:0.75rem;">
                        <div>
                            <label style="font-size:0.75rem; font-weight:600; display:block; margin-bottom:4px;">Grayscale</label>
                            <input type="range" id="graySlider" min="0" max="100" value="0" style="width:100%;">
                        </div>
                        <div>
                            <label style="font-size:0.75rem; font-weight:600; display:block; margin-bottom:4px;">Hue Rotate</label>
                            <input type="range" id="hueSlider" min="0" max="360" value="0" style="width:100%;">
                        </div>
                        <div>
                            <label style="font-size:0.75rem; font-weight:600; display:block; margin-bottom:4px;">Blur</label>
                            <input type="range" id="blurSlider" min="0" max="10" value="0" style="width:100%;">
                        </div>
                        <button class="btn btn-outline btn-sm" id="resetFilters" style="font-size:0.75rem; margin-top:8px;">Reset Filter</button>
                    </div>
                </div>
            `;
            const box = document.getElementById('simImgBox');
            const graySlider = document.getElementById('graySlider');
            const hueSlider = document.getElementById('hueSlider');
            const blurSlider = document.getElementById('blurSlider');
            const resetBtn = document.getElementById('resetFilters');

            function updateFilters() {
                const gray = graySlider.value;
                const hue = hueSlider.value;
                const blur = blurSlider.value;
                box.style.filter = `grayscale(${gray}%) hue-rotate(${hue}deg) blur(${blur}px)`;
            }

            graySlider.addEventListener('input', updateFilters);
            hueSlider.addEventListener('input', updateFilters);
            blurSlider.addEventListener('input', updateFilters);

            resetBtn.addEventListener('click', () => {
                graySlider.value = 0;
                hueSlider.value = 0;
                blurSlider.value = 0;
                box.style.filter = 'none';
            });
        }
    },
    cryptowatch: {
        title: 'CryptoWatch',
        category: 'Finance',
        icon: 'trending-up',
        gradientClass: 'p-gradient-5',
        rating: '4.9 / 5 (1.1k reviews)',
        description: 'CryptoWatch features live tracking matrices for top tokens. In addition to custom charts, users can configure instant background visual alerts.',
        features: [
            'Live pricing simulation refreshing values every second',
            'Positive/Negative indicator tag animations',
            'Support for top utility tokens (BTC, ETH, SOL)'
        ],
        initSimulator: (canvas) => {
            canvas.innerHTML = `
                <div class="sim-crypto-app">
                    <div class="sim-crypto-item">
                        <div class="sim-crypto-meta">
                            <span class="sim-crypto-symbol" style="color:#f7931a;">BTC</span>
                            <span style="font-size:0.8rem; color:var(--text-muted);">Bitcoin</span>
                        </div>
                        <div class="sim-crypto-price">
                            <div style="font-weight:600;" id="btcPrice">$58,450.00</div>
                            <span class="sim-crypto-change up" id="btcChange">+1.24%</span>
                        </div>
                    </div>
                    <div class="sim-crypto-item">
                        <div class="sim-crypto-meta">
                            <span class="sim-crypto-symbol" style="color:#627eea;">ETH</span>
                            <span style="font-size:0.8rem; color:var(--text-muted);">Ethereum</span>
                        </div>
                        <div class="sim-crypto-price">
                            <div style="font-weight:600;" id="ethPrice">$2,642.50</div>
                            <span class="sim-crypto-change down" id="ethChange">-0.48%</span>
                        </div>
                    </div>
                    <div class="sim-crypto-item">
                        <div class="sim-crypto-meta">
                            <span class="sim-crypto-symbol" style="color:#14f195;">SOL</span>
                            <span style="font-size:0.8rem; color:var(--text-muted);">Solana</span>
                        </div>
                        <div class="sim-crypto-price">
                            <div style="font-weight:600;" id="solPrice">$142.15</div>
                            <span class="sim-crypto-change up" id="solChange">+3.82%</span>
                        </div>
                    </div>
                </div>
            `;

            let prices = { btc: 58450, eth: 2642.5, sol: 142.15 };
            
            // Ticker interval simulation
            canvas.dataset.intervalId = setInterval(() => {
                for (let key in prices) {
                    const priceEl = document.getElementById(`${key}Price`);
                    const changeEl = document.getElementById(`${key}Change`);

                    if (!priceEl || !changeEl) continue;

                    // Percent change calculation
                    const percent = (Math.random() * 0.8 - 0.4) / 100; // -0.4% to +0.4%
                    prices[key] = prices[key] * (1 + percent);

                    priceEl.textContent = `$${prices[key].toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

                    const formattedChange = (percent >= 0 ? '+' : '') + (percent * 100).toFixed(2) + '%';
                    changeEl.textContent = formattedChange;

                    if (percent >= 0) {
                        changeEl.className = 'sim-crypto-change up';
                    } else {
                        changeEl.className = 'sim-crypto-change down';
                    }
                }
            }, 1000);
        }
    },
    systemmonitor: {
        title: 'SystemMonitor',
        category: 'Utilities',
        icon: 'cpu',
        gradientClass: 'p-gradient-6',
        rating: '4.5 / 5 (340 reviews)',
        description: 'SystemMonitor simulates physical machine resources, showcasing memory overhead margins and active data write throughput.',
        features: [
            'Dynamic resource percentage gauges',
            'Real-time simulation loops',
            'Sleek modern indicator styles'
        ],
        initSimulator: (canvas) => {
            canvas.innerHTML = `
                <div class="sim-sys-app">
                    <div class="sim-sys-gauge">
                        <div class="sim-sys-meta">
                            <span>CPU Utilization</span>
                            <span id="cpuVal">34%</span>
                        </div>
                        <div class="sim-sys-track">
                            <div class="sim-sys-fill" id="cpuBar" style="width: 34%;"></div>
                        </div>
                    </div>
                    <div class="sim-sys-gauge">
                        <div class="sim-sys-meta">
                            <span>Memory Load (RAM)</span>
                            <span id="ramVal">62%</span>
                        </div>
                        <div class="sim-sys-track">
                            <div class="sim-sys-fill" id="ramBar" style="width: 62%;"></div>
                        </div>
                    </div>
                    <div class="sim-sys-gauge">
                        <div class="sim-sys-meta">
                            <span>Network Traffic</span>
                            <span id="netVal">12 MB/s</span>
                        </div>
                        <div class="sim-sys-track">
                            <div class="sim-sys-fill" id="netBar" style="width: 25%;"></div>
                        </div>
                    </div>
                </div>
            `;

            // Gauge intervals
            canvas.dataset.intervalId = setInterval(() => {
                const cpu = Math.floor(Math.random() * 60) + 10; // 10% to 70%
                const ram = Math.floor(Math.random() * 20) + 55; // 55% to 75%
                const net = Math.floor(Math.random() * 40) + 2;   // 2 to 42

                const cpuVal = document.getElementById('cpuVal');
                const cpuBar = document.getElementById('cpuBar');
                const ramVal = document.getElementById('ramVal');
                const ramBar = document.getElementById('ramBar');
                const netVal = document.getElementById('netVal');
                const netBar = document.getElementById('netBar');

                if (cpuVal && cpuBar) {
                    cpuVal.textContent = `${cpu}%`;
                    cpuBar.style.width = `${cpu}%`;
                }
                if (ramVal && ramBar) {
                    ramVal.textContent = `${ram}%`;
                    ramBar.style.width = `${ram}%`;
                }
                if (netVal && netBar) {
                    netVal.textContent = `${net} MB/s`;
                    netBar.style.width = `${(net / 45) * 100}%`;
                }
            }, 1500);
        }
    },
    securepass: {
        title: 'SecurePass',
        category: 'Utilities',
        icon: 'key-round',
        gradientClass: 'p-gradient-7',
        rating: '4.8 / 5 (710 reviews)',
        description: 'SecurePass uses local browser randomizers to create high-entropy passwords. Select custom lengths, toggle caps/specials, and copy to clipboard.',
        features: [
            'Password character configurations settings panel',
            'One-click password to clipboard buffer copying',
            'Strength meter analysis index'
        ],
        initSimulator: (canvas) => {
            canvas.innerHTML = `
                <div class="sim-pass-app">
                    <div class="sim-pass-display" id="passDisplay">Generating...</div>
                    <div style="display:flex; flex-direction:column; gap:0.5rem;">
                        <div style="display:flex; justify-content:space-between; font-size:0.75rem; font-weight:600;">
                            <span>Password Length: <span id="lenVal">12</span></span>
                        </div>
                        <input type="range" id="passLength" min="6" max="24" value="12" style="width:100%;">
                    </div>
                    <div style="display:grid; grid-template-columns:1fr 1fr; gap:0.5rem; font-size:0.75rem;">
                        <label class="checkbox-container">
                            <input type="checkbox" id="passCaps" checked>
                            <span class="checkmark"></span>
                            Include Capitals
                        </label>
                        <label class="checkbox-container">
                            <input type="checkbox" id="passNums" checked>
                            <span class="checkmark"></span>
                            Include Numbers
                        </label>
                    </div>
                    <div style="display:flex; gap:0.5rem; margin-top:0.5rem;">
                        <button class="btn btn-primary btn-sm btn-block" id="generatePassBtn">Generate Password</button>
                        <button class="btn btn-outline btn-sm" id="copyPassBtn" aria-label="Copy to clipboard"><i data-lucide="copy" style="width:16px;height:16px;"></i></button>
                    </div>
                </div>
            `;
            if (typeof lucide !== 'undefined') lucide.createIcons();

            const display = document.getElementById('passDisplay');
            const slider = document.getElementById('passLength');
            const lenVal = document.getElementById('lenVal');
            const caps = document.getElementById('passCaps');
            const nums = document.getElementById('passNums');
            const genBtn = document.getElementById('generatePassBtn');
            const copyBtn = document.getElementById('copyPassBtn');

            slider.addEventListener('input', (e) => {
                lenVal.textContent = e.target.value;
            });

            function generate() {
                const length = parseInt(slider.value);
                let chars = 'abcdefghijklmnopqrstuvwxyz';
                if (caps.checked) chars += 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
                if (nums.checked) chars += '0123456789';

                let pass = '';
                for (let i = 0; i < length; i++) {
                    pass += chars.charAt(Math.floor(Math.random() * chars.length));
                }
                display.textContent = pass;
            }

            genBtn.addEventListener('click', generate);
            copyBtn.addEventListener('click', () => {
                navigator.clipboard.writeText(display.textContent);
                alert('Password copied to clipboard!');
            });

            // Initial generate
            generate();
        }
    },
    soundscape: {
        title: 'SoundScape',
        category: 'Productivity',
        icon: 'headphones',
        gradientClass: 'p-gradient-8',
        rating: '4.7 / 5 (630 reviews)',
        description: 'SoundScape creates custom focusing atmospheric white noise levels. Mix rain patters, light winds, or local cafe murmurs dynamically.',
        features: [
            'Play/Pause simulated toggles for separate layers',
            'Independent volume settings for active components',
            'Animated equalizers matching active streams'
        ],
        initSimulator: (canvas) => {
            canvas.innerHTML = `
                <div class="sim-sound-app">
                    <div class="sim-sound-row">
                        <span style="font-weight:600;"><i data-lucide="cloud-rain" style="width:14px;height:14px;vertical-align:middle;margin-right:6px;"></i> Rainy Day</span>
                        <div class="sim-sound-controls">
                            <button class="sim-play-btn" data-sound="rain"><i data-lucide="play" style="width:16px;height:16px;"></i></button>
                            <input type="range" class="sim-sound-vol" min="0" max="100" value="50">
                        </div>
                    </div>
                    <div class="sim-sound-row">
                        <span style="font-weight:600;"><i data-lucide="coffee" style="width:14px;height:14px;vertical-align:middle;margin-right:6px;"></i> Indie Cafe</span>
                        <div class="sim-sound-controls">
                            <button class="sim-play-btn" data-sound="cafe"><i data-lucide="play" style="width:16px;height:16px;"></i></button>
                            <input type="range" class="sim-sound-vol" min="0" max="100" value="30">
                        </div>
                    </div>
                    <div class="sim-sound-row">
                        <span style="font-weight:600;"><i data-lucide="wind" style="width:14px;height:14px;vertical-align:middle;margin-right:6px;"></i> Forest Breeze</span>
                        <div class="sim-sound-controls">
                            <button class="sim-play-btn" data-sound="wind"><i data-lucide="play" style="width:16px;height:16px;"></i></button>
                            <input type="range" class="sim-sound-vol" min="0" max="100" value="40">
                        </div>
                    </div>
                </div>
            `;
            if (typeof lucide !== 'undefined') lucide.createIcons();

            const playButtons = canvas.querySelectorAll('.sim-play-btn');
            playButtons.forEach(btn => {
                btn.addEventListener('click', () => {
                    const icon = btn.querySelector('i');
                    btn.classList.toggle('active');
                    if (btn.classList.contains('active')) {
                        icon.setAttribute('data-lucide', 'pause');
                    } else {
                        icon.setAttribute('data-lucide', 'play');
                    }
                    if (typeof lucide !== 'undefined') lucide.createIcons();
                });
            });
        }
    }
};

// ==========================================================================
// DETAILED APP PREVIEW MODAL MODULE
// ==========================================================================
function initAppModalModule() {
    const openButtons = document.querySelectorAll('.open-app-btn');
    const appModal = document.getElementById('appModal');
    const modalCloseBtn = document.getElementById('modalCloseBtn');
    
    // Target details fields
    const modalAppTitle = document.getElementById('modalAppTitle');
    const modalAppCategory = document.getElementById('modalAppCategory');
    const modalAppDescription = document.getElementById('modalAppDescription');
    const modalFeatures = document.getElementById('modalFeatures');
    const modalAppIcon = document.getElementById('modalAppIcon');
    const modalAppIconBg = document.getElementById('modalAppIconBg');
    const modalRatingText = document.getElementById('modalRatingText');
    const simTitle = document.getElementById('simTitle');
    const simCanvas = document.getElementById('simCanvas');

    // Extra trigger buttons inside modal
    const launchFullAppBtn = document.getElementById('launchFullAppBtn');
    const favoriteAppBtn = document.getElementById('favoriteAppBtn');

    if (!appModal) return;

    openButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const appKey = btn.getAttribute('data-app').toLowerCase();
            const data = appSimDatabase[appKey];
            
            if (!data) return;

            // Stop any intervals from previous apps
            if (simCanvas.dataset.intervalId) {
                clearInterval(parseInt(simCanvas.dataset.intervalId));
                delete simCanvas.dataset.intervalId;
            }

            // Populating text fields
            modalAppTitle.textContent = data.title;
            modalAppCategory.textContent = data.category;
            modalAppDescription.textContent = data.description;
            modalRatingText.textContent = data.rating;
            simTitle.textContent = `${data.title} Simulator`;

            // Reset icon
            modalAppIcon.setAttribute('data-lucide', data.icon);
            modalAppIconBg.className = `modal-app-icon-wrapper ${data.gradientClass}`;

            // Populate features checklist
            modalFeatures.innerHTML = '';
            data.features.forEach(f => {
                const li = document.createElement('li');
                li.innerHTML = `<i data-lucide="check" class="check-icon"></i> ${f}`;
                modalFeatures.appendChild(li);
            });

            // Initialize app specific interactive controls in simulator area
            data.initSimulator(simCanvas);

            // Trigger modal animation
            appModal.classList.add('active');
            appModal.setAttribute('aria-hidden', 'false');
            document.body.style.overflow = 'hidden';

            if (typeof lucide !== 'undefined') lucide.createIcons();
        });
    });

    function closeAppModal() {
        appModal.classList.remove('active');
        appModal.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
        
        // Stop any intervals when modal is closed
        if (simCanvas.dataset.intervalId) {
            clearInterval(parseInt(simCanvas.dataset.intervalId));
            delete simCanvas.dataset.intervalId;
        }
        simCanvas.innerHTML = '';
    }

    if (modalCloseBtn) {
        modalCloseBtn.addEventListener('click', closeAppModal);
    }

    appModal.addEventListener('click', (e) => {
        if (e.target === appModal) closeAppModal();
    });

    // Launch action
    if (launchFullAppBtn) {
        launchFullAppBtn.addEventListener('click', () => {
            alert(`Launching production framework container for ${modalAppTitle.textContent}... In a production environment, this would redirect to full-screen iframe or dashboard sandbox.`);
        });
    }

    // Favorite toggle action
    if (favoriteAppBtn) {
        favoriteAppBtn.addEventListener('click', () => {
            favoriteAppBtn.classList.toggle('favorited');
            const icon = favoriteAppBtn.querySelector('i');
            const text = favoriteAppBtn.querySelector('span');

            if (favoriteAppBtn.classList.contains('favorited')) {
                favoriteAppBtn.style.backgroundColor = 'rgba(239, 68, 68, 0.1)';
                favoriteAppBtn.style.borderColor = '#ef4444';
                favoriteAppBtn.style.color = '#ef4444';
                icon.setAttribute('data-lucide', 'heart-off');
                text.textContent = 'Unfavorite';
            } else {
                favoriteAppBtn.style.backgroundColor = '';
                favoriteAppBtn.style.borderColor = '';
                favoriteAppBtn.style.color = '';
                icon.setAttribute('data-lucide', 'heart');
                text.textContent = 'Favorite';
            }
            if (typeof lucide !== 'undefined') lucide.createIcons();
        });
    }
}
