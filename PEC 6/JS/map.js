document.addEventListener('DOMContentLoaded', () => {
  // 1. GESTIONE FILTRI COLORATI & RESET
  const multiChips = document.querySelectorAll('.params-chips .filter-chip');
  const segmentBtns = document.querySelectorAll('.params-segmented .segment-btn');
  const transportBtns = document.querySelectorAll('.params-transport .transport-btn');
  const resetBtn = document.getElementById('reset-params-btn');

  // Multi-selezione esperienze (alterna nero/bianco al tocco)
  multiChips.forEach((chip) => {
    chip.addEventListener('click', () => {
      chip.classList.toggle('is-selected');
    });
  });

  // Selezione singola (Compagnia)
  segmentBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      segmentBtns.forEach((b) => b.classList.remove('is-selected'));
      btn.classList.add('is-selected');
    });
  });

  // Selezione singola (Trasporto)
  transportBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const wasSelected = btn.classList.contains('is-selected');
      transportBtns.forEach((b) => b.classList.remove('is-selected'));
      if (!wasSelected) btn.classList.add('is-selected');
    });
  });

  // Pulsante Restablecer (riporta i filtri allo stato iniziale)
  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      document.querySelectorAll('.filter-chip, .segment-btn, .transport-btn').forEach((el) => {
        if (el.dataset.default === 'true') {
          el.classList.add('is-selected');
        } else {
          el.classList.remove('is-selected');
        }
      });
    });
  }

  // 2. MAPPA INTERATTIVA CON LEAFLET + CAMBIO CITTÀ + PIN SALVABILI
  const mapContainer = document.getElementById('spain-map');
  const citySelect = document.getElementById('city-select');
  const savedCountEl = document.getElementById('saved-pins-count');

  if (!mapContainer || typeof L === 'undefined') return;

  const citiesData = {
    madrid: {
      coords: [40.4168, -3.7038],
      zoom: 13,
      pins: [
        { name: 'Puerta del Sol', coords: [40.4169, -3.7035] },
        { name: 'Palacio Real', coords: [40.4180, -3.7143] },
        { name: 'Museo del Prado', coords: [40.4138, -3.6921] },
        { name: 'Parque del Retiro', coords: [40.4153, -3.6845] }
      ]
    },
    barcelona: {
      coords: [41.3874, 2.1686],
      zoom: 13,
      pins: [
        { name: 'Sagrada Família', coords: [41.4036, 2.1744] },
        { name: 'Parc Güell', coords: [41.4145, 2.1527] },
        { name: 'Barri Gòtic', coords: [41.3833, 2.1761] }
      ]
    },
    valencia: {
      coords: [39.4699, -0.3763],
      zoom: 13,
      pins: [
        { name: 'Ciudad de las Artes y las Ciencias', coords: [39.4549, -0.3504] },
        { name: 'Mercado Central', coords: [39.4736, -0.3790] }
      ]
    },
    sevilla: {
      coords: [37.3891, -5.9845],
      zoom: 13,
      pins: [
        { name: 'Plaza de España', coords: [37.3772, -5.9869] },
        { name: 'Real Alcázar', coords: [37.3831, -5.9902] }
      ]
    },
    bilbao: {
      coords: [43.2630, -2.9350],
      zoom: 13,
      pins: [
        { name: 'Museo Guggenheim', coords: [43.2687, -2.9340] },
        { name: 'Casco Viejo', coords: [43.2570, -2.9234] }
      ]
    },
    malaga: {
      coords: [36.7213, -4.4214],
      zoom: 13,
      pins: [
        { name: 'Alcazaba de Málaga', coords: [36.7212, -4.4158] },
        { name: 'Museo Picasso', coords: [36.7216, -4.4184] }
      ]
    },
    zaragoza: {
      coords: [41.6488, -0.8891],
      zoom: 13,
      pins: [
        { name: 'Basílica del Pilar', coords: [41.6568, -0.8785] },
        { name: 'Palacio de la Aljafería', coords: [41.6565, -0.8970] }
      ]
    }
  };

  // Inizializza la mappa centrata su Madrid
  const map = L.map('spain-map').setView(citiesData.madrid.coords, citiesData.madrid.zoom);

  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; OpenStreetMap contributors'
  }).addTo(map);

  const markersLayer = L.layerGroup().addTo(map);

  // Carica eventuali pin salvati dall'utente in localStorage
  let customPins = JSON.parse(localStorage.getItem('ganas_saved_pins') || '[]');

  function updatePinCounter(cityKey) {
    if (!savedCountEl) return;
    const defaultCount = citiesData[cityKey].pins.length;
    savedCountEl.textContent = defaultCount + customPins.length;
  }

  function renderCityPins(cityKey) {
    markersLayer.clearLayers();
    const city = citiesData[cityKey];

    // Pin predefiniti della città
    city.pins.forEach((place) => {
      L.marker(place.coords)
        .addTo(markersLayer)
        .bindPopup(`<strong>${place.name}</strong><br>Luogo consigliato GANAS`);
    });

    // Pin personalizzati salvati dall'utente
    customPins.forEach((pin) => {
      L.marker(pin.coords)
        .addTo(markersLayer)
        .bindPopup(`<strong>📌 ${pin.name}</strong><br>Salvato da te`);
    });

    updatePinCounter(cityKey);
  }

  renderCityPins('madrid');

  // Cambio città dal menu a tendina
  if (citySelect) {
    citySelect.addEventListener('change', (e) => {
      const selectedCity = e.target.value;
      const city = citiesData[selectedCity];
      if (city) {
        map.flyTo(city.coords, city.zoom, { duration: 1.1 });
        renderCityPins(selectedCity);
      }
    });
  }

  // Clic sulla mappa per pinnare e salvare un nuovo luogo
  map.on('click', (e) => {
    const placeName = prompt('Nome del luogo da pinnare e salvare:');
    if (placeName && placeName.trim() !== '') {
      const newPin = {
        name: placeName.trim(),
        coords: [e.latlng.lat, e.latlng.lng]
      };
      customPins.push(newPin);
      localStorage.setItem('ganas_saved_pins', JSON.stringify(customPins));
      renderCityPins(citySelect ? citySelect.value : 'madrid');
    }
  });
});