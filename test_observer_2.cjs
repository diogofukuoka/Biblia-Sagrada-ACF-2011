const fs = require('fs');
let code = fs.readFileSync('index.html', 'utf8');

const t = `      async function loadSecPrevChapterScroll() {
          if (isFetchingSecPrev) return;
          const secBookSelect = document.getElementById("sec-book-select");
          if (!secBookSelect) return;
          
          const bookObj = getBookInfo(secBookSelect.value);
          if (!bookObj) return;
          
          const minRendered = Math.min(...Array.from(loadedChaptersSec));
          if (minRendered <= 1) return;
          
          const prevChap = minRendered - 1;
          isFetchingSecPrev = true;`;
const r = `      async function loadSecPrevChapterScroll() {
          console.log("loadSecPrevChapterScroll CALLED", {isFetchingSecPrev});
          if (isFetchingSecPrev) return;
          const secBookSelect = document.getElementById("sec-book-select");
          if (!secBookSelect) return;
          
          const bookObj = getBookInfo(secBookSelect.value);
          if (!bookObj) return;
          
          const minRendered = Math.min(...Array.from(loadedChaptersSec));
          console.log("minRendered", minRendered);
          if (minRendered <= 1) return;
          
          const prevChap = minRendered - 1;
          isFetchingSecPrev = true;
          console.log("Fetching prevChap", prevChap);`;
code = code.replace(t, r);
fs.writeFileSync('index.html', code);
