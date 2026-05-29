import React, { useState, useEffect, useRef } from 'react';

// ─── COORDENADAS DE CADA SITIO ────────────────────────────────────────────────
// Sistema de puntos: base 10 pts por respuesta correcta + hasta 5 pts bonus por proximidad
// Tramos: <500m → +5 | <2km → +4 | <10km → +3 | <50km → +2 | <200km → +1 | >200km → +0

const QUESTIONS = [
  {
    id: 1,
    image:
      'https://imgs.search.brave.com/o4wMZOP3e1UhI8ncY46EMJqCuhhbBk0il6OQPyoQNYQ/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9lc3Rh/dGljb3MtY2RuLnBy/ZW5zYWliZXJpY2Eu/ZXMvY2xpcC9iZDM2/MmM1ZC1kYWYxLTQw/YjItYmY3NC0zMGU0/ZGE3NGUxODZfYWx0/YS1saWJyZS1hc3Bl/Y3QtcmF0aW9fZGVm/YXVsdF8wLmpwZw',
    question: '¿Cómo se llama este palacio real de Sevilla?',
    options: [
      'Palacio de las Dueñas',
      'Real Alcázar de Sevilla',
      'Palacio de San Telmo',
      'Casa de Pilatos',
    ],
    correct: 1,
    fact: 'El Real Alcázar es el palacio real más antiguo en uso del mundo, declarado Patrimonio de la Humanidad por la UNESCO en 1987.',
    lat: 37.3838,
    lng: -5.9915,
    name: 'Real Alcázar',
  },
  {
    id: 2,
    image:
      'https://imgs.search.brave.com/Ke7UOvJPkj6moKguRGAtofctF3LJlyFnJtuv7IeYP68/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly90NC5m/dGNkbi5uZXQvanBn/LzA2LzE3Lzc4LzY5/LzM2MF9GXzYxNzc4/NjkyMF95SHlHeEdW/blFFNXVkbE8wc1lm/ZGVlVzJPRjl5dEQ4/Ty5qcGc',
    question: '¿Cuál es este imponente edificio religioso?',
    options: [
      'Catedral de Córdoba',
      'Catedral de Toledo',
      'Catedral de Sevilla',
      'Iglesia del Salvador',
    ],
    correct: 2,
    fact: 'La Catedral de Sevilla es la catedral gótica más grande del mundo y alberga la tumba de Cristóbal Colón.',
    lat: 37.3861,
    lng: -5.9925,
    name: 'Catedral de Sevilla',
  },
  {
    id: 3,
    image:
      'https://imgs.search.brave.com/Ng61QBzJz9i0vXO2BPW29JoipcnRd2J4OZOOUAMQmyo/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9jZG4t/aW1naXguaGVhZG91/dC5jb20vbWVkaWEv/aW1hZ2VzLzY4ZGRm/NTExZjBhMzBmNTgy/YjQyNzI2OTMwOGE2/ZmZjLTEwMTA5LXNl/dmlsbGUtc2V2aWxs/ZS1jYXRoZWRyYWwt/YW5kLWdpcmFsZGEt/c2tpcC10aGUtbGlu/ZS1ndWlkZWQtdG91/ci0wNC5qcGc_YXV0/bz1mb3JtYXQmcT05/MCZjcm9wPWZhY2Vz/JmZpdD1jcm9w',
    question: '¿Cómo se llama esta famosa torre sevillana?',
    options: [
      'Torre del Oro',
      'La Giralda',
      'Torre Sevilla',
      'Campanario de San Marcos',
    ],
    correct: 1,
    fact: 'La Giralda, construida en el siglo XII como minarete de la mezquita almohade, es el símbolo más reconocible de Sevilla.',
    lat: 37.3862,
    lng: -5.9922,
    name: 'La Giralda',
  },
  {
    id: 4,
    image:
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTGKKeuRsdPHtkp-Z-Gulau1AMMqLNyRUlOlQ&s',
    question: '¿Cuál es esta torre a orillas del Guadalquivir?',
    options: [
      'Torre del Plata',
      'Torre de los Perdigones',
      'Torre del Oro',
      'Torre de la Maestranza',
    ],
    correct: 2,
    fact: 'La Torre del Oro, construida en el siglo XIII, era parte del sistema defensivo almohade y actualmente es un museo naval.',
    lat: 37.3824,
    lng: -5.9964,
    name: 'Torre del Oro',
  },
  {
    id: 5,
    image:
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSAKQx7on0ys2WC4pQq5fQMo3I4Ml-d9EZGSw&s',
    question: '¿Cuál es esta monumental plaza sevillana?',
    options: [
      'Plaza de Toros',
      'Plaza de América',
      'Plaza Nueva',
      'Plaza de España',
    ],
    correct: 3,
    fact: 'La Plaza de España fue construida para la Exposición Iberoamericana de 1929 y es una de las más hermosas de Europa.',
    lat: 37.3772,
    lng: -5.9869,
    name: 'Plaza de España',
  },
  {
    id: 6,
    image:
      'https://media.traveler.es/photos/61376e8a030de94d067fcf8c/master/w_1600%2Cc_limit/136285.jpg',
    question: '¿Cómo se llama este pintoresco barrio?',
    options: [
      'Barrio de Triana',
      'Barrio de Santa Cruz',
      'Barrio del Arenal',
      'Barrio de la Macarena',
    ],
    correct: 1,
    fact: 'El Barrio de Santa Cruz, antiguo barrio judío, es famoso por sus callejuelas empedradas, naranjos y hermosas casas encaladas.',
    lat: 37.384,
    lng: -5.989,
    name: 'Barrio de Santa Cruz',
  },
  {
    id: 7,
    image:
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT9nLSKF0JkeUOrPXCqcGUYHXVTa8n1BD8GPg&s',
    question: '¿Cuál es este puente sobre el Guadalquivir?',
    options: [
      'Puente del Alamillo',
      'Puente de la Barqueta',
      'Puente de Triana',
      'Puente del Cachorro',
    ],
    correct: 2,
    fact: 'El Puente de Triana (Puente de Isabel II) es el más antiguo de Sevilla, construido entre 1845 y 1852, uniendo Triana con el centro.',
    lat: 37.3875,
    lng: -6.0022,
    name: 'Puente de Triana',
  },
  {
    id: 8,
    image:
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSoZJ1pqZN4XwmZQpmx1BfscfFQRivzQmjd5g&s',
    question: '¿Cómo se conoce popularmente esta estructura moderna?',
    options: [
      'El Paraguas de Sevilla',
      'Las Setas de Sevilla',
      'La Caracola',
      'El Metropol',
    ],
    correct: 1,
    fact: 'Las Setas de Sevilla (Metropol Parasol) es la estructura de madera más grande del mundo, inaugurada en 2011 en la Plaza de la Encarnación.',
    lat: 37.393,
    lng: -5.993,
    name: 'Las Setas (Metropol Parasol)',
  },
];

// ─── HELPERS DE DISTANCIA ─────────────────────────────────────────────────────
function haversineKm(lat1, lng1, lat2, lng2) {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLng = ((lng2 - lng1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLng / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

function bonusFromKm(km) {
  if (km < 0.5) return 5;
  if (km < 2) return 4;
  if (km < 10) return 3;
  if (km < 50) return 2;
  if (km < 200) return 1;
  return 0;
}

function bonusLabel(bonus) {
  const labels = [
    'Sin bonus',
    '+1 pt',
    '+2 pts',
    '+3 pts',
    '+4 pts',
    '¡Máximo! +5 pts',
  ];
  return labels[bonus] || '';
}

function bonusColor(bonus) {
  const cols = ['#555', '#8B7355', '#C9A96E', '#D4A017', '#F0C040', '#FFD700'];
  return cols[bonus] || '#555';
}

function formatDist(km) {
  return km < 1 ? `${Math.round(km * 1000)} m` : `${km.toFixed(1)} km`;
}

// ─── APP PRINCIPAL ────────────────────────────────────────────────────────────
export default function SevillaQuiz() {
  const [screen, setScreen] = useState('splash');
  const [authMode, setAuthMode] = useState('login');
  const [currentUser, setCurrentUser] = useState(null);
  const [formData, setFormData] = useState({ username: '', password: '' });
  const [formError, setFormError] = useState('');
  const [users, setUsers] = useState({});
  const [leaderboard, setLeaderboard] = useState([]);

  // Geolocation
  const [userPos, setUserPos] = useState(null); // {lat, lng}
  const [geoStatus, setGeoStatus] = useState('idle'); // idle | asking | granted | denied

  // Game
  const [questions, setQuestions] = useState([]);
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState(null);
  const [answered, setAnswered] = useState(false);
  const [score, setScore] = useState(0); // puntos totales (base + bonus)
  const [roundBonus, setRoundBonus] = useState(null); // bonus de la ronda actual
  const [roundDist, setRoundDist] = useState(null);
  const [showFact, setShowFact] = useState(false);
  const [imgLoaded, setImgLoaded] = useState(false);
  const [scoreHistory, setScoreHistory] = useState([]); // [{base,bonus,dist}]

  const MAX_BASE = 10; // pts por respuesta correcta
  const MAX_BONUS = 5;
  const MAX_SCORE_POSSIBLE = (MAX_BASE + MAX_BONUS) * 6; // 90 pts en 6 preguntas

  // ── STORAGE ──────────────────────────────────────────────────────────────
  useEffect(() => {
    loadDB();
    setTimeout(() => setScreen('auth'), 2200);
  }, []);

  async function loadDB() {
    try {
      const r = await window.storage.get('sevilla_users');
      if (r) setUsers(JSON.parse(r.value));
    } catch {}
    try {
      const r = await window.storage.get('sevilla_lb2');
      if (r) setLeaderboard(JSON.parse(r.value));
    } catch {}
  }
  async function saveUsers(u) {
    setUsers(u);
    try {
      await window.storage.set('sevilla_users', JSON.stringify(u));
    } catch {}
  }
  async function saveLb(lb) {
    setLeaderboard(lb);
    try {
      await window.storage.set('sevilla_lb2', JSON.stringify(lb));
    } catch {}
  }

  // ── AUTH ──────────────────────────────────────────────────────────────────
  function handleAuth() {
    setFormError('');
    const { username, password } = formData;
    if (!username.trim() || !password.trim()) {
      setFormError('Completa todos los campos.');
      return;
    }
    if (authMode === 'register') {
      if (users[username]) {
        setFormError('Este usuario ya existe.');
        return;
      }
      const updated = {
        ...users,
        [username]: { password, gamesPlayed: 0, bestScore: 0 },
      };
      saveUsers(updated);
      setCurrentUser(username);
      askGeo();
    } else {
      if (!users[username] || users[username].password !== password) {
        setFormError('Usuario o contraseña incorrectos.');
        return;
      }
      setCurrentUser(username);
      askGeo();
    }
  }

  // ── GEO ───────────────────────────────────────────────────────────────────
  function askGeo() {
    setScreen('geo');
    setGeoStatus('asking');
    if (!navigator.geolocation) {
      setGeoStatus('denied');
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setUserPos({ lat: pos.coords.latitude, lng: pos.coords.longitude });
        setGeoStatus('granted');
      },
      () => {
        setGeoStatus('denied');
      },
      { timeout: 8000 }
    );
  }

  function proceedWithGeo(pos) {
    startGame(pos);
  }

  // ── GAME ──────────────────────────────────────────────────────────────────
  function startGame(pos = userPos) {
    const shuffled = [...QUESTIONS].sort(() => Math.random() - 0.5).slice(0, 6);
    setQuestions(shuffled);
    setCurrent(0);
    setSelected(null);
    setAnswered(false);
    setScore(0);
    setRoundBonus(null);
    setRoundDist(null);
    setShowFact(false);
    setImgLoaded(false);
    setScoreHistory([]);
    setScreen('game');
  }

  function handleAnswer(idx) {
    if (answered) return;
    setSelected(idx);
    setAnswered(true);
    setShowFact(true);

    const q = questions[current];
    const isCorrect = idx === q.correct;

    let bonus = 0,
      distKm = null;
    if (isCorrect && userPos) {
      distKm = haversineKm(userPos.lat, userPos.lng, q.lat, q.lng);
      bonus = bonusFromKm(distKm);
    }

    const pts = isCorrect ? MAX_BASE + bonus : 0;
    setRoundBonus(isCorrect ? bonus : null);
    setRoundDist(distKm);
    setScore((s) => s + pts);
    setScoreHistory((h) => [
      ...h,
      {
        base: isCorrect ? MAX_BASE : 0,
        bonus: isCorrect ? bonus : 0,
        dist: distKm,
        correct: isCorrect,
      },
    ]);
  }

  function nextQuestion() {
    if (current + 1 >= questions.length) {
      endGame();
      return;
    }
    setCurrent((c) => c + 1);
    setSelected(null);
    setAnswered(false);
    setShowFact(false);
    setImgLoaded(false);
    setRoundBonus(null);
    setRoundDist(null);
  }

  async function endGame() {
    const u = { ...users };
    if (u[currentUser]) {
      u[currentUser].gamesPlayed = (u[currentUser].gamesPlayed || 0) + 1;
      if (score > (u[currentUser].bestScore || 0))
        u[currentUser].bestScore = score;
    }
    await saveUsers(u);

    const lb = [...leaderboard];
    const idx = lb.findIndex((e) => e.username === currentUser);
    if (idx >= 0) {
      if (score > lb[idx].best) lb[idx].best = score;
      lb[idx].games = (lb[idx].games || 0) + 1;
    } else lb.push({ username: currentUser, best: score, games: 1 });
    lb.sort((a, b) => b.best - a.best);
    await saveLb(lb.slice(0, 10));
    setScreen('result');
  }

  function logout() {
    setCurrentUser(null);
    setFormData({ username: '', password: '' });
    setFormError('');
    setUserPos(null);
    setGeoStatus('idle');
    setScreen('auth');
  }

  const q = questions[current];
  const pct = questions.length ? (current / questions.length) * 100 : 0;

  // ─── JSX ─────────────────────────────────────────────────────────────────
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,700;0,900;1,700&family=Lato:wght@300;400;700&display=swap');
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        :root {
          --oro: #D4A017; --rojo: #C0392B; --crema: #FDF6E3;
          --oscuro: #1A0A00; --verde: #27AE60; --sombra: rgba(212,160,23,0.18);
        }
        body {
          background: var(--oscuro);
          font-family: 'Lato', sans-serif;
          overflow-x: hidden;
          overflow-y: auto;
        }

        .app {
          width: 100vw;
          min-height: 100vh;
          overflow-x: hidden;
          overflow-y: auto;
          display: flex; align-items: center; justify-content: center;
        }
        .app::before {
          content: ''; position: absolute; inset: 0;
          background-image:
            repeating-linear-gradient(45deg,  rgba(212,160,23,0.03) 0px, rgba(212,160,23,0.03) 1px, transparent 1px, transparent 20px),
            repeating-linear-gradient(-45deg, rgba(212,160,23,0.03) 0px, rgba(212,160,23,0.03) 1px, transparent 1px, transparent 20px);
          pointer-events: none;
        }

        /* SPLASH */
        .splash { text-align:center; animation: fadeIn .8s ease; display:flex; flex-direction:column; align-items:center; gap:16px; }
        .splash-icon { font-size:5rem; animation: floatIcon 3s ease-in-out infinite; }
        .splash h1 { font-family:'Playfair Display',serif; font-size:clamp(2.2rem,6vw,4rem); color:var(--oro); text-shadow:0 0 40px rgba(212,160,23,.5); letter-spacing:2px; }
        .splash p  { color:#C9A96E; font-size:1.1rem; letter-spacing:4px; text-transform:uppercase; }
        .splash-bar { width:200px; height:3px; background:rgba(212,160,23,.2); border-radius:99px; overflow:hidden; margin-top:8px; }
        .splash-progress { height:100%; background:var(--oro); animation:loadBar 2s ease forwards; border-radius:99px; }
        @keyframes loadBar { from{width:0%} to{width:100%} }

        /* CARD */
        .card {
          background:rgba(26,10,0,.88); border:1px solid rgba(212,160,23,.3); border-radius:20px;
          padding:40px 36px; width:min(420px,92vw);
          box-shadow:0 30px 80px rgba(0,0,0,.6), inset 0 1px 0 rgba(212,160,23,.15);
          animation:slideUp .5s cubic-bezier(.16,1,.3,1); position:relative; overflow:hidden;
        }
        .card::before { content:''; position:absolute; top:0; left:0; right:0; height:3px; background:linear-gradient(90deg,transparent,var(--oro),transparent); }
        .card-title { font-family:'Playfair Display',serif; font-size:1.8rem; color:var(--oro); text-align:center; margin-bottom:6px; }
        .card-sub   { text-align:center; color:#8B7355; font-size:.85rem; margin-bottom:28px; letter-spacing:1px; }
        .tab-row { display:flex; margin-bottom:28px; border:1px solid rgba(212,160,23,.2); border-radius:10px; overflow:hidden; }
        .tab { flex:1; padding:10px; border:none; cursor:pointer; font-family:'Lato',sans-serif; font-size:.9rem; font-weight:700; letter-spacing:1px; text-transform:uppercase; transition:all .3s; }
        .tab.active { background:var(--oro); color:var(--oscuro); }
        .tab:not(.active) { background:transparent; color:#8B7355; }
        .tab:not(.active):hover { background:rgba(212,160,23,.1); color:var(--oro); }
        .field { margin-bottom:18px; }
        .field label { display:block; color:#C9A96E; font-size:.78rem; letter-spacing:2px; text-transform:uppercase; margin-bottom:7px; }
        .field input { width:100%; padding:12px 16px; background:rgba(255,255,255,.04); border:1px solid rgba(212,160,23,.2); border-radius:10px; color:var(--crema); font-family:'Lato',sans-serif; font-size:1rem; transition:border-color .3s,box-shadow .3s; outline:none; }
        .field input:focus { border-color:var(--oro); box-shadow:0 0 0 3px rgba(212,160,23,.12); }
        .error-msg { color:#E74C3C; font-size:.82rem; margin-bottom:14px; text-align:center; }
        .btn-primary { width:100%; padding:14px; background:linear-gradient(135deg,#D4A017,#B8860B); border:none; border-radius:10px; color:var(--oscuro); font-family:'Lato',sans-serif; font-size:1rem; font-weight:700; letter-spacing:2px; text-transform:uppercase; cursor:pointer; transition:all .3s; box-shadow:0 4px 20px rgba(212,160,23,.25); }
        .btn-primary:hover { transform:translateY(-2px); box-shadow:0 8px 30px rgba(212,160,23,.4); }

        /* GEO SCREEN */
        .geo-card { animation:slideUp .5s cubic-bezier(.16,1,.3,1); }
        .geo-icon { font-size:3.5rem; text-align:center; margin-bottom:12px; }
        .geo-title { font-family:'Playfair Display',serif; font-size:1.5rem; color:var(--oro); text-align:center; margin-bottom:8px; }
        .geo-body  { color:#C9A96E; font-size:.9rem; text-align:center; line-height:1.7; margin-bottom:24px; }
        .geo-tiers { display:flex; flex-direction:column; gap:7px; margin-bottom:24px; }
        .geo-tier  { display:flex; align-items:center; gap:12px; padding:8px 14px; border-radius:10px; background:rgba(255,255,255,.03); border:1px solid rgba(255,255,255,.06); }
        .geo-tier-dot { width:10px; height:10px; border-radius:50%; flex-shrink:0; }
        .geo-tier-label { color:#C9A96E; font-size:.82rem; flex:1; }
        .geo-tier-pts { font-weight:700; font-size:.9rem; }
        .geo-status { text-align:center; color:#8B7355; font-size:.85rem; margin-bottom:16px; }
        .spinner { display:inline-block; width:16px; height:16px; border:2px solid rgba(212,160,23,.3); border-top-color:var(--oro); border-radius:50%; animation:spin .8s linear infinite; margin-right:6px; vertical-align:middle; }
        @keyframes spin { to { transform:rotate(360deg) } }
        .btn-skip { width:100%; padding:11px; background:transparent; border:1px solid rgba(212,160,23,.25); border-radius:10px; color:#8B7355; font-family:'Lato',sans-serif; font-size:.85rem; cursor:pointer; transition:all .3s; margin-top:8px; }
        .btn-skip:hover { border-color:rgba(212,160,23,.5); color:#C9A96E; }

        /* GAME */
        .game-wrap { width:min(720px,96vw); animation:fadeIn .4s ease; }
        .game-header { display:flex; justify-content:space-between; align-items:center; margin-bottom:16px; flex-wrap:wrap; gap:8px; }
        .game-logo { font-family:'Playfair Display',serif; font-size:1.2rem; color:var(--oro); letter-spacing:1px; }
        .game-meta  { display:flex; gap:10px; align-items:center; flex-wrap:wrap; }
        .score-badge { background:rgba(212,160,23,.15); border:1px solid rgba(212,160,23,.3); padding:5px 13px; border-radius:99px; color:var(--oro); font-size:.85rem; font-weight:700; }
        .geo-badge { background:rgba(39,174,96,.12); border:1px solid rgba(39,174,96,.3); padding:5px 13px; border-radius:99px; color:#2ECC71; font-size:.78rem; }
        .btn-logout { background:rgba(192,57,43,.15); border:1px solid rgba(192,57,43,.3); color:#E74C3C; padding:5px 13px; border-radius:99px; font-size:.78rem; cursor:pointer; transition:all .3s; }
        .btn-logout:hover { background:rgba(192,57,43,.3); }

        .progress-bar { height:4px; background:rgba(255,255,255,.07); border-radius:99px; margin-bottom:16px; overflow:hidden; }
        .progress-fill { height:100%; background:linear-gradient(90deg,var(--rojo),var(--oro)); border-radius:99px; transition:width .5s ease; }

        .game-card { background:rgba(26,10,0,.82); border:1px solid rgba(212,160,23,.2); border-radius:20px; overflow:hidden; box-shadow:0 20px 60px rgba(0,0,0,.5); }
        .img-wrap { position:relative; height:240px; background:#0D0500; overflow:hidden; }
        .img-wrap img { width:100%; height:100%; object-fit:cover; transition:opacity .5s; }
        .img-overlay { position:absolute; inset:0; background:linear-gradient(to bottom,transparent 50%,rgba(26,10,0,.95) 100%); }
        .q-num { position:absolute; top:12px; left:12px; background:rgba(26,10,0,.75); border:1px solid rgba(212,160,23,.4); color:var(--oro); font-size:.75rem; font-weight:700; padding:4px 12px; border-radius:99px; letter-spacing:2px; text-transform:uppercase; }
        .pts-badge { position:absolute; top:12px; right:12px; background:rgba(26,10,0,.75); border:1px solid rgba(212,160,23,.3); color:var(--oro); font-size:.75rem; padding:4px 12px; border-radius:99px; }

        .question-text { padding:18px 22px 12px; font-family:'Playfair Display',serif; font-size:1.2rem; color:var(--crema); line-height:1.5; }

        .options { display:grid; grid-template-columns:1fr 1fr; gap:9px; padding:0 22px 18px; }
        @media(max-width:480px){ .options { grid-template-columns:1fr; } }
        .option { padding:11px 15px; background:rgba(255,255,255,.04); border:1px solid rgba(212,160,23,.15); border-radius:12px; color:#C9A96E; font-family:'Lato',sans-serif; font-size:.9rem; cursor:pointer; transition:all .25s; text-align:left; }
        .option:hover:not(:disabled) { border-color:rgba(212,160,23,.5); background:rgba(212,160,23,.08); color:var(--crema); transform:translateX(4px); }
        .option:disabled { cursor:default; }
        .option.correct { background:rgba(39,174,96,.2); border-color:#27AE60; color:#2ECC71; }
        .option.wrong   { background:rgba(192,57,43,.2); border-color:var(--rojo); color:#E74C3C; }
        .option.dimmed  { opacity:.35; }

        /* BONUS REVEAL */
        .bonus-reveal {
          margin:0 22px 14px; padding:14px 18px; border-radius:14px;
          border:1px solid rgba(212,160,23,.25);
          background:rgba(212,160,23,.05);
          animation:slideUp .4s ease;
          display:flex; align-items:flex-start; gap:14px; flex-wrap:wrap;
        }
        .bonus-left { flex:1; min-width:160px; }
        .bonus-title { font-size:.75rem; letter-spacing:2px; text-transform:uppercase; color:#8B7355; margin-bottom:8px; }
        .bonus-row { display:flex; align-items:center; gap:10px; margin-bottom:5px; }
        .bonus-pts { font-family:'Playfair Display',serif; font-size:1.6rem; font-weight:900; }
        .bonus-breakdown { font-size:.8rem; color:#8B7355; }
        .dist-pill { display:inline-flex; align-items:center; gap:6px; background:rgba(255,255,255,.05); border:1px solid rgba(255,255,255,.1); padding:4px 12px; border-radius:99px; font-size:.8rem; color:#C9A96E; margin-top:4px; }
        .bonus-bar-wrap { flex:1; min-width:120px; padding-top:4px; }
        .bonus-bar-label { font-size:.72rem; color:#8B7355; margin-bottom:6px; letter-spacing:1px; text-transform:uppercase; }
        .bonus-bar-bg { height:8px; background:rgba(255,255,255,.06); border-radius:99px; overflow:hidden; }
        .bonus-bar-fill { height:100%; border-radius:99px; transition:width .8s cubic-bezier(.16,1,.3,1); }
        .bonus-tiers-mini { display:flex; justify-content:space-between; margin-top:5px; }
        .bonus-tiers-mini span { font-size:.65rem; color:#555; }

        .fact-box { margin:0 22px 16px; padding:12px 16px; background:rgba(212,160,23,.06); border-left:3px solid var(--oro); border-radius:0 10px 10px 0; color:#C9A96E; font-size:.86rem; line-height:1.6; animation:slideUp .4s ease; }
        .fact-box strong { color:var(--oro); }

        .btn-next { display:block; width:calc(100% - 44px); margin:0 22px 22px; padding:12px; background:linear-gradient(135deg,#D4A017,#B8860B); border:none; border-radius:12px; color:var(--oscuro); font-family:'Lato',sans-serif; font-size:.9rem; font-weight:700; letter-spacing:2px; text-transform:uppercase; cursor:pointer; transition:all .3s; }
        .btn-next:hover { transform:translateY(-2px); box-shadow:0 8px 25px rgba(212,160,23,.35); }

        /* RESULT */
        .result-wrap { width:min(540px,94vw); animation:slideUp .5s cubic-bezier(.16,1,.3,1); max-height:100vh; overflow-y:auto; }
        .result-wrap::-webkit-scrollbar { width:4px; }
        .result-wrap::-webkit-scrollbar-thumb { background:rgba(212,160,23,.3); border-radius:99px; }
        .result-card { background:rgba(26,10,0,.9); border:1px solid rgba(212,160,23,.3); border-radius:20px; padding:32px 28px; box-shadow:0 30px 80px rgba(0,0,0,.6); position:relative; overflow:hidden; }
        .result-card::before { content:''; position:absolute; top:0; left:0; right:0; height:3px; background:linear-gradient(90deg,transparent,var(--oro),transparent); }
        .result-emoji { font-size:3rem; text-align:center; margin-bottom:8px; }
        .result-title { font-family:'Playfair Display',serif; font-size:1.7rem; color:var(--oro); text-align:center; margin-bottom:5px; }
        .result-sub { text-align:center; color:#8B7355; margin-bottom:18px; font-size:.88rem; }
        .result-score { text-align:center; font-family:'Playfair Display',serif; font-size:3.5rem; color:var(--oro); font-weight:900; text-shadow:0 0 40px rgba(212,160,23,.5); }
        .result-score span { font-size:1.3rem; color:#8B7355; }
        .result-label { text-align:center; color:#C9A96E; margin-bottom:20px; font-size:.82rem; letter-spacing:2px; text-transform:uppercase; }

        /* Score breakdown */
        .breakdown-title { color:var(--oro); font-size:.75rem; letter-spacing:3px; text-transform:uppercase; margin-bottom:10px; display:flex; align-items:center; gap:8px; }
        .breakdown-title::after { content:''; flex:1; height:1px; background:rgba(212,160,23,.2); }
        .breakdown-row { display:flex; align-items:center; gap:8px; padding:7px 0; border-bottom:1px solid rgba(255,255,255,.04); font-size:.83rem; }
        .breakdown-row:last-child { border-bottom:none; }
        .br-q { color:#555; width:20px; flex-shrink:0; }
        .br-correct { color:#2ECC71; }
        .br-wrong   { color:#E74C3C; }
        .br-pts { margin-left:auto; font-weight:700; color:var(--oro); }
        .br-bonus { font-size:.75rem; color:#8B7355; }
        .br-dist  { font-size:.72rem; color:#555; margin-left:4px; }

        .lb-title { color:var(--oro); font-size:.75rem; letter-spacing:3px; text-transform:uppercase; margin:18px 0 10px; display:flex; align-items:center; gap:8px; }
        .lb-title::after { content:''; flex:1; height:1px; background:rgba(212,160,23,.2); }
        .lb-row { display:flex; align-items:center; padding:7px 0; border-bottom:1px solid rgba(255,255,255,.04); color:#C9A96E; font-size:.85rem; }
        .lb-row:last-child { border-bottom:none; }
        .lb-rank { color:var(--oro); font-weight:700; width:26px; }
        .lb-user { flex:1; margin-left:8px; }
        .lb-row.me .lb-user { color:#FFD700; }
        .lb-score { font-weight:700; font-size:.82rem; color:#8B7355; }

        .result-actions { display:flex; gap:12px; margin-top:20px; }
        .btn-play-again { flex:1; padding:13px; background:linear-gradient(135deg,#D4A017,#B8860B); border:none; border-radius:12px; color:var(--oscuro); font-family:'Lato',sans-serif; font-size:.9rem; font-weight:700; letter-spacing:2px; text-transform:uppercase; cursor:pointer; transition:all .3s; }
        .btn-play-again:hover { transform:translateY(-2px); box-shadow:0 8px 25px rgba(212,160,23,.35); }
        .btn-salir { padding:13px 18px; background:rgba(192,57,43,.15); border:1px solid rgba(192,57,43,.3); border-radius:12px; color:#E74C3C; font-family:'Lato',sans-serif; font-size:.9rem; font-weight:700; cursor:pointer; transition:all .3s; }
        .btn-salir:hover { background:rgba(192,57,43,.3); }

        @keyframes fadeIn  { from{opacity:0} to{opacity:1} }
        @keyframes slideUp { from{opacity:0;transform:translateY(28px)} to{opacity:1;transform:translateY(0)} }
        @keyframes floatIcon { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-14px)} }
      `}</style>

      <div className="app">
        {/* ── SPLASH ── */}
        {screen === 'splash' && (
          <div className="splash">
            <div className="splash-icon">🌹</div>
            <h1>Sevilla Quiz</h1>
            <p>¿Conoces sus secretos?</p>
            <div className="splash-bar">
              <div className="splash-progress" />
            </div>
          </div>
        )}

        {/* ── AUTH ── */}
        {screen === 'auth' && (
          <div className="card">
            <div className="card-title">🌹 Sevilla Quiz</div>
            <div className="card-sub">Demuestra cuánto conoces la ciudad</div>
            <div className="tab-row">
              <button
                className={`tab ${authMode === 'login' ? 'active' : ''}`}
                onClick={() => {
                  setAuthMode('login');
                  setFormError('');
                }}
              >
                Entrar
              </button>
              <button
                className={`tab ${authMode === 'register' ? 'active' : ''}`}
                onClick={() => {
                  setAuthMode('register');
                  setFormError('');
                }}
              >
                Registrarse
              </button>
            </div>
            <div className="field">
              <label>Usuario</label>
              <input
                type="text"
                placeholder="Tu nombre de usuario"
                value={formData.username}
                onChange={(e) =>
                  setFormData((f) => ({ ...f, username: e.target.value }))
                }
                onKeyDown={(e) => e.key === 'Enter' && handleAuth()}
              />
            </div>
            <div className="field">
              <label>Contraseña</label>
              <input
                type="password"
                placeholder="Tu contraseña"
                value={formData.password}
                onChange={(e) =>
                  setFormData((f) => ({ ...f, password: e.target.value }))
                }
                onKeyDown={(e) => e.key === 'Enter' && handleAuth()}
              />
            </div>
            {formError && <div className="error-msg">⚠ {formError}</div>}
            <button className="btn-primary" onClick={handleAuth}>
              {authMode === 'login' ? '¡A jugar! →' : 'Crear cuenta →'}
            </button>
          </div>
        )}

        {/* ── GEO SCREEN ── */}
        {screen === 'geo' && (
          <div className="card geo-card" style={{ maxWidth: 400 }}>
            <div className="geo-icon">📍</div>
            <div className="geo-title">Bonus de proximidad</div>
            <div className="geo-body">
              Cuanto más cerca estés de cada monumento,
              <br />
              ¡más puntos extra ganas por respuesta correcta!
            </div>
            <div className="geo-tiers">
              {[
                { km: '< 500 m', pts: '+5 pts', col: '#FFD700' },
                { km: '< 2 km', pts: '+4 pts', col: '#F0C040' },
                { km: '< 10 km', pts: '+3 pts', col: '#D4A017' },
                { km: '< 50 km', pts: '+2 pts', col: '#C9A96E' },
                { km: '< 200 km', pts: '+1 pt', col: '#8B7355' },
                { km: '> 200 km', pts: '+0 pts', col: '#444' },
              ].map((t) => (
                <div className="geo-tier" key={t.km}>
                  <div className="geo-tier-dot" style={{ background: t.col }} />
                  <div className="geo-tier-label">{t.km} del monumento</div>
                  <div className="geo-tier-pts" style={{ color: t.col }}>
                    {t.pts}
                  </div>
                </div>
              ))}
            </div>

            {geoStatus === 'asking' && (
              <div className="geo-status">
                <span className="spinner" />
                Obteniendo ubicación…
              </div>
            )}
            {geoStatus === 'granted' && (
              <>
                <div className="geo-status" style={{ color: '#2ECC71' }}>
                  ✓ Ubicación obtenida
                </div>
                <button
                  className="btn-primary"
                  onClick={() => proceedWithGeo(userPos)}
                >
                  ¡Empezar con bonus! →
                </button>
              </>
            )}
            {geoStatus === 'denied' && (
              <>
                <div className="geo-status" style={{ color: '#E74C3C' }}>
                  ✗ Ubicación no disponible — jugarás sin bonus
                </div>
                <button className="btn-primary" onClick={() => startGame(null)}>
                  Jugar sin bonus →
                </button>
              </>
            )}
            <button className="btn-skip" onClick={() => startGame(null)}>
              Saltar y jugar sin bonus
            </button>
          </div>
        )}

        {/* ── GAME ── */}
        {screen === 'game' && q && (
          <div className="game-wrap">
            <div className="game-header">
              <div className="game-logo">🌹 Sevilla Quiz</div>
              <div className="game-meta">
                <div className="score-badge">⭐ {score} pts</div>
                {userPos && <div className="geo-badge">📍 Bonus activo</div>}
                <div style={{ color: '#8B7355', fontSize: '.78rem' }}>
                  👤 {currentUser}
                </div>
                <button className="btn-logout" onClick={logout}>
                  Salir
                </button>
              </div>
            </div>

            <div className="progress-bar">
              <div className="progress-fill" style={{ width: `${pct}%` }} />
            </div>

            <div className="game-card">
              <div className="img-wrap">
                <img
                  src={q.image}
                  alt="Sitio de Sevilla"
                  style={{ opacity: imgLoaded ? 1 : 0 }}
                  onLoad={() => setImgLoaded(true)}
                />
                <div className="img-overlay" />
                <div className="q-num">
                  Pregunta {current + 1} de {questions.length}
                </div>
                <div className="pts-badge">
                  ✓ {MAX_BASE} pts {userPos ? `+ hasta ${MAX_BONUS} bonus` : ''}
                </div>
              </div>

              <div className="question-text">{q.question}</div>

              <div className="options">
                {q.options.map((opt, i) => {
                  let cls = 'option';
                  if (answered) {
                    if (i === q.correct) cls += ' correct';
                    else if (i === selected) cls += ' wrong';
                    else cls += ' dimmed';
                  }
                  return (
                    <button
                      key={i}
                      className={cls}
                      onClick={() => handleAnswer(i)}
                      disabled={answered}
                    >
                      <span style={{ marginRight: 8, opacity: 0.5 }}>
                        {['A', 'B', 'C', 'D'][i]}.
                      </span>
                      {opt}
                    </button>
                  );
                })}
              </div>

              {/* BONUS REVEAL */}
              {answered && selected === q.correct && (
                <div className="bonus-reveal">
                  <div className="bonus-left">
                    <div className="bonus-title">Puntuación obtenida</div>
                    <div className="bonus-row">
                      <div
                        className="bonus-pts"
                        style={{
                          color:
                            roundBonus > 0 ? bonusColor(roundBonus) : '#2ECC71',
                        }}
                      >
                        +{MAX_BASE + (roundBonus || 0)}
                      </div>
                      <div>
                        <div className="bonus-breakdown">
                          {MAX_BASE} base
                          {roundBonus > 0 ? ` + ${roundBonus} bonus` : ''}
                        </div>
                        {roundDist !== null && (
                          <div className="dist-pill">
                            📍 {formatDist(roundDist)} de {q.name}
                          </div>
                        )}
                        {!userPos && (
                          <div
                            style={{
                              fontSize: '.75rem',
                              color: '#555',
                              marginTop: 4,
                            }}
                          >
                            Sin bonus (sin GPS)
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                  {userPos && (
                    <div className="bonus-bar-wrap">
                      <div className="bonus-bar-label">Bonus distancia</div>
                      <div className="bonus-bar-bg">
                        <div
                          className="bonus-bar-fill"
                          style={{
                            width: `${((roundBonus || 0) / MAX_BONUS) * 100}%`,
                            background: bonusColor(roundBonus || 0),
                          }}
                        />
                      </div>
                      <div className="bonus-tiers-mini">
                        {[0, 1, 2, 3, 4, 5].map((v) => (
                          <span
                            key={v}
                            style={{
                              color:
                                v === (roundBonus || 0)
                                  ? bonusColor(v)
                                  : '#333',
                              fontWeight: v === (roundBonus || 0) ? 700 : 400,
                            }}
                          >
                            {v === 5 ? '🏅' : v}
                          </span>
                        ))}
                      </div>
                      <div
                        style={{
                          fontSize: '.75rem',
                          color: bonusColor(roundBonus || 0),
                          marginTop: 6,
                          fontWeight: 700,
                        }}
                      >
                        {bonusLabel(roundBonus || 0)}
                      </div>
                    </div>
                  )}
                </div>
              )}
              {answered && selected !== q.correct && (
                <div
                  className="bonus-reveal"
                  style={{
                    borderColor: 'rgba(192,57,43,.25)',
                    background: 'rgba(192,57,43,.04)',
                  }}
                >
                  <div style={{ color: '#E74C3C', fontSize: '.85rem' }}>
                    ✗ Respuesta incorrecta — 0 puntos esta ronda
                    {userPos && roundDist !== null && (
                      <div className="dist-pill" style={{ marginTop: 6 }}>
                        📍 {formatDist(roundDist)} de {q.name}
                      </div>
                    )}
                  </div>
                </div>
              )}

              {showFact && (
                <div className="fact-box">
                  <strong>💡 Sabías que… </strong>
                  {q.fact}
                </div>
              )}

              {answered && (
                <button className="btn-next" onClick={nextQuestion}>
                  {current + 1 >= questions.length
                    ? 'Ver resultados →'
                    : 'Siguiente →'}
                </button>
              )}
            </div>
          </div>
        )}

        {/* ── RESULT ── */}
        {screen === 'result' && (
          <div className="result-wrap">
            <div className="result-card">
              <div className="result-emoji">
                {score >= 55 ? '🏆' : score >= 35 ? '🌹' : '📚'}
              </div>
              <div className="result-title">
                {score >= 55
                  ? '¡Experto Sevillano!'
                  : score >= 35
                  ? '¡Buen Conocedor!'
                  : 'Sigue Aprendiendo'}
              </div>
              <div className="result-sub">Fin del quiz, {currentUser}</div>
              <div className="result-score">
                {score}
                <span> / {MAX_SCORE_POSSIBLE} pts</span>
              </div>
              <div className="result-label">
                {userPos
                  ? 'puntuación con bonus de proximidad'
                  : 'puntuación sin bonus (GPS no disponible)'}
              </div>

              {/* Desglose por pregunta */}
              {scoreHistory.length > 0 && (
                <>
                  <div className="breakdown-title">Desglose de puntos</div>
                  {scoreHistory.map((h, i) => (
                    <div className="breakdown-row" key={i}>
                      <div className="br-q">Q{i + 1}</div>
                      {h.correct ? (
                        <div className="br-correct">✓ Correcta</div>
                      ) : (
                        <div className="br-wrong">✗ Incorrecta</div>
                      )}
                      {h.correct && h.bonus > 0 && (
                        <div className="br-bonus">📍{bonusLabel(h.bonus)}</div>
                      )}
                      {h.dist !== null && (
                        <div className="br-dist">{formatDist(h.dist)}</div>
                      )}
                      <div className="br-pts">+{h.base + h.bonus}</div>
                    </div>
                  ))}
                </>
              )}

              {leaderboard.length > 0 && (
                <>
                  <div className="lb-title">🏅 Clasificación</div>
                  {leaderboard.slice(0, 6).map((e, i) => (
                    <div
                      key={e.username}
                      className={`lb-row ${
                        e.username === currentUser ? 'me' : ''
                      }`}
                    >
                      <div className="lb-rank">
                        {i === 0
                          ? '🥇'
                          : i === 1
                          ? '🥈'
                          : i === 2
                          ? '🥉'
                          : `${i + 1}.`}
                      </div>
                      <div className="lb-user">{e.username}</div>
                      <div className="lb-score">{e.best} pts mejor</div>
                    </div>
                  ))}
                </>
              )}

              <div className="result-actions">
                <button className="btn-play-again" onClick={() => askGeo()}>
                  Jugar de nuevo →
                </button>
                <button className="btn-salir" onClick={logout}>
                  Salir
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
