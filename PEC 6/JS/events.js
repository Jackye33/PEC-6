document.addEventListener('DOMContentLoaded', () => {
  const eventCards = document.querySelectorAll('.events-grid article, .events-list article, [class*="event-card"]');

  eventCards.forEach((card) => {
    // Evita di processare due volte la stessa card o elementi figli
    if (card.dataset.flipReady === 'true') return;

    // Trova l'immagine fotografica principale (esclude le iconcine SVG)
    const mainImg = Array.from(card.querySelectorAll('img')).find(
      (img) => !img.src.endsWith('.svg')
    );
    if (!mainImg) return;

    // Trova l'elemento figlio diretto di `card` che contiene o è l'immagine
    const imgDirectChild = Array.from(card.children).find(
      (child) => child === mainImg || child.contains(mainImg)
    );

    // Il blocco testo è l'altro figlio diretto di `card` (che NON contiene l'immagine)
    const textBlock = Array.from(card.children).find(
      (child) => child !== imgDirectChild && !child.contains(mainImg)
    );
    if (!textBlock) return;

    card.dataset.flipReady = 'true';

    // Estrae automaticamente ora, luogo e costo dal testo della card
    const rawLines = textBlock.innerText
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean);

    const timeText = rawLines.find((l) => /\d{1,2}:\d{2}/.test(l)) || '20:00';
    const costText = rawLines.find((l) => /^(€+|free|\d+)$/i.test(l)) || 'Free';
    const placeText =
      rawLines.find(
        (l) =>
          l.length <= 28 &&
          l !== timeText &&
          l !== costText &&
          !/^[A-Z]{2}$/.test(l)
      ) || 'Madrid';

    // Costruisce il flip 3D solo intorno a `textBlock`, lasciando `imgDirectChild` al suo posto
    const flipWrapper = document.createElement('div');
    flipWrapper.className = 'event-text-flip';

    const flipInner = document.createElement('div');
    flipInner.className = 'event-text-flip__inner';

    const frontFace = document.createElement('div');
    frontFace.className = 'event-text-flip__front';

    const backFace = document.createElement('div');
    backFace.className = 'event-text-flip__back';
    backFace.innerHTML = `
      <div class="event-flip-row">
        <span class="event-flip-badge">Lugar</span>
        <span class="event-flip-value">${placeText}</span>
      </div>
      <div class="event-flip-row">
        <span class="event-flip-badge">Hora</span>
        <span class="event-flip-value">${timeText}</span>
      </div>
      <div class="event-flip-row">
        <span class="event-flip-badge">Coste</span>
        <span class="event-flip-value">${costText}</span>
      </div>
    `;

    card.insertBefore(flipWrapper, textBlock);
    frontFace.appendChild(textBlock);
    flipInner.appendChild(frontFace);
    flipInner.appendChild(backFace);
    flipWrapper.appendChild(flipInner);

    flipWrapper.addEventListener('click', () => {
      if (window.innerWidth > 960) {
        flipWrapper.classList.toggle('is-flipped');
      }
    });
  });
});