// БАЗА ДАНИХ РЕАЛЬНИХ ІГОР (до 2025 року) з реальними фото
const btn = document.querySelector('.random-btn');

btn.addEventListener('click', () => {
    gtag('event', 'button_clicked');
    console.log("Дані відправлено!");
});
const games = [
    { id: 1, title: "Counter-Strike 2", year: 2023, genre: "Шутер", platform: "PC", rating: 9.2, icon: "🔫", image: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/730/capsule_616x353.jpg?t=1749053861", description: "Повне переосмислення культового шутера на рушії Source 2. Покращена фізика гранат, сітка диму, яка реагує на постріли, та абсолютно новий рейтинговий режим.", funFact: "CS2 підтримує до 128 тік на серверах, а найкращий гравець 2024 року заробив понад $1.2 млн призових!" },
    { id: 2, title: "Dota 2", year: 2013, genre: "MOBA", platform: "PC", rating: 9.0, icon: "🗡️", image: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/570/header.jpg?t=1769535998", description: "Агенти Габена, розбиті миші, клавіатури та монітори, не знаємо чому така висока оцінка, але гра не для всіх.", funFact: "The International 2024 мав призовий фонд $40 млн. Один матч може тривати від 15 хвилин до 3 годин!" },
    { id: 3, title: "Valorant", year: 2020, genre: "Шутер", platform: "PC", rating: 8.8, icon: "🎯", image: "https://www.speedrun.com/static/theme/grnn7z7r/background.jpg?v=6608fb6", description: "Тактичний шутер від Riot Games з унікальними агентами, які мають спеціальні здібності.", funFact: "Valorant має систему 'детектор чітерів' на основі ШІ, яка заблокувала понад 2 млн акаунтів!" },
    { id: 4, title: "League of Legends", year: 2009, genre: "MOBA", platform: "PC", rating: 8.9, icon: "⚔️", image: "https://egw.news/uploads/news/1/17/1739981305866_1739981305866.webp", description: "Найпопулярніша гра у світі за кількістю активних гравців. Понад 160 чемпіонів.", funFact: "Фінал чемпіонату світу 2024 дивилися понад 100 млн глядачів!" },
    { id: 5, title: "Elden Ring", year: 2022, genre: "RPG", platform: "PC", rating: 9.8, icon: "⚔️", image: "https://image.api.playstation.com/vulcan/img/rnd/202111/0506/hcFeWRVGHYK72uOw6Mn6f4Ms.jpg", description: "Гра року 2022. Відкритий світ від Hidetaka Miyazaki та Джорджа Р.Р. Мартіна. Складні боси, таємниці.", funFact: "У грі понад 100 унікальних босів, а деякі гравці проходять її за 20 хвилин!" },
    { id: 6, title: "The Witcher 3: Wild Hunt", year: 2015, genre: "RPG", platform: "PC", rating: 9.6, icon: "🐺", image: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/292030/ad9240e088f953a84aee814034c50a6a92bf4516/header.jpg?t=1768303991", description: "Шедевр від CD Projekt RED. Ґеральт шукає Цірі у величезному фентезійному світі.", funFact: "У грі 36 можливих фіналів та понад 100 годин основного сюжету!" },
    { id: 7, title: "Baldur's Gate 3", year: 2023, genre: "RPG", platform: "PC", rating: 9.7, icon: "🎲", image: "https://image.api.playstation.com/vulcan/ap/rnd/202308/1519/95cce955dc59d04e2ea5ab624a823ace14e9c5f7e24dfb8f.png", description: "RPG року. Заснована на D&D 5 редакції. Понад 170 годин геймплею, 17 000 фіналів.", funFact: "У грі понад 2 мільйони слів діалогів — довше, ніж трилогія 'Володар перснів'!" },
    { id: 8, title: "Cyberpunk 2077", year: 2020, genre: "RPG", platform: "PC", rating: 8.8, icon: "🔫", image: "https://www.overclockers.ua/content/news/games/47869-Nintendo-Switch-2-Cyberpunk-2077.jpg", description: "Кіберпанк-світ від CD Projekt RED. Після доповнення Phantom Liberty гра повністю розкрила потенціал.", funFact: "Місто Найт-Сіті повністю створене вручну — без процедурної генерації!" },
    { id: 9, title: "Red Dead Redemption 2", year: 2018, genre: "Екшн", platform: "PlayStation", rating: 9.7, icon: "🐎", image: "https://gepig.com/game_cover_460w/3905.jpg", description: "Епічний вестерн від Rockstar. Історія банди Ван дер Лінде.", funFact: "На створення гри пішло 8 років, бюджет — понад $500 млн!" },
    { id: 10, title: "God of War Ragnarök", year: 2022, genre: "Екшн", platform: "PlayStation", rating: 9.7, icon: "🪓", image: "https://media.wired.com/photos/639bf35a24c352e627eccc43/3:2/w_2560%2Cc_limit/Ragnaro%25CC%2588k-culture-ar1qdh.jpg", description: "Фінал скандинавської саги Кратоса та Атрея.", funFact: "Весь сценарій знімався без дублів — актори грали сцени повністю, як у театрі!" },
    { id: 11, title: "The Legend of Zelda: Tears of the Kingdom", year: 2023, genre: "Пригоди", platform: "Nintendo", rating: 9.8, icon: "🗡️", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTEpwCPShinRnvoR_X1jDTbG3PVmuv7wm05jA&s", description: "Продовження Breath of the Wild. Нові здібності Лінка.", funFact: "Гравці створили понад 100 000 унікальних механізмів — від літаків до меха-роботів!" },
    { id: 12, title: "Hades", year: 2020, genre: "Екшн", platform: "PC", rating: 9.4, icon: "🔥", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSBfEmUQMCoIvwf3LNYhq27y-nS13dUrqseTg&s", description: "Roguelite екшен. Спроби втекти з підземного царства.", funFact: "У грі понад 21 000 рядків діалогів, персонажі пам'ятають кожну вашу смерть!" },
    { id: 13, title: "Minecraft", year: 2011, genre: "Пісочниця", platform: "PC", rating: 9.6, icon: "⛏️", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRzcQHwXlkuy29kUPAtc4MArpaEO91kmvtsIg&s", description: "Найпродаваніша гра в історії. Безмежний світ з кубиків.", funFact: "Minecraft продався тиражем понад 300 мільйонів копій!" },
    { id: 14, title: "Disco Elysium", year: 2019, genre: "RPG", platform: "PC", rating: 9.6, icon: "🧠", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSrvV--NnkLKXXhWASPDTrFiFMOQDBDr-dbBQ&s", description: "Унікальна RPG без боїв. Детектив розслідує вбивство.", funFact: "Гра створена командою з 10 людей і профінансована на Kickstarter!" },
    { id: 15, title: "Stardew Valley", year: 2016, genre: "Симулятор", platform: "PC", rating: 9.3, icon: "🌾", image: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/220/bf3e952145c2c17c239c87e69acdc6d9625138a7/capsule_616x353.jpg?t=1745368545", description: "Затишний симулятор ферми від одного розробника.", funFact: "Гру створила одна людина за 4 роки — Ерік Бароне!" },
    { id: 16, title: "Half-Life 2", year: 2004, genre: "Шутер", platform: "PC", rating: 9.5, icon: "🔧", image: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/220/header.jpg?t=1745368545", description: "Класика шутерів від Valve. Фізика, сюжет та атмосфера.", funFact: "Розробка зайняла 6 років, фізичний рушій був революційним!" },
    { id: 17, title: "Resident Evil 4 Remake", year: 2023, genre: "Хоррор", platform: "PC", rating: 9.4, icon: "🧟", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSilBEHnhQHns-ygHT4ut4SDkaDo7y4k6fSUg&s", description: "Ремейк культової гри 2005 року.", funFact: "Розробники додали режим 'Темрява', де ліхтарик може розряджатися!" },
    { id: 18, title: "Alan Wake 2", year: 2023, genre: "Хоррор", platform: "PC", rating: 9.3, icon: "📖", image: "https://cdn1.epicgames.com/offer/c4763f236d08423eb47b4c3008779c84/EGS_AlanWake2_RemedyEntertainment_S1_2560x1440-ec44404c0b41bc457cb94cd72cf85872", description: "Повернення до темного всесвіту Remedy.", funFact: "У грі є живий музичний епізод — мюзикл про Алана Вейка!" },
    { id: 19, title: "Spider-Man 2", year: 2023, genre: "Екшн", platform: "PlayStation", rating: 9.5, icon: "🕷️", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcREwtVs0ASj9v4oQuPd8LNCMPtPqdGiqC16Zg&s", description: "Пітер Паркер та Майлз Моралес разом захищають Нью-Йорк.", funFact: "Можна перемикатися між героями будь-якої миті — навіть під час бою!" },
    { id: 20, title: "Hollow Knight", year: 2017, genre: "Пригоди", platform: "PC", rating: 9.4, icon: "🕷️", image: "https://assets.nintendo.com/image/upload/ar_16:9,c_lpad,w_1240/b_white/f_auto/q_auto/store/software/switch/70010000003208/4643fb058642335c523910f3a7910575f56372f612f7c0c9a497aaae978d3e51", description: "Шедевральний метроїдванія. Темний світ комах.", funFact: "Гру створили 3 людини, а продажі перевищили 3 млн копій!" },
    { id: 21, title: "Celeste", year: 2018, genre: "Пригоди", platform: "PC", rating: 9.3, icon: "⛰️", image: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/504230/header.jpg?t=1714089525", description: "Платформер про подолання себе та сходження на гору.", funFact: "Гра має допоміжний режим — можна сповільнити час!" },
    { id: 22, title: "Fortnite", year: 2017, genre: "Королівська битва", platform: "PC", rating: 8.5, icon: "🏆", image: "https://www.internetmatters.org/wp-content/uploads/2024/11/Fortnite-game-image.webp", description: "Найпопулярніша королівська битва у світі.", funFact: "Концерт у Fortnite зібрав понад 50 млн глядачів одночасно!" },
    { id: 23, title: "Apex Legends", year: 2019, genre: "Королівська битва", platform: "PC", rating: 8.7, icon: "🏃", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS7oaubmvPFDV8Q7OfxVVwWbUIC7aDIWtr7LA&s", description: "Швидкісна королівська битва від Respawn.", funFact: "Ідеальна пінг-система — можна грати без мікрофона!" },
    { id: 24, title: "Rainbow Six Siege", year: 2015, genre: "Шутер", platform: "PC", rating: 8.8, icon: "🛡️", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQufwV44Ee-E62EegyGJGiXtUsOG3PciGjP7Q&s", description: "Тактичний шутер від Ubisoft. Руйнівне оточення.", funFact: "Siege досі отримує оновлення через 10 років після релізу!" },
    { id: 25, title: "Tekken 8", year: 2024, genre: "Файтинг", platform: "PC", rating: 9.2, icon: "👊", image: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1778820/capsule_616x353.jpg?t=1770678135", description: "Нова частина культового файтингу.", funFact: "Фінал турніру Tekken World Tour 2024 зібрав 500 000 глядачів на Twitch!" },
    { id: 26, title: "Street Fighter 6", year: 2023, genre: "Файтинг", platform: "PC", rating: 9.1, icon: "🥊", image: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1364780/header.jpg?t=1773812087", description: "Повернення культової серії.", funFact: "Режим World Tour дозволяє навчатися у легендарних бійців!" },
    { id: 27, title: "Diablo IV", year: 2023, genre: "RPG", platform: "PC", rating: 8.7, icon: "😈", image: "https://playua.net/wp-content/uploads/2023/03/diablo-4-lilith-2.jpg", description: "Повернення культової серії action-RPG.", funFact: "У перший тиждень продажі склали $666 млн!" },
    { id: 28, title: "Starfield", year: 2023, genre: "RPG", platform: "PC", rating: 8.3, icon: "🚀", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR2wYENfrczmNuKMieI3Bsayst38ymDlFkT1g&s", description: "Космічна RPG від Bethesda. Понад 1000 планет.", funFact: "Можна побудувати власний корабель з нуля!" },
    { id: 29, title: "Final Fantasy VII Rebirth", year: 2024, genre: "RPG", platform: "PlayStation", rating: 9.4, icon: "✨", image: "https://keysforgamers.com/images/product/5/1/154565/final-fantasy-vii-rebirth-pc_icon-1200-600_1.jpg", description: "Друга частина ремейку культової FFVII.", funFact: "Понад 100 годин контенту та 20 міні-ігор!" },
    { id: 30, title: "Like a Dragon: Infinite Wealth", year: 2024, genre: "RPG", platform: "PC", rating: 9.3, icon: "🐉", image: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2072450/header.jpg?t=1763646953", description: "Пригоди Ітібана Касуги у Гаваях.", funFact: "Можна стати знаменитістю в TikTok або керувати курортом!" },
    { id: 31, title: "Persona 3 Reload", year: 2024, genre: "RPG", platform: "PC", rating: 9.2, icon: "🎭", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQqybCBC9ZTMvF6AXryHtpqLC_zOE5LPKrCjQ&s", description: "Повноцінний ремейк культової Persona 3.", funFact: "Додали епілог 'The Answer' прямо в основну гру!" },
    { id: 32, title: "Cuphead", year: 2017, genre: "Екшн", platform: "PC", rating: 9.1, icon: "☕", image: "https://assets.nintendo.com/image/upload/q_auto/f_auto/store/software/switch/70010000016330/d94d2186ef03c930392253c83c84af0c73b7e57cd902a526b09b4155a25930fe", description: "Рукописний платформер у стилі 30-х років.", funFact: "Вся анімація намальована вручну — 50 000 кадрів!" },
    { id: 33, title: "Undertale", year: 2015, genre: "RPG", platform: "PC", rating: 9.2, icon: "❤️", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSCo-9vfgme5_dALx88WhiMB4cF_XgfzRLZDA&s", description: "Унікальна RPG, де можна не вбивати ворогів.", funFact: "Гру створила одна людина — Тобі Фокс!" },
    { id: 34, title: "Portal 2", year: 2011, genre: "Головоломка", platform: "PC", rating: 9.5, icon: "🌀", image: "https://gfn.ru/media/images/wide_art_image-portal-2-90687fc9.original.jpg", description: "Геніальна головоломка від Valve. Портали, гумор, кооператив.", funFact: "GLaDOS озвучувала одна актриса — Еллен Маклейн!" },
    { id: 35, title: "BioShock Infinite", year: 2013, genre: "Шутер", platform: "PC", rating: 9.3, icon: "☁️", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTL9aa--5Hw0PvuU0n7jLazKKWFcTEAipB7jA&s", description: "Літаюче місто Колумбія, філософський сюжет.", funFact: "Гра має один з найкращих твістів в історії ігор!" }
];

// DOM елементи
const gamesGrid = document.getElementById('gamesGrid');
const searchInput = document.getElementById('searchInput');
const genreFilter = document.getElementById('genreFilter');
const platformFilter = document.getElementById('platformFilter');
const yearFilter = document.getElementById('yearFilter');
const sortFilter = document.getElementById('sortFilter');
const randomBtn = document.getElementById('randomBtn');
const gameCount = document.getElementById('gameCount');
const visibleCount = document.getElementById('visibleCount');
const totalGamesSpan = document.getElementById('totalGames');
const modal = document.getElementById('gameModal');
const modalBody = document.getElementById('modalBody');
const closeModal = document.querySelector('.close-modal');

let filteredGames = [...games];

function updateCounters() {
    gameCount.textContent = `📚 Всього в базі: ${games.length} ігор`;
    visibleCount.textContent = `🔍 Показано: ${filteredGames.length} ігор`;
    totalGamesSpan.textContent = games.length;
}

function filterGames() {
    const searchTerm = searchInput.value.toLowerCase();
    const genre = genreFilter.value;
    const platform = platformFilter.value;
    const year = yearFilter.value;
    const sortBy = sortFilter.value;
    
    filteredGames = games.filter(game => {
        const matchesSearch = game.title.toLowerCase().includes(searchTerm);
        const matchesGenre = genre === 'all' || game.genre === genre;
        const matchesPlatform = platform === 'all' || game.platform === platform;
        const matchesYear = year === 'all' || game.year.toString() === year;
        
        return matchesSearch && matchesGenre && matchesPlatform && matchesYear;
    });
    
    if (sortBy === 'rating') filteredGames.sort((a, b) => b.rating - a.rating);
    else if (sortBy === 'rating-asc') filteredGames.sort((a, b) => a.rating - b.rating);
    else if (sortBy === 'year-desc') filteredGames.sort((a, b) => b.year - a.year);
    else if (sortBy === 'year-asc') filteredGames.sort((a, b) => a.year - b.year);
    else if (sortBy === 'name') filteredGames.sort((a, b) => a.title.localeCompare(b.title));
    
    renderGames();
    updateCounters();
}

function renderGames() {
    if (filteredGames.length === 0) {
        gamesGrid.innerHTML = `<div class="no-results">😔 Нічого не знайдено. Спробуйте інші фільтри!</div>`;
        return;
    }
    
    // Формуємо HTML без жодних ком між картками
    let htmlString = '';
    for (let i = 0; i < filteredGames.length; i++) {
        const game = filteredGames[i];
        htmlString += `
            <div class="game-card" data-id="${game.id}">
                <div class="game-image">
                    <img src="${game.image}" alt="${game.title}" onerror="this.parentElement.innerHTML='<span style=\\'font-size:48px\\'>${game.icon}</span>'">
                    <span class="game-rating">⭐ ${game.rating}</span>
                    <span class="game-icon-overlay">${game.icon}</span>
                </div>
                <div class="game-info">
                    <h3 class="game-title">${escapeHtml(game.title)}</h3>
                    <div class="game-year">${game.year}</div>
                    <span class="game-genre">${game.genre}</span>
                    <div class="game-platform">🎮 ${game.platform}</div>
                </div>
            </div>
        `;
    }
    gamesGrid.innerHTML = htmlString;
    
    document.querySelectorAll('.game-card').forEach(card => {
        card.addEventListener('click', () => {
            const id = parseInt(card.dataset.id);
            const game = filteredGames.find(g => g.id === id);
            if (game) openModal(game);
        });
    });
}

// Додаткова функція для захисту від XSS
function escapeHtml(str) {
    return str.replace(/[&<>]/g, function(m) {
        if (m === '&') return '&amp;';
        if (m === '<') return '&lt;';
        if (m === '>') return '&gt;';
        return m;
    });
}

function openModal(game) {
    modalBody.innerHTML = `
        <img class="modal-game-img" src="${game.image}" alt="${game.title}" onerror="this.style.display='none'">
        <div class="modal-game-icon">${game.icon}</div>
        <h2 class="modal-game-title">${escapeHtml(game.title)}</h2>
        <div class="modal-game-meta">
            <span>📅 ${game.year}</span>
            <span>🏷️ ${game.genre}</span>
            <span>🎮 ${game.platform}</span>
            <span>⭐ Рейтинг: ${game.rating}/10</span>
        </div>
        <div class="modal-game-desc">
            <strong>📖 Опис:</strong><br>
            ${escapeHtml(game.description)}
        </div>
        <div class="modal-fact">
            <strong>💡 Цікавий факт:</strong><br>
            ${escapeHtml(game.funFact)}
        </div>
    `;
    modal.style.display = 'flex';
}

function randomGame() {
    const randomIndex = Math.floor(Math.random() * games.length);
    openModal(games[randomIndex]);
}

searchInput.addEventListener('input', filterGames);
genreFilter.addEventListener('change', filterGames);
platformFilter.addEventListener('change', filterGames);
yearFilter.addEventListener('change', filterGames);
sortFilter.addEventListener('change', filterGames);
randomBtn.addEventListener('click', randomGame);
closeModal.addEventListener('click', () => modal.style.display = 'none');
window.addEventListener('click', (e) => {
    if (e.target === modal) modal.style.display = 'none';
});

renderGames();
updateCounters();
