const KEY = 'books'; // 저장할 때 쓰는 이름
const COVERS = ['#b4432f', '#23527c', '#b07a12', '#5b3f78', '#2f6f62', '#8c2f4f', '#39434d'];

const books = JSON.parse(localStorage.getItem(KEY) ?? '[]');
const at = (id) => document.getElementById(id);

// 책 한 권을 표지 모양으로 만든다.
function makeCover(book, index) {
  const item = document.createElement('li');
  const title = document.createElement('b');
  const author = document.createElement('small');
  title.textContent = book.title;
  author.textContent = book.author;
  item.style.setProperty('--cover', COVERS[index % COVERS.length]);
  item.append(title, author);
  return item;
}

function makeEmpty() {
  const item = document.createElement('li');
  item.className = 'is-empty';
  item.textContent = '첫 책을 넣어 보세요';
  return item;
}

// 나중에 넣은 책이 앞에 온다.
function draw() {
  at('count').textContent = books.length;
  at('message').textContent = books.length === 0 ? '읽은 책이 없습니다' : `마지막 책은 “${books.at(-1).title}”`;
  at('books').replaceChildren(...(books.length === 0 ? [makeEmpty()] : books.map(makeCover).reverse()));
}

at('add').addEventListener('submit', (event) => {
  event.preventDefault();
  const title = at('title').value.trim();
  if (title === '') {
    at('title').focus();
    return;
  }
  books.push({ title, author: at('author').value.trim() });
  localStorage.setItem(KEY, JSON.stringify(books));
  event.target.reset();
  at('title').focus();
  draw();
  at('books').firstElementChild.classList.add('is-new');
});

draw();
