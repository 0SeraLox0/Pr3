document.addEventListener('DOMContentLoaded', () => {
  // =========================================================================
  // Задача 1. Переключатель темы
  // =========================================================================
  const pageEl = document.getElementById('page');
  const themeToggleBtn = document.getElementById('theme-toggle');
  let isDarkTheme = false;

  themeToggleBtn.addEventListener('click', () => {
    isDarkTheme = !isDarkTheme;
    pageEl.classList.toggle('dark-theme', isDarkTheme);
    themeToggleBtn.textContent = isDarkTheme ? 'Светлая тема' : 'Тёмная тема';
  });

  // =========================================================================
  // Задача 2. Счётчик символов в поле ввода
  // =========================================================================
  const charInput = document.getElementById('char-input');
  const charCounter = document.getElementById('char-counter');
  const MAX_CHARS = 100;

  charInput.addEventListener('input', () => {
    const length = charInput.value.length;
    charCounter.textContent = `Введено: ${length} / ${MAX_CHARS}`;
    charCounter.classList.toggle('over-limit', length > MAX_CHARS);
  });

  // =========================================================================
  // Задача 3. Список дел
  // =========================================================================
  const todoInput = document.getElementById('todo-input');
  const todoAddBtn = document.getElementById('todo-add');
  const todoHint = document.getElementById('todo-hint');
  const todoList = document.getElementById('todo-list');

  function addTodoItem() {
    const text = todoInput.value.trim();
    if (!text) {
      todoHint.hidden = false;
      todoInput.focus();
      return;
    }

    todoHint.hidden = true;

    const li = document.createElement('li');
    li.classList.add('todo-item');

    const span = document.createElement('span');
    span.textContent = text;

    const deleteBtn = document.createElement('button');
    deleteBtn.type = 'button';
    deleteBtn.className = 'btn btn-delete';
    deleteBtn.textContent = 'Удалить';

    li.append(span, deleteBtn);
    todoList.append(li);

    todoInput.value = '';
    todoInput.focus();
  }

  todoAddBtn.addEventListener('click', addTodoItem);

  todoInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      addTodoItem();
    }
  });

  // Делегирование событий: один обработчик на весь список для удаления нужного пункта
  todoList.addEventListener('click', (e) => {
    const deleteBtn = e.target.closest('.btn-delete');
    if (!deleteBtn) return;
    deleteBtn.closest('li').remove();
  });

  // =========================================================================
  // Задача 4. Фильтр карточек по поиску
  // =========================================================================
  const searchInput = document.getElementById('search-input');
  const fruitCards = document.querySelectorAll('.fruit-card');
  const searchEmpty = document.getElementById('search-empty');

  searchInput.addEventListener('input', () => {
    const query = searchInput.value.trim().toLowerCase();
    let visibleCount = 0;

    fruitCards.forEach((card) => {
      const name = card.textContent.toLowerCase();
      const matches = name.includes(query);
      card.hidden = !matches;
      if (matches) visibleCount += 1;
    });

    searchEmpty.hidden = visibleCount > 0;
  });

  // =========================================================================
  // Задача 5. Галерея с увеличением
  // =========================================================================
  const galleryItems = [
    {
      title: 'Рыба перевозчик',
      src: 'images/ryba-perevozchik.jpg',
    },
    {
      title: 'Свободная рыба',
      src: 'images/svobodnaya-ryba.jpg',
    },
    {
      title: 'Бисексуальная рыба',
      src: 'images/biseksualnaya-ryba.jpg',
    },
    {
      title: 'Крутая рыба',
      src: 'images/krutaya-ryba.jpg',
    },
  ];

  const thumbsGrid = document.getElementById('thumbs-grid');
  const previewImg = document.getElementById('preview-img');
  const previewCaption = document.getElementById('preview-caption');

  function setActiveImage(index) {
    const item = galleryItems[index];
    previewImg.src = item.src;
    previewImg.alt = item.title;
    previewCaption.textContent = item.title;

    const allThumbs = thumbsGrid.querySelectorAll('.thumb-btn');
    allThumbs.forEach((btn, idx) => {
      btn.classList.toggle('active', idx === index);
    });
  }

  galleryItems.forEach((item, index) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'thumb-btn';
    btn.setAttribute('aria-label', item.title);

    const img = document.createElement('img');
    img.src = item.src;
    img.alt = item.title;

    btn.append(img);
    btn.addEventListener('click', () => setActiveImage(index));
    thumbsGrid.append(btn);
  });

  // Показываем первую картинку по умолчанию
  setActiveImage(0);

  // =========================================================================
  // Задача 6. Форма с валидацией
  // =========================================================================
  const contactForm = document.getElementById('contact-form');
  const nameInput = document.getElementById('name-input');
  const emailInput = document.getElementById('email-input');
  const nameError = document.getElementById('name-error');
  const emailError = document.getElementById('email-error');
  const formSuccess = document.getElementById('form-success');

  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const nameValue = nameInput.value.trim();
    const emailValue = emailInput.value.trim();
    let hasError = false;

    // Скрываем прошлые сообщения
    nameError.hidden = true;
    emailError.hidden = true;
    formSuccess.hidden = true;

    if (!nameValue) {
      nameError.textContent = 'Введите имя.';
      nameError.hidden = false;
      hasError = true;
    }

    if (!emailValue.includes('@') || !emailValue.includes('.')) {
      emailError.textContent = 'Email должен содержать символы @ и .';
      emailError.hidden = false;
      hasError = true;
    }

    if (!hasError) {
      formSuccess.hidden = false;
      contactForm.reset();
    }
  });
});
