let map, markers = [], currentLang = 'en', selectedCat = 'all', selectedCity = 'all';


const t = {
  en: { title: 'Accessibility Navigator', sub: 'Jordan', search: 'Search places...', categories: 'Categories', features: 'Accessibility Features', ramp: '♿ Ramp', elevator: '🛗 Elevator', toilet: '🚻 Accessible Toilet', parking: '🅿️ Accessible Parking', braille: '⠿ Braille Signs', nearme: '📍 Near Me', showing: (n) => `Showing ${n} place${n !== 1 ? 's' : ''}`, langBtn: 'عربي', catAll: 'All', catHospital: '🏥 Hospital', catRestaurant: '🍽 Restaurant', catMosque: '🕌 Mosque', catPark: '🌿 Park', catUniversity: '🎓 University', catHotel: '🏨 Hotel' },
  ar: { title: 'مرشد الوصول', sub: 'الأردن', search: '...ابحث عن مكان', categories: 'التصنيفات', features: 'مميزات الوصول', ramp: '♿ منحدر', elevator: '🛗 مصعد', toilet: '🚻 دورة مياه مخصصة', parking: '🅿️ موقف ذوي الاحتياجات', braille: '⠿ لافتات برايل', nearme: '📍 بالقرب مني', showing: (n) => `عرض ${n} مكان`, langBtn: 'English', catAll: 'الكل', catHospital: '🏥 مستشفى', catRestaurant: '🍽 مطعم', catMosque: '🕌 مسجد', catPark: '🌿 حديقة', catUniversity: '🎓 جامعة', catHotel: '🏨 فندق' }
};

const categoryColors = { hospital: '#e74c3c', restaurant: '#e67e22', mosque: '#2ecc71', park: '#27ae60', university: '#3498db', hotel: '#9b59b6' };


function selectCity(btn) {
  document.querySelectorAll('#cityChips .chip').forEach(c => c.classList.remove('active'));
  btn.classList.add('active');
  selectedCity = btn.dataset.city;
  applyFilters();
}


function makeIcon(category) {
  const color = categoryColors[category] || '#1a7a5e';
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="32" height="40" viewBox="0 0 32 40"><path d="M16 0C7.163 0 0 7.163 0 16c0 10 16 24 16 24S32 26 32 16C32 7.163 24.837 0 16 0z" fill="${color}"/><circle cx="16" cy="16" r="7" fill="white"/></svg>`;
  return L.divIcon({ html: svg, iconSize: [32, 40], iconAnchor: [16, 40], popupAnchor: [0, -40], className: '' });
}

function initMap() {
  map = L.map('map').setView([31.0, 36.0], 7);
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', { attribution: '© OpenStreetMap contributors', maxZoom: 19 }).addTo(map);
  renderAll();
}

function renderAll() {
  clearMarkers();
  const filtered = getFiltered();
  filtered.forEach(place => addMarker(place));
  renderList(filtered);
  document.getElementById('resultsLabel').textContent = t[currentLang].showing(filtered.length);
}

function addMarker(place) {
  const marker = L.marker([place.lat, place.lng], { icon: makeIcon(place.category) }).addTo(map).bindPopup(buildPopup(place));
  markers.push({ marker, place });
}

function buildPopup(place) {
  const name = currentLang === 'ar' ? place.nameAr : place.name;
  const tags = place.features.map(f => `<span class="popup-tag">${featureLabel(f)}</span>`).join('');
  const score = place.features.map((_, i) => `<span style="display:inline-block;width:8px;height:8px;border-radius:2px;margin-right:2px;background:#1a7a5e"></span>`).join('');
  return `<div style="min-width:180px"><div class="popup-name">${name}</div><div class="popup-cat">${place.category} · ${score}</div><div class="popup-tags">${tags}</div></div>`;
}

function featureLabel(f) {
  const en = { ramp: '♿ Ramp', elevator: '🛗 Elevator', accessible_toilet: '🚻 Toilet', parking: '🅿️ Parking', braille: '⠿ Braille' };
  const ar = { ramp: '♿ منحدر', elevator: '🛗 مصعد', accessible_toilet: '🚻 دورة مياه', parking: '🅿️ موقف', braille: '⠿ برايل' };
  return currentLang === 'ar' ? (ar[f] || f) : (en[f] || f);
}

function clearMarkers() { markers.forEach(({ marker }) => map.removeLayer(marker)); markers = []; }

function getFiltered() {
  const search = document.getElementById('searchInput').value.toLowerCase();
  const checked = [...document.querySelectorAll('#featureFilters input:checked')].map(i => i.value);
  return places.filter(p => {
    const name = (currentLang === 'ar' ? p.nameAr : p.name).toLowerCase();
    if (search && !name.includes(search)) return false;
    if (selectedCat !== 'all' && p.category !== selectedCat) return false;
    if (selectedCity !== 'all' && p.city !== selectedCity) return false;
    if (checked.length && !checked.every(f => p.features.includes(f))) return false;
    return true;
  });
}

function applyFilters() { renderAll(); }

function selectCat(btn) {
  document.querySelectorAll('.chip').forEach(c => c.classList.remove('active'));
  btn.classList.add('active');
  selectedCat = btn.dataset.cat;
  applyFilters();
}

function renderList(filtered) {
  const list = document.getElementById('placeList');
  list.innerHTML = '';
  filtered.forEach(place => {
    const name = currentLang === 'ar' ? place.nameAr : place.name;
    const tags = place.features.slice(0, 3).map(f => `<span class="place-tag">${featureLabel(f)}</span>`).join('');
    const dots = Array.from({length: 5}, (_, i) => `<span class="${i < place.features.length ? 'filled' : ''}"></span>`).join('');
    const card = document.createElement('div');
    card.className = 'place-card';
    card.innerHTML = `<div class="place-card-top"><div class="place-name">${name}</div><div class="place-score">${dots}</div></div><div class="place-cat">${place.category}</div><div class="place-tags">${tags}</div>`;
    card.onclick = () => {
      map.setView([place.lat, place.lng], 16);
      const m = markers.find(m => m.place.id === place.id);
      if (m) m.marker.openPopup();
      if (window.innerWidth <= 640) toggleSidebar();
    };
    list.appendChild(card);
  });
}

function findNearMe() {
  if (!navigator.geolocation) return alert('Geolocation not supported.');
  navigator.geolocation.getCurrentPosition(pos => {
    const { latitude, longitude } = pos.coords;

    map.setView([latitude, longitude], 14);

    L.circleMarker([latitude, longitude], {
      radius: 10, color: '#1a7a5e', fillColor: '#1a7a5e', fillOpacity: 0.5
    }).addTo(map).bindPopup('📍 You are here').openPopup();

    // calculate distance to every place
    const withDistance = places.map(p => {
      const dist = getDistance(latitude, longitude, p.lat, p.lng);
      return { ...p, dist };
    });

    // sort by closest
    withDistance.sort((a, b) => a.dist - b.dist);

    // show top 10 closest
    const closest = withDistance.slice(0, 10);

    clearMarkers();
    closest.forEach(place => addMarker(place));
    renderList(closest);
    document.getElementById('resultsLabel').textContent =
      `📍 ${closest.length} nearest places`;

  }, () => alert('Could not get your location. Please allow location access.'));
}

function getDistance(lat1, lng1, lat2, lng2) {
  const R = 6371;
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLng = (lng2 - lng1) * Math.PI / 180;
  const a = Math.sin(dLat/2) * Math.sin(dLat/2) +
    Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
    Math.sin(dLng/2) * Math.sin(dLng/2);
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
}

function toggleLang() {
  currentLang = currentLang === 'en' ? 'ar' : 'en';
  const lang = t[currentLang];
  document.body.classList.toggle('ar', currentLang === 'ar');
  document.documentElement.setAttribute('lang', currentLang);
  document.documentElement.setAttribute('dir', currentLang === 'ar' ? 'rtl' : 'ltr');
  document.getElementById('txt-title').textContent = lang.title;
  document.getElementById('txt-sub').textContent = lang.sub;
  document.getElementById('searchInput').placeholder = lang.search;
  document.getElementById('txt-categories').textContent = lang.categories;
  document.getElementById('txt-features').textContent = lang.features;
  document.getElementById('txt-ramp').textContent = lang.ramp;
  document.getElementById('txt-elevator').textContent = lang.elevator;
  document.getElementById('txt-toilet').textContent = lang.toilet;
  document.getElementById('txt-parking').textContent = lang.parking;
  document.getElementById('txt-braille').textContent = lang.braille;
  document.getElementById('txt-nearme').textContent = lang.nearme;
  document.getElementById('langBtn').textContent = lang.langBtn;
  const chips = document.querySelectorAll('#categoryChips .chip');
  ['catAll','catHospital','catRestaurant','catMosque','catPark','catUniversity','catHotel'].forEach((k, i) => chips[i].textContent = lang[k]);
  renderAll();
}

function toggleSidebar() { document.getElementById('sidebar').classList.toggle('hidden'); }

initMap();