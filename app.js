// --- MOVIE DATABASE ---
const movies = [
    { title: "RRR", cat: "tollywood", rate: "9.2", img: "https://upload.wikimedia.org/wikipedia/en/d/d7/RRR_Poster.jpg", trailer: "https://www.youtube.com/embed/NgBoQK2AqWE", movie: "https://archive.org/download/sample-mp4-file/mp4_512kb.mp4" },
    { title: "Inception", cat: "hollywood", rate: "9.1", img: "https://upload.wikimedia.org/wikipedia/en/7/7f/Inception_ver3.jpg", trailer: "https://www.youtube.com/embed/YoHD9XEInc0", movie: "https://archive.org/download/BigBuckBunny_328/BigBuckBunny_512kb.mp4" },
    { title: "Jawan", cat: "bollywood", rate: "8.9", img: "https://upload.wikimedia.org/wikipedia/en/3/39/Jawan_film_poster.jpg", trailer: "https://www.youtube.com/embed/COv52Qyctws", movie: "https://archive.org/download/Sintel/sintel-1024-surround.mp4" },
    { title: "Leo", cat: "kollywood", rate: "8.9", img: "https://upload.wikimedia.org/wikipedia/en/c/ca/Leo_Tamil_poster.jpg", trailer: "https://www.youtube.com/embed/Po3jStA673E", movie: "https://archive.org/download/ElephantsDream/ed_1024_512kb.mp4" },
    { title: "Interstellar", cat: "hollywood", rate: "9.0", img: "https://upload.wikimedia.org/wikipedia/en/b/bc/Interstellar_film_poster.jpg", trailer: "https://www.youtube.com/embed/zSWdZVtXT7E", movie: "https://archive.org/download/sample-mp4-file/mp4_512kb.mp4" },
    { title: "Pushpa", cat: "tollywood", rate: "8.7", img: "https://upload.wikimedia.org/wikipedia/en/7/7f/Pushpa_-_The_Rise.jpg", trailer: "https://www.youtube.com/embed/Q1NKMPhP8PY", movie: "https://archive.org/download/BigBuckBunny_328/BigBuckBunny_512kb.mp4" },
    { title: "Vikram", rate: "9.1", cat: "kollywood", img: "https://upload.wikimedia.org/wikipedia/en/9/93/Vikram_2022_poster.jpg", trailer: "https://www.youtube.com/embed/OKBMclND7Z8", movie: "https://archive.org/download/Sintel/sintel-1024-surround.mp4" },
    { title: "3 Idiots", rate: "9.0", cat: "bollywood", img: "https://upload.wikimedia.org/wikipedia/en/d/df/3_idiots_poster.jpg", trailer: "https://www.youtube.com/embed/K0eDlFX9GMc", movie: "https://archive.org/download/ElephantsDream/ed_1024_512kb.mp4" }
];

// --- SELECTORS ---
const loginSec = document.getElementById('login-section');
const hubSec = document.getElementById('language-hub');
const appSec = document.getElementById('app-section');
const moviesGrid = document.getElementById('movies-grid');
const modal = document.getElementById('video-modal');
const playerWrap = document.getElementById('player-wrapper');

// --- NAVIGATION LOGIC ---
document.getElementById('login-form').addEventListener('submit', (e) => {
    e.preventDefault();
    loginSec.classList.add('hidden');
    hubSec.classList.remove('hidden');
    document.getElementById('welcome-text').innerText = `Welcome, ${document.getElementById('username').value}!`;
});

window.selectLanguage = function(category, label) {
    hubSec.classList.add('hidden');
    appSec.classList.remove('hidden');
    document.getElementById('category-title').innerText = `${label} Movies`;
    const filtered = category === 'all' ? movies : movies.filter(m => m.cat === category);
    renderMovies(filtered);
    updateNavUI(category);
};

document.getElementById('logout-btn').addEventListener('click', () => {
    appSec.classList.add('hidden');
    loginSec.classList.remove('hidden');
});

// --- RENDER MOVIES ---
function renderMovies(data) {
    moviesGrid.innerHTML = data.map(m => `
        <div class="movie-card">
            <img src="${m.img}" alt="${m.title}">
            <div class="movie-info">
                <h3>${m.title}</h3>
                <p>⭐ ${m.rate}</p>
                <div class="btn-group">
                    <button class="small-btn btn-t" onclick="playVid('${m.trailer}', 'trailer')">Trailer</button>
                    <button class="small-btn btn-p" onclick="playVid('${m.movie}', 'movie')">Watch</button>
                </div>
            </div>
        </div>
    `).join('');
}

// --- PLAYER LOGIC ---
window.playVid = function(url, type) {
    modal.classList.remove('hidden');
    if(type === 'trailer') {
        playerWrap.innerHTML = `<iframe src="${url}?autoplay=1" allow="autoplay; fullscreen"></iframe>`;
    } else {
        playerWrap.innerHTML = `<video controls autoplay><source src="${url}" type="video/mp4"></video>`;
    }
};

document.getElementById('close-modal').onclick = () => {
    modal.classList.add('hidden');
    playerWrap.innerHTML = ""; // Stop video
};

// --- SEARCH & FILTER UI ---
document.getElementById('search-bar').oninput = (e) => {
    const term = e.target.value.toLowerCase();
    renderMovies(movies.filter(m => m.title.toLowerCase().includes(term)));
};

function updateNavUI(cat) {
    document.querySelectorAll('.nav-btn').forEach(b => {
        b.classList.toggle('active', b.dataset.category === cat);
    });
}

document.getElementById('nav-filters').onclick = (e) => {
    if(e.target.classList.contains('nav-btn') && !e.target.id) {
        selectLanguage(e.target.dataset.category, e.target.innerText);
    }
};