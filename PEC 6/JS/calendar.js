document.addEventListener('DOMContentLoaded', () => {
  const monthYearEl = document.getElementById('cal-month-year');
  const daysGridEl = document.getElementById('cal-days');
  const prevBtn = document.getElementById('cal-prev');
  const nextBtn = document.getElementById('cal-next');
  const eventsHeadingEl = document.getElementById('events-date-heading');

  if (!monthYearEl || !daysGridEl || !prevBtn || !nextBtn) return;

  const monthsEN = [
    'JANUARY', 'FEBRUARY', 'MARCH', 'APRIL', 'MAY', 'JUNE',
    'JULY', 'AUGUST', 'SEPTEMBER', 'OCTOBER', 'NOVEMBER', 'DECEMBER'
  ];

  const monthsES = [
    'ENERO', 'FEBRERO', 'MARZO', 'ABRIL', 'MAYO', 'JUNIO',
    'JULIO', 'AGOSTO', 'SEPTIEMBRE', 'OCTUBRE', 'NOVIEMBRE', 'DICIEMBRE'
  ];


  let currentYear = 2026;
  let currentMonth = 10;
  let selectedDay = 1;

  function renderCalendar(year, month) {
    monthYearEl.textContent = `${monthsEN[month]} ${year}`;
    daysGridEl.innerHTML = '';

    // Giorno della settimana del 1° del mese (0 = Domenica, 6 = Sabato)
    const firstDayIndex = new Date(year, month, 1).getDay();
    // Totale giorni nel mese
    const totalDays = new Date(year, month + 1, 0).getDate();

    // Celle vuote iniziali
    for (let i = 0; i < firstDayIndex; i++) {
      const emptyCell = document.createElement('span');
      emptyCell.className = 'calendar-day calendar-day--empty';
      daysGridEl.appendChild(emptyCell);
    }

    // Giorni effettivi del mese
    for (let day = 1; day <= totalDays; day++) {
      const dayBtn = document.createElement('button');
      dayBtn.type = 'button';
      dayBtn.className = 'calendar-day';
      dayBtn.textContent = day;

      const weekDay = new Date(year, month, day).getDay();
      if (weekDay === 0) {
        dayBtn.classList.add('is-sunday'); // Domenica arancione
      }

      if (day === selectedDay) {
        dayBtn.classList.add('is-selected');
      }

      dayBtn.addEventListener('click', () => {
        selectedDay = day;
        renderCalendar(currentYear, currentMonth);

        // Aggiorna anche il titolo sopra le card se presente
        if (eventsHeadingEl) {
          eventsHeadingEl.textContent = `EVENTOS, ${day} DE ${monthsES[month]}`;
        }
      });

      daysGridEl.appendChild(dayBtn);
    }
  }

  prevBtn.addEventListener('click', () => {
    currentMonth--;
    if (currentMonth < 0) {
      currentMonth = 11;
      currentYear--;
    }
    selectedDay = null;
    renderCalendar(currentYear, currentMonth);
  });

  nextBtn.addEventListener('click', () => {
    currentMonth++;
    if (currentMonth > 11) {
      currentMonth = 0;
      currentYear++;
    }
    selectedDay = null;
    renderCalendar(currentYear, currentMonth);
  });

  // Inizializza al caricamento
  renderCalendar(currentYear, currentMonth);
});