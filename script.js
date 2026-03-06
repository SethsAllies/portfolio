const state = {
  subs: 9800000,
  views: 1800000000,
  hype: Number(localStorage.getItem('hype')) || 72,
  votes: { Roblox: 10, Horror: 5, Challenges: 6 },
  videos: [
    { title: 'Escaping the Scariest Roblox Prison', game: 'roblox', views: '2.4M' },
    { title: 'Can I Beat This Horror Obby at 3AM?', game: 'horror', views: '1.9M' },
    { title: 'Try Not To Laugh Roblox Challenge', game: 'challenge', views: '3.1M' },
    { title: 'Top 10 Secret Roblox Endings', game: 'roblox', views: '1.4M' },
    { title: 'Randomized Challenge Wheel in Roblox', game: 'challenge', views: '980K' },
    { title: 'Haunted School Story Gameplay', game: 'horror', views: '1.2M' }
  ],
  quests: [
    'Watch 1 KreekCraft video',
    'Comment on the fan wall',
    'Vote in stream poll',
    'Schedule a watch party',
    'Customize your profile'
  ]
};

const $ = (id) => document.getElementById(id);
const subCount = $('subCount');
const viewCount = $('viewCount');
const hypeMeter = $('hypeMeter');
const fanRank = $('fanRank');
const toast = $('toast');

const fmt = (n) => new Intl.NumberFormat().format(n);

function showToast(msg) {
  toast.textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 1800);
}

function updateHeroStats() {
  subCount.textContent = fmt(state.subs);
  viewCount.textContent = fmt(state.views);
  hypeMeter.textContent = `${state.hype}%`;
  fanRank.textContent = state.hype > 90 ? 'Legend' : state.hype > 75 ? 'Pro Fan' : 'Rookie';
}

function simulateGrowth() {
  setInterval(() => {
    state.subs += Math.floor(Math.random() * 13);
    state.views += Math.floor(Math.random() * 70);
    updateHeroStats();
  }, 1200);
}

function initFacts() {
  const facts = [
    'KreekCraft is known for energetic Roblox streams and fan engagement.',
    'The fan community frequently organizes challenges and watch parties.',
    'KreekCraft collaborations often trend quickly in gaming communities.',
    'Livestream highlights can become top clips within hours.'
  ];

  $('randomFact').addEventListener('click', () => {
    $('factOutput').textContent = facts[Math.floor(Math.random() * facts.length)];
  });
}

function initHypeBoost() {
  $('boostHype').addEventListener('click', () => {
    state.hype = Math.min(100, state.hype + 3);
    localStorage.setItem('hype', String(state.hype));
    updateHeroStats();
    showToast('Hype boosted!');
  });
}

function renderVideos(list) {
  $('videoGrid').innerHTML = list.map(video => `
    <article class="video-card">
      <h4>${video.title}</h4>
      <p class="video-meta">Category: ${video.game}</p>
      <p class="video-meta">Views: ${video.views}</p>
      <button onclick="window.open('https://www.youtube.com/results?search_query=${encodeURIComponent(video.title + ' kreekcraft')}', '_blank')">Find on YouTube</button>
    </article>
  `).join('');
}

function initVideoExplorer() {
  renderVideos(state.videos);

  const filterButtons = document.querySelectorAll('.filter-btn');
  const search = $('videoSearch');

  function applyFilters() {
    const active = document.querySelector('.filter-btn.active').dataset.filter;
    const term = search.value.toLowerCase().trim();

    const filtered = state.videos.filter(v => {
      const categoryMatch = active === 'all' || v.game === active;
      const termMatch = !term || v.title.toLowerCase().includes(term) || v.game.includes(term);
      return categoryMatch && termMatch;
    });

    renderVideos(filtered);
  }

  filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      filterButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      applyFilters();
    });
  });

  search.addEventListener('input', applyFilters);
}

function initPrefs() {
  const savedAccent = localStorage.getItem('accent');
  const savedName = localStorage.getItem('username');
  const savedTheme = localStorage.getItem('theme');

  if (savedAccent) {
    document.documentElement.style.setProperty('--accent', savedAccent);
    $('accentPicker').value = savedAccent;
  }

  if (savedName) {
    $('welcomeUser').textContent = `Welcome back, ${savedName}!`;
    $('usernameInput').value = savedName;
  }

  if (savedTheme === 'light') document.body.classList.add('light');

  $('savePrefs').addEventListener('click', () => {
    const color = $('accentPicker').value;
    const name = $('usernameInput').value.trim();

    document.documentElement.style.setProperty('--accent', color);
    localStorage.setItem('accent', color);

    if (name) {
      localStorage.setItem('username', name);
      $('welcomeUser').textContent = `Welcome, ${name}! Profile synced.`;
    }

    showToast('Preferences saved');
    completeQuest('Customize your profile');
  });

  $('themeToggle').addEventListener('click', () => {
    document.body.classList.toggle('light');
    localStorage.setItem('theme', document.body.classList.contains('light') ? 'light' : 'dark');
  });
}

function initWatchParty() {
  const list = $('partyList');
  const stored = JSON.parse(localStorage.getItem('parties') || '[]');

  const render = () => {
    list.innerHTML = stored.map((p, i) => `<li><strong>${new Date(p.date).toLocaleString()}</strong> — ${p.topic} <button data-remove="${i}">x</button></li>`).join('');
  };

  $('watchPartyForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const date = $('partyDate').value;
    const topic = $('partyTopic').value.trim();
    if (!date || !topic) return;
    stored.push({ date, topic });
    localStorage.setItem('parties', JSON.stringify(stored));
    render();
    e.target.reset();
    showToast('Watch party scheduled');
    completeQuest('Schedule a watch party');
  });

  list.addEventListener('click', (e) => {
    const idx = e.target.dataset.remove;
    if (idx === undefined) return;
    stored.splice(Number(idx), 1);
    localStorage.setItem('parties', JSON.stringify(stored));
    render();
  });

  render();
}

function initCountdown() {
  const nextStream = new Date(Date.now() + 1000 * 60 * 60 * 10);
  const target = $('streamCountdown');

  setInterval(() => {
    const diff = nextStream - Date.now();
    if (diff <= 0) {
      target.textContent = 'Live now!';
      return;
    }
    const h = Math.floor(diff / (1000 * 60 * 60));
    const m = Math.floor((diff / (1000 * 60)) % 60);
    const s = Math.floor((diff / 1000) % 60);
    target.textContent = `${h}h ${m}m ${s}s`;
  }, 1000);
}

function drawPoll() {
  const canvas = $('pollChart');
  const ctx = canvas.getContext('2d');
  const entries = Object.entries(state.votes);
  const max = Math.max(...entries.map(([, v]) => v));

  ctx.clearRect(0, 0, canvas.width, canvas.height);
  entries.forEach(([game, votes], i) => {
    const barWidth = (votes / max) * 210;
    const y = 20 + i * 50;
    ctx.fillStyle = '#7f4dff';
    ctx.fillRect(70, y, barWidth, 22);
    ctx.fillStyle = '#fff';
    ctx.fillText(game, 8, y + 16);
    ctx.fillText(String(votes), 285, y + 16);
  });
}

function initPoll() {
  drawPoll();
  document.querySelector('.poll-buttons').addEventListener('click', (e) => {
    const game = e.target.dataset.game;
    if (!game) return;
    state.votes[game] += 1;
    drawPoll();
    showToast(`${game} vote added`);
    completeQuest('Vote in stream poll');
  });
}

function initFanWall() {
  const list = $('fanPosts');
  const posts = JSON.parse(localStorage.getItem('fanPosts') || '[]');

  const render = () => {
    list.innerHTML = posts.map((p, i) => `<li><strong>${p.user}</strong>: ${p.text}<br><small>${new Date(p.time).toLocaleString()}</small> <button data-delete="${i}">delete</button></li>`).join('');
  };

  $('fanPostForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const text = $('fanMessage').value.trim();
    if (!text) return;
    const user = localStorage.getItem('username') || 'Anonymous Fan';
    posts.unshift({ user, text, time: Date.now() });
    localStorage.setItem('fanPosts', JSON.stringify(posts.slice(0, 12)));
    $('fanMessage').value = '';
    render();
    showToast('Posted to fan wall');
    completeQuest('Comment on the fan wall');
  });

  list.addEventListener('click', (e) => {
    const idx = e.target.dataset.delete;
    if (idx === undefined) return;
    posts.splice(Number(idx), 1);
    localStorage.setItem('fanPosts', JSON.stringify(posts));
    render();
  });

  render();
}

function completeQuest(name) {
  const done = new Set(JSON.parse(localStorage.getItem('questsDone') || '[]'));
  done.add(name);
  localStorage.setItem('questsDone', JSON.stringify([...done]));
  renderQuests();
}

function renderQuests() {
  const done = new Set(JSON.parse(localStorage.getItem('questsDone') || '[]'));
  const list = $('questList');
  list.innerHTML = state.quests.map(q => `
    <li class="${done.has(q) ? 'done' : ''}">
      <label><input type="checkbox" data-quest="${q}" ${done.has(q) ? 'checked' : ''} /> ${q}</label>
    </li>
  `).join('');

  $('questProgress').textContent = `${done.size}/${state.quests.length}`;
}

function initQuestInteractions() {
  $('questList').addEventListener('change', (e) => {
    const quest = e.target.dataset.quest;
    if (!quest) return;
    const done = new Set(JSON.parse(localStorage.getItem('questsDone') || '[]'));
    if (e.target.checked) done.add(quest);
    else done.delete(quest);
    localStorage.setItem('questsDone', JSON.stringify([...done]));
    renderQuests();
  });
}

function initDynamicToasts() {
  let intervalSec = Number(localStorage.getItem('notifInterval')) || 12;

  $('notifSpeed').value = intervalSec;
  $('savePrefs').addEventListener('click', () => {
    intervalSec = Number($('notifSpeed').value);
    localStorage.setItem('notifInterval', String(intervalSec));
  });

  setInterval(() => {
    const lines = [
      'New challenge idea trending in fan chat!',
      'Clip of the day unlocked ⚡',
      'Community poll is heating up!',
      'Fan streak bonus available now!'
    ];
    showToast(lines[Math.floor(Math.random() * lines.length)]);
  }, intervalSec * 1000);
}

function init() {
  updateHeroStats();
  simulateGrowth();
  initFacts();
  initHypeBoost();
  initVideoExplorer();
  initPrefs();
  initWatchParty();
  initCountdown();
  initPoll();
  initFanWall();
  renderQuests();
  initQuestInteractions();
  initDynamicToasts();
}

init();
