// --- Header Navigation & Reveal Observer ---
const menuToggle = document.getElementById('menuToggle');
const siteNav = document.getElementById('siteNav');
const revealElements = document.querySelectorAll('.reveal');

menuToggle.addEventListener('click', () => {
  const isOpen = siteNav.classList.toggle('is-open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
});

siteNav.addEventListener('click', event => {
  if (event.target.matches('a')) {
    siteNav.classList.remove('is-open');
    menuToggle.setAttribute('aria-expanded', 'false');
  }
});

const observer = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

revealElements.forEach(element => observer.observe(element));


// --- Feature 1: Theme Switcher Customizer ---
const themeCycleBtn = document.getElementById('themeCycleBtn');
const themes = ['default', 'cyberpunk', 'nord', 'sunset'];
let currentThemeIndex = 0;

function applyTheme(themeName) {
  themes.forEach(t => {
    if (t !== 'default') document.body.classList.remove(`theme-${t}`);
  });
  
  if (themeName !== 'default') {
    document.body.classList.add(`theme-${themeName}`);
  }
  
  if (themeCycleBtn) {
    const capitalized = themeName.charAt(0).toUpperCase() + themeName.slice(1);
    themeCycleBtn.textContent = `Color Theme: ${capitalized}`;
  }
  
  localStorage.setItem('portfolio-theme', themeName);
}

const savedTheme = localStorage.getItem('portfolio-theme') || 'default';
currentThemeIndex = themes.indexOf(savedTheme);
if (currentThemeIndex === -1) currentThemeIndex = 0;
applyTheme(themes[currentThemeIndex]);

if (themeCycleBtn) {
  themeCycleBtn.addEventListener('click', () => {
    currentThemeIndex = (currentThemeIndex + 1) % themes.length;
    applyTheme(themes[currentThemeIndex]);
  });
}


// --- Feature 2: Bhopal Live Weather Status ---
function getWeatherEmoji(code) {
  if (code === 0) return '☀️ Clear';
  if ([1, 2, 3].includes(code)) return '🌤️ Partly Cloudy';
  if ([45, 48].includes(code)) return '🌫️ Foggy';
  if ([51, 53, 55, 56, 57].includes(code)) return '🌧️ Drizzle';
  if ([61, 63, 65, 66, 67].includes(code)) return '🌧️ Rain';
  if ([71, 73, 75, 77, 85, 86].includes(code)) return '🌨️ Snow';
  if ([80, 81, 82].includes(code)) return '🌧️ Showers';
  if ([95, 96, 99].includes(code)) return '⛈️ Thunderstorm';
  return '🌡️ Weather';
}

async function fetchLiveWeather() {
  const weatherEl = document.getElementById('liveWeather');
  if (!weatherEl) return;
  
  try {
    const res = await fetch('https://api.open-meteo.com/v1/forecast?latitude=23.2599&longitude=77.4126&current_weather=true');
    if (!res.ok) throw new Error('Weather API fetch failed');
    const data = await res.json();
    const temp = Math.round(data.current_weather.temperature);
    const code = data.current_weather.weathercode;
    const status = getWeatherEmoji(code);
    weatherEl.innerHTML = `<span class="live-badge"></span> Bhopal: ${temp}°C, ${status}`;
  } catch (err) {
    console.error('Weather load error:', err);
    weatherEl.innerHTML = `<span class="live-badge" style="background-color: #ff6b6b; box-shadow: 0 0 8px #ff6b6b;"></span> Bhopal: Active`;
  }
}


// --- Feature 3: GitHub Live Repositories Fetcher ---
async function fetchGithubRepos() {
  const gridEl = document.getElementById('githubGrid');
  if (!gridEl) return;
  
  try {
    const res = await fetch('https://api.github.com/users/sarthak806/repos?sort=updated');
    if (!res.ok) throw new Error('GitHub API rate limit or error');
    let repos = await res.json();
    
    // Filter out forks and restrict to top 6 repositories
    repos = repos.filter(repo => !repo.fork).slice(0, 6);
    
    if (repos.length === 0) {
      gridEl.innerHTML = `<p style="grid-column: 1/-1; text-align: center; color: var(--muted);">No public repositories found.</p>`;
      return;
    }
    
    gridEl.innerHTML = '';
    
    repos.forEach(repo => {
      const card = document.createElement('article');
      card.className = 'github-repo-card reveal';
      
      const langColors = {
        'JavaScript': '#f1e05a',
        'HTML': '#e34c26',
        'CSS': '#563d7c',
        'TypeScript': '#3178c6',
        'Vue': '#41b883',
        'Python': '#3572A5'
      };
      
      const langDotColor = langColors[repo.language] || 'var(--accent-3)';
      const descText = repo.description || 'No description provided. View code details on GitHub.';
      const starCount = repo.stargazers_count || 0;
      
      card.innerHTML = `
        <div class="github-repo-details">
          <div class="project-top">
            <span class="project-tag">GitHub Link</span>
            <span class="project-year">${new Date(repo.updated_at).getFullYear()}</span>
          </div>
          <h3>${repo.name}</h3>
          <p>${descText}</p>
        </div>
        <div class="github-repo-meta">
          <span class="github-repo-lang">
            <span class="github-lang-dot" style="background-color: ${langDotColor}"></span>
            ${repo.language || 'Code'}
          </span>
          <span class="github-stars-badge">
            <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="currentColor" stroke="none" style="vertical-align: middle; margin-right: 2px;"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
            ${starCount}
          </span>
          <a href="${repo.html_url}" target="_blank" rel="noreferrer" style="color: var(--accent); text-decoration: none; font-weight: 700;">Code &rarr;</a>
        </div>
      `;
      
      gridEl.appendChild(card);
      observer.observe(card); // enable animations for dynamic card elements
    });
  } catch (err) {
    console.error('GitHub repos load error:', err);
    gridEl.innerHTML = `
      <div style="grid-column: 1/-1; text-align: center; color: var(--muted); padding: 10px 0;">
        <p>Dynamic repos showcase offline due to connection limits. Explore directly on GitHub:</p>
        <a href="https://github.com/sarthak806" target="_blank" rel="noreferrer" class="btn btn-secondary" style="margin-top: 12px; display: inline-flex;">Visit My GitHub</a>
      </div>
    `;
  }
}


// --- Feature 4: Live Currency Converter ---
let rates = null;

async function fetchExchangeRates() {
  try {
    const res = await fetch('https://open.er-api.com/v6/latest/USD');
    if (!res.ok) throw new Error('Rates API load error');
    const data = await res.json();
    rates = data.rates;
    updateConversion();
  } catch (err) {
    console.error('Exchange rates load error:', err);
    const rateInfo = document.getElementById('rateInfo');
    if (rateInfo) rateInfo.textContent = 'Conversion rates currently offline. Try again later.';
  }
}

function updateConversion() {
  const amountInput = document.getElementById('converterAmount');
  const fromSelect = document.getElementById('converterFrom');
  const toSelect = document.getElementById('converterTo');
  const resultInput = document.getElementById('converterResult');
  const rateInfo = document.getElementById('rateInfo');
  
  if (!amountInput || !fromSelect || !toSelect || !resultInput || !rates) return;
  
  const amount = parseFloat(amountInput.value);
  if (isNaN(amount) || amount <= 0) {
    resultInput.value = '';
    return;
  }
  
  const fromCurrency = fromSelect.value;
  const toCurrency = toSelect.value;
  
  if (!rates[fromCurrency] || !rates[toCurrency]) return;
  
  const converted = (amount / rates[fromCurrency]) * rates[toCurrency];
  resultInput.value = converted.toFixed(2);
  
  const singleFromToTo = (1 / rates[fromCurrency]) * rates[toCurrency];
  rateInfo.textContent = `1 ${fromCurrency} = ${singleFromToTo.toFixed(4)} ${toCurrency}`;
}

function initCurrencyConverter() {
  const amountInput = document.getElementById('converterAmount');
  const fromSelect = document.getElementById('converterFrom');
  const toSelect = document.getElementById('converterTo');
  const swapBtn = document.getElementById('converterSwap');
  
  if (amountInput) amountInput.addEventListener('input', updateConversion);
  if (fromSelect) fromSelect.addEventListener('change', updateConversion);
  if (toSelect) toSelect.addEventListener('change', updateConversion);
  
  if (swapBtn) {
    swapBtn.addEventListener('click', () => {
      const temp = fromSelect.value;
      fromSelect.value = toSelect.value;
      toSelect.value = temp;
      updateConversion();
    });
  }
  
  fetchExchangeRates();
}


// --- Feature 5: Interactive Resume Modal Dialog ---
const resumeModal = document.getElementById('resumeModal');
const closeResume = document.getElementById('closeResume');
const closeResumeFooter = document.getElementById('closeResumeFooter');
const viewResumeBtn = document.getElementById('viewResumeBtn');
const viewResumeLink = document.getElementById('viewResumeLink');
const printResumeBtn = document.getElementById('printResume');
const backToTopBtn = document.getElementById('backToTopBtn');

function openModal(e) {
  if (e) e.preventDefault();
  if (resumeModal) {
    resumeModal.classList.add('is-active');
    document.body.style.overflow = 'hidden';
  }
}

function closeModal() {
  if (resumeModal) {
    resumeModal.classList.remove('is-active');
    document.body.style.overflow = '';
  }
}

if (viewResumeBtn) viewResumeBtn.addEventListener('click', openModal);
if (viewResumeLink) viewResumeLink.addEventListener('click', openModal);
if (closeResume) closeResume.addEventListener('click', closeModal);
if (closeResumeFooter) closeResumeFooter.addEventListener('click', closeModal);

if (printResumeBtn) {
  printResumeBtn.addEventListener('click', () => {
    window.print();
  });
}

if (resumeModal) {
  resumeModal.addEventListener('click', (e) => {
    if (e.target === resumeModal) closeModal();
  });
}

// Back to top scrolling
if (backToTopBtn) {
  backToTopBtn.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
}


// --- Initialization ---
document.addEventListener('DOMContentLoaded', () => {
  fetchLiveWeather();
  fetchGithubRepos();
  initCurrencyConverter();
});
