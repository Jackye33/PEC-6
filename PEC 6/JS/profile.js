document.addEventListener('DOMContentLoaded', () => {
  // =========================================================================
  // 1. ANIMAZIONE SINCRONIZZATA CONTATORI (20, 12, 45) + BARRE PERCENTUALI
  // =========================================================================
  const DURATION = 1800; // Tutti terminano esattamente dopo 1.8 secondi
  const counters = document.querySelectorAll('.js-counter');
  const percents = document.querySelectorAll('.js-percent');
  const bars = document.querySelectorAll('.js-bar');

  let startTime = null;

  function animateMetrics(timestamp) {
    if (!startTime) startTime = timestamp;
    const elapsed = timestamp - startTime;
    const progress = Math.min(elapsed / DURATION, 1);

    // Easing fluido (easeOutCubic)
    const eased = 1 - Math.pow(1 - progress, 3);

    // Aggiorna i 3 numeri in alto (20, 12, 45)
    counters.forEach((el) => {
      const target = parseInt(el.dataset.target, 10);
      el.textContent = Math.round(eased * target);
    });

    // Aggiorna i testi delle percentuali (80%, 93%, ...)
    percents.forEach((el) => {
      const target = parseInt(el.dataset.target, 10);
      el.textContent = `${Math.round(eased * target)}%`;
    });

    // Riempie gradualmente le barre allo stesso ritmo
    bars.forEach((bar) => {
      const target = parseFloat(bar.dataset.target);
      bar.style.width = `${(eased * target).toFixed(1)}%`;
    });

    if (progress < 1) {
      requestAnimationFrame(animateMetrics);
    }
  }

  requestAnimationFrame(animateMetrics);

  // =========================================================================
  // 2. MIS RUTAS: MAPPA INTERATTIVA CON PERCORSO TRACCIABILE IN KM E TEMPO
  // =========================================================================
  const routeMapEl = document.getElementById('user-route-map');
  const clearRouteBtn = document.getElementById('clear-route-btn');
  const kmEl = document.getElementById('route-km');
  const stopsEl = document.getElementById('route-stops');
  const timeEl = document.getElementById('route-time');
  const hintEl = document.getElementById('route-hint');

  if (routeMapEl && typeof L !== 'undefined') {
    const map = L.map('user-route-map').setView([40.4168, -3.7038], 13);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap'
    }).addTo(map);

    const routeLayer = L.layerGroup().addTo(map);
    let waypoints = [];

    // Formula di Haversine per calcolare la distanza reale in km tra due coordinate
    function calcDistanceKm(latlng1, latlng2) {
      const R = 6371;
      const dLat = ((latlng2.lat - latlng1.lat) * Math.PI) / 180;
      const dLon = ((latlng2.lng - latlng1.lng) * Math.PI) / 180;
      const a =
        Math.sin(dLat / 2) * Math.sin(dLat / 2) +
        Math.cos((latlng1.lat * Math.PI) / 180) *
          Math.cos((latlng2.lat * Math.PI) / 180) *
          Math.sin(dLon / 2) *
          Math.sin(dLon / 2);
      return R * (2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)));
    }

    function updateRouteDisplay() {
      routeLayer.clearLayers();

      let totalKm = 0;

      // Disegna i pin numerati in ordine (1, 2, 3...)
      waypoints.forEach((pt, idx) => {
        if (idx > 0) {
          totalKm += calcDistanceKm(waypoints[idx - 1], pt);
        }

        const numberedIcon = L.divIcon({
          className: '',
          html: `<div class="custom-route-pin">${idx + 1}</div>`,
          iconSize: [26, 26],
          iconAnchor: [13, 13]
        });

        L.marker(pt, { icon: numberedIcon })
          .addTo(routeLayer)
          .bindPopup(`<strong>Parada #${idx + 1}</strong>`);
      });

      // Traccia la linea arancione del percorso se ci sono almeno 2 punti
      if (waypoints.length > 1) {
        L.polyline(waypoints, {
          color: '#F15A24',
          weight: 4,
          opacity: 0.95
        }).addTo(routeLayer);
      }

      // Aggiorna Km, Paradas e Tempo stimato (es. camminata urbana a 4.5 km/h + 15 min per tappa)
      const roundedKm = totalKm.toFixed(1);
      const totalMinutes = Math.round((totalKm / 4.5) * 60 + waypoints.length * 15);
      const hours = Math.floor(totalMinutes / 60);
      const minutes = String(totalMinutes % 60).padStart(2, '0');

      if (kmEl) kmEl.textContent = `${roundedKm} km`;
      if (stopsEl) stopsEl.textContent = `${waypoints.length} paradas`;
      if (timeEl) timeEl.textContent = waypoints.length === 0 ? '0:00 H' : `${hours}:${minutes} H`;

      if (hintEl) {
        hintEl.textContent =
          waypoints.length === 0
            ? 'Haz clic en el mapa para añadir paradas en orden y calcular tu ruta.'
            : `Ruta personalizada activa con ${waypoints.length} puntos seleccionados.`;
      }
    }

    // Clic sulla mappa: aggiunge la tappa successiva al percorso
    map.on('click', (e) => {
      waypoints.push(e.latlng);
      updateRouteDisplay();
    });

    // Pulsante per azzerare e ricominciare il tracciato
    if (clearRouteBtn) {
      clearRouteBtn.addEventListener('click', () => {
        waypoints = [];
        updateRouteDisplay();
      });
    }
  }
});