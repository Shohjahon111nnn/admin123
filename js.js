const students = [
    { name: "NURILLOYEV MUHAMMAD", course: "Tezkor 'Kompyuter savodxonligi' kursi", rating: 5, img: "https://via.placeholder.com/100" },
    { name: "NAZAROV ELBEK", course: "'FRONT-END' 49-guruh bitiruvchisi", rating: 4, img: "https://via.placeholder.com/100" },
    { name: "ILHOMOV HASAN", course: "'FRONT-END' 49-guruh bitiruvchisi", rating: 4, img: "https://via.placeholder.com/100" },
    { name: "DEHQONOV RAVSHANBEK", course: "'FRONT-END' 49-guruh bitiruvchisi", rating: 3, img: "https://via.placeholder.com/100" },
    { name: "ERKINOV KOMRON", course: "'FRONT-END' 46-guruh bitiruvchisi", rating: 5, img: "https://via.placeholder.com/100" }
];

const authLink = document.getElementById('authLink');
const loginView = document.getElementById('loginView');
const mainView = document.getElementById('mainView');
const searchArea = document.getElementById('searchArea');
const gridBox = document.getElementById('gridBox');

let logged = false;

// Kartochkalarni chiqarish
function showCards() {
    gridBox.innerHTML = students.map(s => `
        <div class="card">
            <div class="card-header"><img src="${s.img}"><div class="ribbon">NEW</div></div>
            <div class="card-body">
                <h3>${s.name}</h3>
                <p>${s.course}</p>
                <div class="stars">${'<i class="fas fa-star"></i>'.repeat(s.rating)}</div>
            </div>
        </div>
    `).join('');
}

// Navbardagi tugma bosilganda
authLink.onclick = (e) => {
    e.preventDefault();
    if (logged) {
        logged = false;
        authLink.innerText = "SHAXSIY KABINET";
        authLink.className = "red-txt";
    } else {
        mainView.style.display = "none";
        searchArea.style.display = "none";
        loginView.style.display = "flex";
    }
};

// Kirish tugmasi
document.getElementById('entryBtn').onclick = () => {
    const user = document.getElementById('uName').value;
    const pass = document.getElementById('uPass').value;

    if (user === "admin" && pass === "admin123") {
        logged = true;
        authLink.innerText = "Log out";
        authLink.className = "blue-txt";
        
        loginView.style.display = "none";
        mainView.style.display = "block";
        searchArea.style.display = "flex";

        // Formani tozalash
        document.getElementById('uName').value = "";
        document.getElementById('uPass').value = "";
    }
    // Xato bo'lsa hech narsa qilmaydi, alert chiqmaydi
};

// Orqaga qaytish
document.getElementById('exitBtn').onclick = () => {
    loginView.style.display = "none";
    mainView.style.display = "block";
    searchArea.style.display = "flex";
};

showCards();