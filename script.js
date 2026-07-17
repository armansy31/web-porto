const lines = [
    { type:'cmd', text: 'Me' },
    { type:'out', text: '→ <strong>Armansyah Maulana</strong>, Teknik Informatika' },
    { type:'cmd', text: 'status' },
    { type:'out', text: '→ Mahasiswa UIN Malang, semester 7' },
    { type:'cmd', text: 'minat' },
    { type:'out', text: 'data_analyst' },
  ];

  const term = document.getElementById('termBody');
  let delay = 150;

  lines.forEach((line, i) => {
    const div = document.createElement('div');
    div.className = 'term-line';
    div.style.animationDelay = delay + 'ms';
    if(line.type === 'cmd'){
      div.innerHTML = `<span class="prompt">➜ ~</span> <span class="cmd">${line.text}</span>`;
    } else {
      div.innerHTML = `<span class="out">${line.text}</span>`;
    }
    term.appendChild(div);
    delay += 450;
  });

  const cursorLine = document.createElement('div');
  cursorLine.className = 'term-line';
  cursorLine.style.animationDelay = delay + 'ms';
  cursorLine.innerHTML = `<span class="prompt">➜ ~</span> <span class="cursor"></span>`;
  term.appendChild(cursorLine);

  // ---- Theme toggle (dark/light) ----
  const toggleBtn = document.getElementById('themeToggle');
  const root = document.documentElement;

  function applyTheme(theme){
    if(theme === 'light'){
      root.setAttribute('data-theme', 'light');
      toggleBtn.textContent = '☀';
    } else {
      root.removeAttribute('data-theme');
      toggleBtn.textContent = '☾';
    }
  }

  // Ingat pilihan terakhir user selama sesi ini berjalan (tanpa localStorage)
  let currentTheme = 'dark';
  applyTheme(currentTheme);

  toggleBtn.addEventListener('click', () => {
    currentTheme = currentTheme === 'dark' ? 'light' : 'dark';
    applyTheme(currentTheme);
  });

  // ---- Scroll reveal ----
  const revealEls = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if(entry.isIntersecting){
        entry.target.classList.add('in-view');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  revealEls.forEach(el => observer.observe(el));