const fs = require('fs');
let code = fs.readFileSync('index.html', 'utf8');

const t = `            // Evento clique no header
            feedItem.querySelector(".mobile-feed-header").addEventListener("click", () => {
              const formattedBook = book.toLowerCase().replace(/\\s+/g, '-');
              const targetVEl = document.getElementById(\`verse-\${formattedBook}-\${chapter}-\${vNum}\`);
              if (targetVEl) {
                safeScrollTo(targetVEl, true);
                document.querySelectorAll('.active-note-verse').forEach(el => el.classList.remove('active-note-verse'));
                targetVEl.classList.add("active-note-verse");
                if (window.innerWidth <= 768) closeNotesSidebar();
              }
            });`;

const r = `            // Evento clique no header
            feedItem.querySelector(".mobile-feed-header").addEventListener("click", () => {
              const formattedBook = book.toLowerCase().replace(/\\s+/g, '-');
              const targetVEl = document.getElementById(\`verse-\${formattedBook}-\${chapter}-\${vNum}\`);
              if (targetVEl && document.querySelector('main.reader-container').offsetParent !== null) {
                safeScrollTo(targetVEl, true);
                document.querySelectorAll('.active-note-verse').forEach(el => el.classList.remove('active-note-verse'));
                targetVEl.classList.add("active-note-verse");
                if (window.innerWidth <= 768) closeNotesSidebar();
              } else {
                const bookObj = getBookInfo(book);
                if (bookObj) {
                  state.targetVerse = parseInt(vNum, 10);
                  state.openNoteForTarget = true;
                  updateActiveChapterState(bookObj, parseInt(chapter, 10), parseInt(vNum, 10));
                  document.body.classList.remove("is-split-notes-mode");
                }
              }
            });`;

code = code.replace(t, r);
fs.writeFileSync('index.html', code);
console.log("Success update primary click");
