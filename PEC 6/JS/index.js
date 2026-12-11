document.addEventListener('DOMContentLoaded', () => {
  const mapEl = document.getElementById('home-map');
  if (!mapEl || typeof L === 'undefined') return;

  const map = L.map('home-map', {
    scrollWheelZoom: false
  }).setView([40.4168, -3.7038], 13);

  L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
    maxZoom: 19
  }).addTo(map);

  const places = [
    {
      name: 'Palacio de Cibeles',
      coords: [40.4189, -3.6921],
      wiki: 'https://es.wikipedia.org/wiki/Palacio_de_Cibeles'
    },
    {
      name: 'Monumento a Alfonso XII',
      coords: [40.4173, -3.6831],
      wiki: 'https://es.wikipedia.org/wiki/Monumento_a_Alfonso_XII_(Madrid)'
    },
    {
      name: 'Plaza Mayor',
      coords: [40.4155, -3.7074],
      wiki: 'https://es.wikipedia.org/wiki/Plaza_Mayor_de_Madrid'
    },
    {
      name: 'Palacio de Cristal',
      coords: [40.4136, -3.6820],
      wiki: 'https://es.wikipedia.org/wiki/Palacio_de_Cristal_del_Retiro'
    },
    {
      name: 'Templo de Debod',
      coords: [40.4240, -3.7178],
      wiki: 'https://es.wikipedia.org/wiki/Templo_de_Debod'
    },
    {
      name: 'Edificio Schweppes Gran Vía',
      coords: [40.4200, -3.7058],
      wiki: 'https://es.wikipedia.org/wiki/Edificio_Carri%C3%B3n'
    }
  ];

  const markers = places.map((place, index) => {
    const icon = L.divIcon({
      className: '',
      html: `<div style="width:28px;height:28px;background:#F15A24;color:#000;border:2px solid #000;border-radius:50%;display:flex;align-items:center;justify-content:center;font-weight:700;font-size:12px;">${index + 1}</div>`,
      iconSize: [28, 28],
      iconAnchor: [14, 14]
    });

    return L.marker(place.coords, { icon })
      .addTo(map)
      .bindPopup(`
        <strong>${index + 1}. ${place.name}</strong><br>
        <a href="${place.wiki}" target="_blank" rel="noopener noreferrer">Ver en Wikipedia →</a>
      `);
  });

  // Collega "Ficha" a Wikipedia e "Direct." ai pin sulla mappa
  document.querySelectorAll('.place-card').forEach((card, index) => {
    const pills = card.querySelectorAll('.card-pill');
    const fichaBtn = pills[0];
    const directBtn = pills[1];
    const place = places[index];

    if (!place) return;

    if (fichaBtn) {
      fichaBtn.href = place.wiki;
      fichaBtn.target = '_blank';
      fichaBtn.rel = 'noopener noreferrer';
    }

    if (directBtn && markers[index]) {
      directBtn.addEventListener('click', (e) => {
        e.preventDefault();
        map.flyTo(place.coords, 15, { duration: 0.8 });
        markers[index].openPopup();
      });
    }
  });
});