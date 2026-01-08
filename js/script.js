const books = [
    {title: "Пригоди Тома Соєра", genre: "Adventure", img: "img/Adventures_Tom.jpg"},
    {title: "Хатинка дядька Тома", genre: "Adventure", img: "img/Uncle_Tom.jpg"},
    {title: "Кругом світу за 80 днів", genre: "Adventure", img: "img/Around_world.jpg"},
    {title: "П'ятнадцятирічний капітан", genre: "Adventure", img: "img/Capitan_15.jpg"},
    {title: "Амулет Самарканда", genre: "Fantasy", img: "img/Amulet.jpg"},
    {title: "Око Голема", genre: "Fantasy", img: "img/The_eye.jpg"},
    {title: "Брама Птолемея", genre: "Fantasy", img: "img/Brama.jpg"},
    {title: "Гаррі Поттер і Філосовський камінь", genre: "Fantasy", img: "img/Harry_1.jpg"},
    {title: "Гаррі Поттер і Таємна кімната", genre: "Fantasy", img: "img/Harry_2.jpg"},
    {title: "Гаррі Поттер і В'язень Азкабану", genre: "Fantasy", img: "img/Harry_3.jpg"},
    {title: "Гаррі Поттер і Келих вогню", genre: "Fantasy", img: "img/Harry_4.jpg"},
    {title: "Гаррі Поттер і Орден Фенікса", genre: "Fantasy", img: "img/Harry_5.jpg"},
    {title: "Гаррі Поттер і Напівкровний принц", genre: "Fantasy", img: "img/Harry_6.jpg"},
    {title: "Гаррі Поттер і Смертельні Реліквії", genre: "Fantasy", img: "img/Harry_7.jpg"}
];
const bookList = document.getElementById("bookList");
const searchInput = document.getElementById("search-input");
const genreFilter = document.getElementById("genreFilter");
const themeToggle = document.getElementById("themeToggle");
let favorites = JSON.parse(localStorage.getItem("favorites")) || [];

function renderBooks(filteredBooks) {
    bookList.innerHTML = "";
    filteredBooks.forEach(book => {
        const div = document.createElement("div");
        div.classList.add("book-card");
        div.innerHTML = `
            <img src="${book.img}" alt="${book.title}">
            <h3>${book.title}</h3>
            <p>${book.genre}</p>
            <button class="fav-btn ${favorites.includes(book.title)  ? 'active' : ''}" data-title="${book.title}">
                ❤️ ${favorites.includes(book.title)  ? 'У вибраному' : 'Додати в обране'}
            </button>
        `;
        bookList.appendChild(div);
    });
}

function filterBooks() {
    const searchValue = searchInput.value.toLowerCase();
    const genreValue = genreFilter.value;
    const filtered = books.filter (book => {
        const matchesSearch = book.title.toLowerCase().includes(searchValue);
        const matchesGenre = genreValue === "all" || book.genre === genreValue;
        return matchesSearch && matchesGenre;
    });
    renderBooks(filtered);
    attachFavListeners();
}

searchInput.addEventListener("input", filterBooks);
genreFilter.addEventListener("change", filterBooks);
renderBooks(books);
attachFavListeners();

function attachFavListeners() {
    document.querySelectorAll(".fav-btn").forEach(btn => {
        btn.addEventListener("click", () => {
            const title = btn.dataset.title;
            if (favorites.includes(title)) {
                favorites = favorites.filter(f => f !== title);
            } else {
                favorites.push(title);
            }
            localStorage.setItem("favorites", JSON.stringify(favorites));
            filterBooks();
        });
    });
}

window.addEventListener("beforeunload", () => {
    localStorage.setItem("searchValue", searchInput.value);
    localStorage.setItem("genreValue", genreFilter.value);
})

window.addEventListener("DOMContentLoaded", () => {
    searchInput.value = localStorage.getItem("searchValue") || "";
    genreFilter.value = localStorage.getItem("genreValue") || "all";
    filterBooks();
})