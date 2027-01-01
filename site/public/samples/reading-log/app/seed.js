if (localStorage.getItem('reading-log') === null) {
const BOOKS = [
  { id: 1, title: '1984', author: '조지 오웰', finished: '2026-12-28', stars: 5, note: '텔레비전을 끄고 싶어졌다' },
  { id: 2, title: '운수 좋은 날', author: '현진건', finished: '2027-01-20', stars: 4, note: '제목과 반대인 하루' },
  { id: 3, title: '어린 왕자', author: '생텍쥐페리', finished: '2027-03-02', stars: 5, note: '어릴 때와 다르게 읽힌다' },
  { id: 4, title: '노인과 바다', author: '헤밍웨이', finished: '', stars: 0, note: '' },
  { id: 5, title: '동백꽃', author: '김유정', finished: '2027-05-12', stars: 4, note: '감자가 먹고 싶다' },
];
localStorage.setItem('reading-log', JSON.stringify({ version: 1, nextId: BOOKS.length + 1, books: BOOKS }));
}
