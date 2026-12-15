(() => {
  // Mobile navigation
  const toggle = document.querySelector('.nav-toggle');
  const nav = document.querySelector('.site-nav');

  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const isOpen = nav.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', String(isOpen));
      toggle.setAttribute('aria-label', isOpen ? 'Закрыть меню' : 'Открыть меню');
    });

    nav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        nav.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
        toggle.setAttribute('aria-label', 'Открыть меню');
      });
    });

    document.addEventListener('click', (e) => {
      if (!nav.classList.contains('is-open')) return;
      if (toggle.contains(e.target) || nav.contains(e.target)) return;
      nav.classList.remove('is-open');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.setAttribute('aria-label', 'Открыть меню');
    });
  }

  // Practice: check answers
  const taskCards = Array.from(document.querySelectorAll('.task-card[data-answer]'));
  const scoreDone = document.getElementById('score-done');
  const scoreTotal = document.getElementById('score-total');
  const solved = new Set();

  function normalize(value) {
    return String(value)
      .trim()
      .toLowerCase()
      .replace(/ё/g, 'е')
      .replace(/\s+/g, ' ')
      .replace(',', '.');
  }

  function updateScore() {
    if (scoreDone) scoreDone.textContent = String(solved.size);
    if (scoreTotal) scoreTotal.textContent = String(taskCards.length);
  }

  function checkCard(card) {
    const input = card.querySelector('.answer-input');
    const result = card.querySelector('.task-result');
    if (!input || !result) return;

    const expected = normalize(card.dataset.answer || '');
    const actual = normalize(input.value);

    if (!actual) {
      result.textContent = 'Введите ответ.';
      result.className = 'task-result is-wrong';
      card.classList.remove('state-correct');
      card.classList.add('state-wrong');
      return;
    }

    if (actual === expected) {
      result.textContent = 'Верно.';
      result.className = 'task-result is-correct';
      card.classList.add('state-correct');
      card.classList.remove('state-wrong');
      solved.add(card);
    } else {
      result.textContent = 'Пока нет. Попробуйте ещё раз или откройте разбор.';
      result.className = 'task-result is-wrong';
      card.classList.add('state-wrong');
      card.classList.remove('state-correct');
      solved.delete(card);
    }
    updateScore();
  }

  taskCards.forEach((card) => {
    const btn = card.querySelector('.check-btn');
    const input = card.querySelector('.answer-input');

    if (btn) {
      btn.addEventListener('click', () => checkCard(card));
    }

    if (input) {
      input.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          checkCard(card);
        }
      });
      input.addEventListener('input', () => {
        const result = card.querySelector('.task-result');
        // Clear "wrong" state when user edits, keep "correct" until rechecked
        if (card.classList.contains('state-wrong') && result) {
          result.textContent = '';
          result.className = 'task-result';
          card.classList.remove('state-wrong');
        }
      });
    }
  });

  updateScore();

  // Topic filter
  const filterButtons = Array.from(document.querySelectorAll('.filter-btn[data-filter]'));
  if (filterButtons.length && taskCards.length) {
    filterButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const filter = btn.dataset.filter;
        filterButtons.forEach((b) => b.classList.toggle('is-active', b === btn));
        taskCards.forEach((card) => {
          const match = filter === 'all' || card.dataset.topic === filter;
          card.hidden = !match;
        });
      });
    });
  }
})();
