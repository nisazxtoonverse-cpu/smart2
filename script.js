const cropData = [
  { name: 'වී', category: 'ධාන්‍ය', icon: '⌁', summary: 'ජලය, පස සහ කාලය නිවැරදිව කළමනාකරණය කළ විට හොඳ අස්වැන්නක් ලබාදෙන ශ්‍රී ලංකාවේ ප්‍රධාන බෝගය.', soil: 'ජලය රඳවාගන්නා, හොඳ ජලාපවහනයක් සහිත මැටි පස', climate: 'උණුසුම් හා තෙත් දේශගුණය', planting: 'බීජ තවානෙන් දින 18–25ක පැළ මාරු කරන්න', water: 'වගා අවධිය අනුව සමාන තෙතමනයක්', fertilizer: 'පස පරීක්ෂාවකට අනුව නයිට්‍රජන් සහ පොස්පරස්', pests: 'කඳ විදින කෘමි හා කොළ කහ වීම නිරීක්ෂණය කරන්න', harvest: 'දින 100–130', duration: 'මාස 3–4' },
  { name: 'තක්කාලි', category: 'එළවළු', icon: '●', summary: 'හොඳ හිරු එළිය, වාතාශ්‍රය සහ නිසි ආධාරකයක් සහිතව වගා කළ හැකි ජනප්‍රිය එළවළුවකි.', soil: 'කාබනික ද්‍රව්‍ය සහිත ලිහිල් පස', climate: 'මධ්‍යස්ථ උෂ්ණත්වය, අධික වැසි නොමැති කාලය', planting: 'පැළ අතර සෙන්ටිමීටර 45–60 පරතරයක් තබන්න', water: 'පස වියළෙන විට මුලටම වතුර දෙන්න', fertilizer: 'මල් හටගන්නා කාලයේ පොටෑසියම් වැඩි පොහොර', pests: 'කොළ මැලවීම, කුඩිත්තන් හා දිලීර රෝග', harvest: 'සිටුවා දින 70–90', duration: 'මාස 2–3' },
  { name: 'කෙසෙල්', category: 'පලතුරු', icon: '◒', summary: 'අඛණ්ඩ තෙතමනය, හොඳ ජලාපවහනය සහ සුළඟින් ආරක්ෂිත ස්ථානයක් කැමති පලතුරු බෝගයකි.', soil: 'ගැඹුරු, සාරවත් සහ හොඳ ජලාපවහනයක් සහිත පස', climate: 'උණුසුම් තෙත් දේශගුණය', planting: 'නිරෝගී පැළයක් තෝරා මීටර් 3ක පරතරයකින් සිටුවන්න', water: 'වියළි කාලයේ නිතර ගැඹුරු වාරිමාර්ගය', fertilizer: 'කාබනික පොහොර සමඟ පොටෑසියම්', pests: 'කඳ විදින කෘමි හා පත්‍ර ලප', harvest: 'සිටුවා මාස 10–14', duration: 'මාස 10–14' },
  { name: 'තේ', category: 'වතු', icon: '✦', summary: 'කඳුකරයේ සිසිල් තෙත් දේශගුණයට ගැළපෙන, ශ්‍රී ලංකාවේ කීර්තිමත් වතු බෝගයකි.', soil: 'ආම්ලික, ගැඹුරු සහ කාබනික ද්‍රව්‍ය සහිත පස', climate: 'සිසිල්, වලාකුළු සහිත කඳුකරය', planting: 'බෑවුමට හරස්ව ජලාපවහන මාර්ග තබන්න', water: 'නිරන්තර ස්වභාවික තෙතමනය; ජලය රැඳීම වැළැක්වීම', fertilizer: 'පස පරීක්ෂාව මත සමාන පොහොර සැලැස්ම', pests: 'තේ මදුරුවන් හා කොළ ලප නිරීක්ෂණය', harvest: 'කොළ නෙලීම මාස 18කට පසු', duration: 'දිගුකාලීන' },
  { name: 'පොල්', category: 'වතු', icon: '◉', summary: 'වෙරළබඩ සහ පහතරට ප්‍රදේශවල හොඳින් වැඩෙන බහුකාර්ය ශ්‍රී ලාංකික බෝගයකි.', soil: 'වැලි සහිත හෝ ලෝම පස, ගැඹුරු ජලාපවහනය', climate: 'උණුසුම් තෙත් හෝ අතරමැදි කලාපය', planting: 'මීටර් 7–8 පරතරයකින් විශාල වළක සිටුවන්න', water: 'පැළ අවධියේ නිතිපතා; වැඩුණු පසු වියළි කාලයේ', fertilizer: 'කාබනික ද්‍රව්‍ය සමඟ පොටෑසියම්', pests: 'කුරුමිණියන් හා කොළ කහ වීම', harvest: 'වසර 5–7කට පසු', duration: 'දිගුකාලීන' },
  { name: 'කුරුඳු', category: 'වතු', icon: '⌇', summary: 'ශ්‍රී ලංකාවට අනන්‍ය සුවඳැති කුළුබඩුවක් වන අතර, හොඳ ජලාපවහනය සහිත පසට ගැළපේ.', soil: 'වැලි ලෝම සහිත, හොඳ ජලාපවහනයක් සහිත පස', climate: 'උණුසුම් තෙත් පහතරට', planting: 'වැසි ආරම්භයේ පැළ අතර මීටර් 2 පරතරයක්', water: 'පැළ අවධියේ තෙතමනය රැකගන්න', fertilizer: 'කාබනික පොහොර සහ සමබර පෝෂක', pests: 'පත්‍ර ලප හා කඳ ආසාදන', harvest: 'සිටුවා වසර 2–3', duration: 'වසර 2–3' }
];

const marketData = [
  { name: 'තක්කාලි', category: 'එළවළු', market: 'දඹුල්ල', price: 'රු. 280', change: '+6.2%', trend: [42, 50, 46, 62, 66, 70, 76] },
  { name: 'කැරට්', category: 'එළවළු', market: 'නුවරඑළිය', price: 'රු. 340', change: '+3.8%', trend: [46, 48, 52, 49, 57, 61, 65] },
  { name: 'කෙසෙල්', category: 'පලතුරු', market: 'කොළඹ', price: 'රු. 210', change: '-1.5%', trend: [68, 63, 64, 61, 59, 60, 57] },
  { name: 'පොල්', category: 'පලතුරු', market: 'කුරුණෑගල', price: 'රු. 155', change: '+2.4%', trend: [40, 42, 45, 44, 48, 53, 55] },
  { name: 'නාඩු වී', category: 'ධාන්‍ය', market: 'පොළොන්නරුව', price: 'රු. 225', change: '+1.1%', trend: [50, 51, 52, 54, 53, 56, 57] }
];

const weatherData = {
  'අනුරාධපුර': { temp: '31°', rain: '12%', humidity: '68%', wind: '14', sky: 'පැහැදිලි අහස', direction: 'ඊසාන දිශාව', recommendation: 'උදෑසන හෝ සවස වාරිමාර්ගය යොදන්න. මධ්‍යහ්නයේ ජලය නොදමන්න.', forecast: [['අද', '31°', '☼'], ['හෙට', '30°', '◒'], ['බදාදා', '29°', '☁'], ['බ්‍රහස්පතින්දා', '31°', '☼'], ['සිකුරාදා', '32°', '☼']] },
  'කුරුණෑගල': { temp: '29°', rain: '28%', humidity: '74%', wind: '11', sky: 'වලාකුළු සහිත', direction: 'බටහිර දිශාව', recommendation: 'වර්ෂාවට පෙර පොහොර යෙදීමෙන් වළකින්න. ජලාපවහන මාර්ග පරීක්ෂා කරන්න.', forecast: [['අද', '29°', '☁'], ['හෙට', '30°', '◒'], ['බදාදා', '28°', '☁'], ['බ්‍රහස්පතින්දා', '29°', '☼'], ['සිකුරාදා', '30°', '☼']] },
  'මහනුවර': { temp: '25°', rain: '46%', humidity: '81%', wind: '8', sky: 'සුළු වැසි', direction: 'දකුණු දිශාව', recommendation: 'තේ සහ එළවළු වගාවල වාතාශ්‍රය වැඩි කරන්න. කොළ මත ජලය රැඳීම අඩු කරන්න.', forecast: [['අද', '25°', '☂'], ['හෙට', '26°', '☁'], ['බදාදා', '24°', '☂'], ['බ්‍රහස්පතින්දා', '25°', '☁'], ['සිකුරාදා', '26°', '◒']] },
  'නුවරඑළිය': { temp: '19°', rain: '54%', humidity: '86%', wind: '10', sky: 'මීදුම සහ වැසි', direction: 'දකුණු බටහිර', recommendation: 'හරිතාගාර වාතාශ්‍රය සකස් කරන්න. තෙතමනය වැඩි නිසා දිලීර ලක්ෂණ පරීක්ෂා කරන්න.', forecast: [['අද', '19°', '☂'], ['හෙට', '20°', '☁'], ['බදාදා', '18°', '☂'], ['බ්‍රහස්පතින්දා', '20°', '◒'], ['සිකුරාදා', '19°', '☂']] },
  'හම්බන්තොට': { temp: '32°', rain: '8%', humidity: '61%', wind: '19', sky: 'සුළං සහිත', direction: 'දකුණු නැගෙනහිර', recommendation: 'බිංදු වාරිමාර්ගයෙන් ජලය සපයන්න. තරුණ පැළ සුළඟින් ආරක්ෂා කරන්න.', forecast: [['අද', '32°', '☼'], ['හෙට', '33°', '☼'], ['බදාදා', '31°', '◒'], ['බ්‍රහස්පතින්දා', '32°', '☼'], ['සිකුරාදා', '33°', '☼']] }
};

let lastCropTrigger = null;

const $ = (selector, scope = document) => scope.querySelector(selector);
const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];

function renderCrops(search = '', category = 'සියල්ල') {
  const grid = $('#crop-grid');
  const empty = $('#crop-empty');
  const query = search.trim().toLowerCase();
  const filtered = cropData.filter(crop => (category === 'සියල්ල' || crop.category === category) && (!query || `${crop.name} ${crop.summary}`.toLowerCase().includes(query)));
  grid.innerHTML = filtered.map((crop, index) => `
    <article class="crop-card reveal in-view" data-crop="${crop.name}">
      <div class="crop-top"><div class="crop-illustration" aria-hidden="true">${crop.icon}</div><span class="crop-category">${crop.category} · 0${index + 1}</span></div>
      <h3>${crop.name}</h3><p>${crop.summary}</p>
      <div class="crop-meta"><span>${crop.duration}</span><span>${crop.climate.split(' ')[0]} දේශගුණය</span></div>
      <button class="crop-open" type="button" data-crop-name="${crop.name}">විස්තර බලන්න ↗</button>
    </article>`).join('');
  empty.hidden = filtered.length !== 0;
  $$('.crop-open', grid).forEach(button => button.addEventListener('click', () => openCropModal(button.dataset.cropName, button)));
}

function openCropModal(name, trigger = null) {
  lastCropTrigger = trigger;
  const crop = cropData.find(item => item.name === name);
  if (!crop) return;
  $('#modal-category').textContent = crop.category;
  $('#modal-title').textContent = crop.name;
  $('#modal-summary').textContent = crop.summary;
  $('#modal-details').innerHTML = [
    ['පස', crop.soil], ['දේශගුණය', crop.climate], ['සිටුවීම', crop.planting], ['වතුර', crop.water], ['පොහොර', crop.fertilizer], ['රෝග හා කෘමි', crop.pests], ['අස්වනු', crop.harvest], ['කාලය', crop.duration]
  ].map(([label, value]) => `<div class="modal-detail"><strong>${label}</strong><span>${value}</span></div>`).join('');
  $('#crop-modal').hidden = false;
  $('.modal-close').focus();
}

function closeCropModal() {
  $('#crop-modal').hidden = true;
  if (lastCropTrigger) { lastCropTrigger.focus(); lastCropTrigger = null; }
}

function renderForecast(data) {
  $('#forecast-row').innerHTML = data.forecast.map((day, index) => `<div class="forecast-day ${index === 0 ? 'active' : ''}"><span>${day[0]}</span><strong>${day[2]}</strong><span>${day[1]}</span></div>`).join('');
}

function updateWeather(district) {
  const data = weatherData[district];
  if (!data) return;
  $('#weather-district').textContent = district;
  $('#weather-temp').textContent = data.temp;
  $('#weather-rain').textContent = data.rain;
  $('#weather-humidity').textContent = data.humidity;
  $('#weather-wind').innerHTML = `${data.wind} <small>කි.මී./පැ.</small>`;
  $('.weather-main span:last-child').textContent = data.sky;
  $('.weather-stats div:last-child small').textContent = data.direction;
  $('#weather-recommendation').textContent = data.recommendation;
  renderForecast(data);
}

function renderMarket(category = 'සියල්ල', search = '') {
  const query = search.trim().toLowerCase();
  const rows = marketData.filter(item => (category === 'සියල්ල' || item.category === category) && (!query || `${item.name} ${item.market}`.toLowerCase().includes(query)));
  $('#market-body').innerHTML = rows.map(item => `<tr><td>${item.name}<small>${item.category}</small></td><td>${item.market}</td><td>${item.price}</td><td>${item.change}</td></tr>`).join('');
  const chartData = rows[0]?.trend || marketData[0].trend;
  $('#trend-chart').innerHTML = chartData.map((value, index) => `<div class="trend-bar" style="height:${Math.max(18, value * 2.2)}px"><span>${value}</span></div>`).join('');
}

function addChatMessage(text, type) {
  const bubble = document.createElement('div');
  bubble.className = `chat-bubble ${type === 'user' ? 'user-bubble' : 'assistant-bubble'}`;
  bubble.textContent = text;
  $('#chat-window').appendChild(bubble);
  $('#chat-window').scrollTop = $('#chat-window').scrollHeight;
}

function getDemoAnswer(question) {
  const q = question.toLowerCase();
  if (q.includes('වතුර') || q.includes('වාරි')) return 'පසෙහි ඉහළ සෙන්ටිමීටර කිහිපය වියළෙන විට උදෑසන හෝ සවස වතුර දෙන්න. බෝගය, පස සහ කාලගුණය අනුව ප්‍රමාණය වෙනස් වේ. ජලය රැඳීම වැළැක්වීම ඉතා වැදගත්.';
  if (q.includes('පොහොර')) return 'පොහොර යෙදීමට පෙර පස පරීක්ෂා කිරීම හොඳම පියවරයි. කාබනික ද්‍රව්‍ය එකතු කර, බෝගයේ වර්ධන අවධිය අනුව පොහොර ප්‍රමාණය බෙදන්න.';
  if (q.includes('රෝග') || q.includes('කොළ') || q.includes('ලප')) return 'කොළ ලප, මැලවීම හෝ කහ වීම දැක්වුවහොත් ආසාදිත කොටස් වෙන් කර වාතාශ්‍රය වැඩි කරන්න. රෝගය තහවුරු කිරීමට කෘෂිකර්ම නිලධාරියෙකුගෙන් උපදෙස් ගන්න.';
  if (q.includes('කෘමි') || q.includes('පළිබෝධ')) return 'පළමුව ශාකය නිතිපතා නිරීක්ෂණය කරන්න. ආසාදිත කොටස් ඉවත් කර, ස්වභාවික පාලන ක්‍රම ගැන සලකා බලන්න. රසායනික ද්‍රව්‍ය භාවිතයට පෙර නිල උපදෙස් ලබාගන්න.';
  return 'හොඳ ප්‍රශ්නයක්. බෝගයේ නම, වගා කරන ප්‍රදේශය සහ ඔබ දකින ලක්ෂණ සඳහන් කළොත් වඩාත් ප්‍රායෝගික මූලික මාර්ගෝපදේශයක් ලබාගත හැක. දැනට මෙය ආදර්ශ ප්‍රතිචාරයකි.';
}

function scrollToSection(id, updateUrl = true) {
  const target = document.getElementById(id);
  if (!target) return false;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  target.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
  if (updateUrl) history.replaceState(null, '', id === 'top' ? '#top' : `#${id}`);
  return true;
}

function closeMobileNavigation() {
  const nav = $('#primary-nav');
  const toggle = $('.menu-toggle');
  if (nav) nav.classList.remove('open');
  if (toggle) toggle.setAttribute('aria-expanded', 'false');
}

function setupSectionNavigation() {
  document.addEventListener('click', event => {
    const link = event.target.closest('a[href^="#"]');
    if (!link) return;
    const id = link.getAttribute('href').slice(1);
    if (!id || !document.getElementById(id)) return;
    event.preventDefault();
    closeMobileNavigation();
    scrollToSection(id);
  });
  window.addEventListener('hashchange', () => {
    const id = window.location.hash.slice(1);
    if (id && document.getElementById(id)) scrollToSection(id, false);
  });
}

function setupNavigation() {
  const toggle = $('.menu-toggle');
  const nav = $('#primary-nav');
  toggle.addEventListener('click', () => { const open = nav.classList.toggle('open'); toggle.setAttribute('aria-expanded', String(open)); });
  $$('#primary-nav a').forEach(link => link.addEventListener('click', closeMobileNavigation));
}

function setupForms() {
  $('#assistant-form').addEventListener('submit', event => { event.preventDefault(); const input = $('#assistant-input'); const question = input.value.trim(); if (!question) { input.focus(); return; } addChatMessage(question, 'user'); input.value = ''; window.setTimeout(() => addChatMessage(`ආදර්ශ සහායක ප්‍රතිචාරය: ${getDemoAnswer(question)}`, 'assistant'), 350); });
  $$('.assistant-topics button').forEach(button => button.addEventListener('click', () => { $('#assistant-input').value = button.dataset.question; $('#assistant-input').focus(); }));
  $('#disease-image').addEventListener('change', event => { const file = event.target.files[0]; if (!file) return; const reader = new FileReader(); reader.onload = e => { const preview = $('#disease-preview'); preview.hidden = false; $('img', preview).src = e.target.result; $('span', preview).textContent = `${file.name} · පෙරදසුන පමණි`; }; reader.readAsDataURL(file); });
  $('#disease-form').addEventListener('submit', event => { event.preventDefault(); $('#disease-status').textContent = 'ඡායාරූපය පෙන්වා ඇත. රූප හඳුනාගැනීමේ සේවාව සම්බන්ධ කර නොමැති නිසා රෝග නිගමනයක් ලබා දිය නොහැක.'; });
  $('#community-form').addEventListener('submit', event => { event.preventDefault(); $('#community-status').textContent = 'මෙය ආදර්ශ පුවරුවකි. ඔබේ යෝජනාව සුරැකී නැත; සැබෑ ප්‍රකාශනය සඳහා සේවාදායක සම්බන්ධයක් අවශ්‍යයි.'; });
  $('#contact-form').addEventListener('submit', event => { event.preventDefault(); const form = event.currentTarget; if (!form.reportValidity()) return; $('#contact-status').textContent = 'පෝරමය සම්පූර්ණයි. පණිවිඩය යැවීමට සේවාදායක සම්බන්ධතාවයක් අවශ්‍යයි; කිසිදු පණිවිඩයක් සුරැකී නැත.'; });
}

function setupReveal() {
  const items = $$('.reveal');
  if (!('IntersectionObserver' in window)) { items.forEach(item => item.classList.add('in-view')); return; }
  const observer = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add('in-view'); observer.unobserve(entry.target); } }), { threshold: .12 });
  items.forEach(item => observer.observe(item));
}

function setupStats() {
  const stats = $$('[data-count]');
  const observer = new IntersectionObserver(entries => entries.forEach(entry => { if (!entry.isIntersecting) return; const el = entry.target; const target = Number(el.dataset.count); let value = 0; const step = Math.max(1, Math.ceil(target / 30)); const timer = window.setInterval(() => { value = Math.min(target, value + step); el.textContent = target === 100 ? `${value}%` : String(value).padStart(2, '0'); if (value >= target) window.clearInterval(timer); }, 35); observer.unobserve(el); }), { threshold: .6 });
  stats.forEach(stat => observer.observe(stat));
}

function setupFilters() {
  let activeCategory = 'සියල්ල';
  $('#crop-search').addEventListener('input', event => renderCrops(event.target.value, activeCategory));
  $$('#crop-filters .filter-pill').forEach(button => button.addEventListener('click', () => { activeCategory = button.dataset.category; $$('#crop-filters .filter-pill').forEach(item => item.classList.toggle('active', item === button)); renderCrops($('#crop-search').value, activeCategory); }));
  let marketCategory = 'සියල්ල';
  $('#market-search').addEventListener('input', event => renderMarket(marketCategory, event.target.value));
  $$('.market-tab').forEach(button => button.addEventListener('click', () => { marketCategory = button.dataset.marketCategory; $$('.market-tab').forEach(item => item.classList.toggle('active', item === button)); renderMarket(marketCategory, $('#market-search').value); }));
}

function setupTechCards() {
  const selection = $('#tech-selection');
  $$('.tech-card').forEach(card => {
    card.setAttribute('tabindex', '0');
    card.setAttribute('role', 'button');
    card.setAttribute('aria-pressed', 'false');
    const selectCard = () => {
      $$('.tech-card').forEach(other => {
        const selected = other === card;
        other.classList.toggle('selected', selected);
        other.setAttribute('aria-pressed', String(selected));
      });
      const title = $('h3', card)?.textContent || '';
      const benefit = $('.tech-benefit span', card)?.textContent || '';
      selection.textContent = `${title} — ${benefit}`;
    };
    card.addEventListener('click', selectCard);
    card.addEventListener('keydown', event => {
      if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); selectCard(); }
    });
  });
}

function setupModal() {
  $('.modal-close').addEventListener('click', closeCropModal);
  $('#crop-modal').addEventListener('click', event => { if (event.target.id === 'crop-modal') closeCropModal(); });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') closeCropModal();
    if (event.key === 'Tab' && !$('#crop-modal').hidden) { event.preventDefault(); $('.modal-close').focus(); }
  });
}

function init() {
  setupNavigation(); setupSectionNavigation(); setupFilters(); setupForms(); setupModal(); setupTechCards(); setupReveal(); setupStats(); renderCrops(); renderMarket(); updateWeather($('#district-select').value);
  $('#district-select').addEventListener('change', event => updateWeather(event.target.value));
}

document.addEventListener('DOMContentLoaded', init);
