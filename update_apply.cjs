const fs = require('fs');
let code = fs.readFileSync('index.html', 'utf8');

const t = `      function applySelectionAndNavigate(bookName, chapterNum, verseNum) {
        closeTopPicker();
        state.currentBook = bookName;
        state.currentChapter = chapterNum;
        state.currentVerse = verseNum || 1;
        state.targetVerse = verseNum || 1;
        state.openNoteForTarget = true; // Flag para abrir a janela de notas no desktop
        renderCurrentChapter();
        showToast(\`Indo para \${bookName} \${chapterNum}:\${verseNum || 1}\`);
      }`;

const r = `      function applySelectionAndNavigate(bookName, chapterNum, verseNum) {
        closeTopPicker();
        
        const targetSelect = document.getElementById("target-window-select");
        if (targetSelect && targetSelect.value === "secondary") {
           state.secondaryBook = bookName;
           state.secondaryChapter = chapterNum;
           state.secondaryVerse = verseNum || 1;
           
           if (!document.body.classList.contains("is-split-notes-mode")) {
               const elBtnCloseSecondary = document.getElementById("btn-close-secondary");
               const panel = document.getElementById("notes-secondary-panel");
               if (panel) {
                 panel.style.display = "flex";
                 document.body.classList.add("is-split-notes-mode");
                 if (elBtnCloseSecondary) elBtnCloseSecondary.style.display = "block";
               }
           }
           
           loadAndRenderSecondaryChapter(bookName, chapterNum).then(() => {
               const targetVEl = document.getElementById(\`mobile-feed-item-sec-\${chapterNum}-\${verseNum || 1}\`);
               if (targetVEl) {
                   setTimeout(() => {
                       targetVEl.scrollIntoView({ behavior: "smooth", block: "start" });
                       // Add a highlight flash effect
                       targetVEl.style.transition = "background-color 0.5s";
                       targetVEl.style.backgroundColor = "var(--accent-alpha)";
                       setTimeout(() => { targetVEl.style.backgroundColor = "transparent"; }, 1500);
                   }, 100);
               }
           });
           showToast(\`Carregando \${bookName} \${chapterNum}:\${verseNum || 1} na Janela 2\`);
           return;
        }

        state.currentBook = bookName;
        state.currentChapter = chapterNum;
        state.currentVerse = verseNum || 1;
        state.targetVerse = verseNum || 1;
        state.openNoteForTarget = true; // Flag para abrir a janela de notas no desktop
        renderCurrentChapter();
        showToast(\`Indo para \${bookName} \${chapterNum}:\${verseNum || 1}\`);
      }`;

code = code.replace(t, r);
fs.writeFileSync('index.html', code);
console.log("Updated applySelectionAndNavigate");
