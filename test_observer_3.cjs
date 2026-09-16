const fs = require('fs');
let code = fs.readFileSync('index.html', 'utf8');

const t = `      async function loadSecPrevChapterScroll() {
          console.log("loadSecPrevChapterScroll CALLED", {isFetchingSecPrev});`;
const r = `      async function loadSecPrevChapterScroll() {
          console.log("loadSecPrevChapterScroll CALLED", {isFetchingSecPrev});
          document.getElementById('sec-book-select').style.backgroundColor = 'red';`;
code = code.replace(t, r);

const t2 = `      async function loadSecNextChapterScroll() {
          if (isFetchingSecNext) return;`;
const r2 = `      async function loadSecNextChapterScroll() {
          document.getElementById('sec-book-select').style.backgroundColor = 'blue';
          if (isFetchingSecNext) return;`;
code = code.replace(t2, r2);

fs.writeFileSync('index.html', code);
