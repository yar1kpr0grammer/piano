// Класс ноты
class Note {
    constructor(ru, en, path, color = "#454545", hotkey = null) {
        this.ru = ru;
        this.en = en;
        this.path = path;
        this.color = color;
        this.hotkey = hotkey; // клавиша на клавиатуре
    }
    play() {
        const audio = new Audio(this.path);
        audio.play();
    }
}

// Языки
const Languages = {
    EN: "EN",
    RU: "RU"
};

// Ноты (назначим клавиши от A до J)
const notes = [
    new Note("До", "C", "sounds/do.mp3", "red", "a"),
    new Note("Ре", "D", "sounds/re.mp3", "orange", "s"),
    new Note("Ми", "E", "sounds/mi.mp3", "yellow", "d"),
    new Note("Фа", "F", "sounds/fa.mp3", "green", "f"),
    new Note("Соль", "G", "sounds/sol.mp3", "lightblue", "g"),
    new Note("Ля", "A", "sounds/lja.mp3", "blue", "h"),
    new Note("Си", "B", "sounds/si.mp3", "purple", "j"),
];

let lang = Languages.EN;
const langButton = document.getElementById("lang");
const piano = document.getElementById("piano");

// Отрисовка клавиш
function renderKeys() {
    piano.innerHTML = ""; // очистка
    piano.style.gridTemplateColumns = `repeat(${notes.length}, 1fr)`;

    notes.forEach(note => {
        const key = document.createElement("button");
        key.textContent = lang === Languages.EN ? note.en : note.ru;
        key.classList.add("key");
        key.style.borderBottom = `5px solid ${note.color}`;
        key.dataset.hotkey = note.hotkey;

        key.addEventListener("click", () => {
            note.play();
            activateKey(key);
        });

        piano.appendChild(key);
    });
}

// Активация/подсветка клавиши
function activateKey(key) {
    key.classList.add("active");
    setTimeout(() => key.classList.remove("active"), 150);
}

// Переключение языка
function toggleLanguage() {
    lang = lang === Languages.EN ? Languages.RU : Languages.EN;
    langButton.textContent = lang === Languages.EN ? "🇺🇸" : "🇷🇺";
    renderKeys();
}

langButton.addEventListener("click", toggleLanguage);

// Обработка нажатий на клавиатуре
document.addEventListener("keydown", (event) => {
    const key = event.key.toLowerCase();
    const note = notes.find(n => n.hotkey === key);
    if (note) {
        note.play();
        const button = [...piano.children].find(btn => btn.dataset.hotkey === key);
        if (button) activateKey(button);
    }
});

// Первая отрисовка
renderKeys();