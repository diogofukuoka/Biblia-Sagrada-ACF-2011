const fs = require('fs');
let code = fs.readFileSync('index.html', 'utf8');

const t = `      async function loadSecPrevChapterScroll() {
          console.log("loadSecPrevChapterScroll CALLED", {isFetchingSecPrev});
          document.getElementById('sec-book-select').style.backgroundColor = 'red';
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
          console.log("Fetching prevChap", prevChap);
          
          try {
              const wrap = await buildSecChapterBlock(bookObj.name, prevChap, false);`;
              
const r = `      async function loadSecPrevChapterScroll() {
          if (isFetchingSecPrev) return;
          const secBookSelect = document.getElementById("sec-book-select");
          if (!secBookSelect) return;
          
          const bookObj = getBookInfo(secBookSelect.value);
          if (!bookObj) return;
          
          const minRendered = Math.min(...Array.from(loadedChaptersSec));
          if (minRendered <= 1) return;
          
          const prevChap = minRendered - 1;
          isFetchingSecPrev = true;
          
          try {
              const wrap = await buildSecChapterBlock(bookObj.name, prevChap, false);`;
code = code.replace(t, r);

const t2 = `      async function loadSecNextChapterScroll() {
          document.getElementById('sec-book-select').style.backgroundColor = 'blue';
          if (isFetchingSecNext) return;`;
const r2 = `      async function loadSecNextChapterScroll() {
          if (isFetchingSecNext) return;`;
code = code.replace(t2, r2);

fs.writeFileSync('index.html', code);
