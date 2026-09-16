const fs = require('fs');
let code = fs.readFileSync('index.html', 'utf8');

const t1 = `      async function loadSecNextChapterScroll() {
          if (isFetchingSecNext) return;
          const secBookSelect = document.getElementById("sec-book-select");
          if (!secBookSelect) return;
          
          const bookObj = getBookInfo(secBookSelect.value);`;

const r1 = `      async function loadSecNextChapterScroll() {
          if (isFetchingSecNext) return;
          if (!state.secondaryBook) return;
          
          const bookObj = getBookInfo(state.secondaryBook);`;

code = code.replace(t1, r1);

const t2 = `      async function loadSecPrevChapterScroll() {
          if (isFetchingSecPrev) return;
          const secBookSelect = document.getElementById("sec-book-select");
          if (!secBookSelect) return;
          
          const bookObj = getBookInfo(secBookSelect.value);`;

const r2 = `      async function loadSecPrevChapterScroll() {
          if (isFetchingSecPrev) return;
          if (!state.secondaryBook) return;
          
          const bookObj = getBookInfo(state.secondaryBook);`;

code = code.replace(t2, r2);

const t3 = `      async function loadAndRenderSecondaryChapter(book, chapter) {
        const mobileFeed2 = document.getElementById("mobile-notes-feed-secondary");
        if (!mobileFeed2) return;
        
        mobileFeed2.innerHTML = '<div style="padding: 20px; text-align: center; color: var(--text-muted);">Carregando versículos...</div>';`;

const r3 = `      async function loadAndRenderSecondaryChapter(book, chapter) {
        state.secondaryBook = book;
        state.secondaryChapter = chapter;
        const mobileFeed2 = document.getElementById("mobile-notes-feed-secondary");
        if (!mobileFeed2) return;
        
        mobileFeed2.innerHTML = '<div style="padding: 20px; text-align: center; color: var(--text-muted);">Carregando versículos...</div>';`;

code = code.replace(t3, r3);

fs.writeFileSync('index.html', code);
console.log("Updated secondary scrolling to use state");
