const pages = [
  'https://i.imgur.com/sEe5cOw.png',
  'https://i.imgur.com/6lALYJc.png',
  'https://i.imgur.com/YOYNuzW.png',
  'https://i.imgur.com/oVENrGa.png',
  'https://i.imgur.com/Dy82TwB.png',
  'https://i.imgur.com/MZegd2i.png',
  'https://i.imgur.com/PSYYmV8.png',
  'https://i.imgur.com/REuDKR7.png',
  'https://i.imgur.com/9qR6OO5.png',
  'https://i.imgur.com/5Uizc85.png',
  'https://i.imgur.com/dkWeWam.png'
];

let currentPage = 0;

const pageImg = document.getElementById('page');
const prevBtn = document.getElementById('prev');
const nextBtn = document.getElementById('next');

function updatePage() {
  pageImg.style.opacity = 0;

  setTimeout(() => {
    pageImg.src = pages[currentPage];
    pageImg.alt = 'Página ' + (currentPage + 1);
    pageImg.style.opacity = 1;
  }, 250);

  prevBtn.disabled = currentPage === 0;
  nextBtn.disabled = currentPage === pages.length - 1;
}

// Inicializa la primera página
updatePage();

// Botones
nextBtn.addEventListener('click', () => {
  if (currentPage < pages.length - 1) {
    currentPage++;
    updatePage();
  }
});

prevBtn.addEventListener('click', () => {
  if (currentPage > 0) {
    currentPage--;
    updatePage();
  }
});