const fs = require('fs');
let code = fs.readFileSync('index.html', 'utf8');

const targetHTML = `                    <div style="font-size: 0.75rem; font-weight: 600; color: var(--text-muted); padding: 8px 16px; background: var(--ui-bg); border-bottom: 1px solid var(--border); display: flex; justify-content: space-between; align-items: center; z-index: 10;">
                        <span>VISUALIZAÇÃO PARALELA</span>
                        <button id="btn-close-secondary" style="background:none; border:none; color:var(--text-muted); cursor:pointer; font-size:1.2rem; line-height: 1; padding: 0 4px;" title="Fechar visão dupla">&times;</button>
                    </div>`;

const replaceHTML = `                    <div style="font-size: 0.75rem; font-weight: 600; color: var(--text-muted); padding: 8px 16px; background: var(--ui-bg); border-bottom: 1px solid var(--border); display: flex; justify-content: space-between; align-items: center; z-index: 10;">
                        <div style="display: flex; gap: 8px; align-items: center;">
                            <select id="sec-book-select" style="background: var(--bg); border: 1px solid var(--border); color: var(--text-primary); border-radius: var(--radius-sm); padding: 4px; font-size: 0.75rem; font-weight: 600; outline: none; cursor: pointer;"></select>
                            <select id="sec-chapter-select" style="background: var(--bg); border: 1px solid var(--border); color: var(--text-primary); border-radius: var(--radius-sm); padding: 4px; font-size: 0.75rem; font-weight: 600; outline: none; cursor: pointer;"></select>
                        </div>
                        <button id="btn-close-secondary" style="background:none; border:none; color:var(--text-muted); cursor:pointer; font-size:1.2rem; line-height: 1; padding: 0 4px;" title="Fechar visão dupla">&times;</button>
                    </div>`;

code = code.replace(targetHTML, replaceHTML);

const targetScrollNext = `          if (elNotesSidebar && elNotesSidebar.classList.contains("open")) {
            appendNotesChapterToFeed(bookObj.name, nextChap, false, "mobile-notes-feed");
            if (document.getElementById("mobile-notes-feed-secondary")) {
                appendNotesChapterToFeed(bookObj.name, nextChap, false, "mobile-notes-feed-secondary");
            }
          }`;

const replaceScrollNext = `          if (elNotesSidebar && elNotesSidebar.classList.contains("open")) {
            appendNotesChapterToFeed(bookObj.name, nextChap, false, "mobile-notes-feed");
          }`;

code = code.replace(targetScrollNext, replaceScrollNext);

const targetScrollPrev = `          if (elNotesSidebar && elNotesSidebar.classList.contains("open")) {
            appendNotesChapterToFeed(bookObj.name, prevChap, true, "mobile-notes-feed");
            if (document.getElementById("mobile-notes-feed-secondary")) {
                appendNotesChapterToFeed(bookObj.name, prevChap, true, "mobile-notes-feed-secondary");
            }
          }`;

const replaceScrollPrev = `          if (elNotesSidebar && elNotesSidebar.classList.contains("open")) {
            appendNotesChapterToFeed(bookObj.name, prevChap, true, "mobile-notes-feed");
          }`;

code = code.replace(targetScrollPrev, replaceScrollPrev);

const targetOpenNotes = `          if (mobileFeed2) {
             mobileFeed2.innerHTML = \`
                <div id="notes-sentinel-top-2" class="scroll-sentinel" style="height: 1px; width: 100%;"></div>
                <div id="notes-sentinel-bottom-2" class="scroll-sentinel" style="height: 1px; width: 100%;"></div>
             \`;
          }
          
          const sortedChapters = Array.from(loadedChapters).sort((a,b)=>a-b);
          for(let chap of sortedChapters) {
             appendNotesChapterToFeed(book, chap, false, "mobile-notes-feed");
             if (mobileFeed2) appendNotesChapterToFeed(book, chap, false, "mobile-notes-feed-secondary");
          }`;

const replaceOpenNotes = `          const sortedChapters = Array.from(loadedChapters).sort((a,b)=>a-b);
          for(let chap of sortedChapters) {
             appendNotesChapterToFeed(book, chap, false, "mobile-notes-feed");
          }`;

code = code.replace(targetOpenNotes, replaceOpenNotes);

const targetObserver = `          if (!window.notesScrollObserver) {
             window.notesScrollObserver = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                   if (entry.isIntersecting) {
                      if (entry.target.id === 'notes-sentinel-bottom' || entry.target.id === 'notes-sentinel-bottom-2') {
                         loadNextChapterScroll();
                      } else if (entry.target.id === 'notes-sentinel-top' || entry.target.id === 'notes-sentinel-top-2') {
                         loadPrevChapterScroll();
                      }
                   }
                });
             }, { root: null, rootMargin: "200px", threshold: 0 }); // Use viewport for both feeds as a fallback, or we can just create a separate observer
          }
          window.notesScrollObserver.disconnect();
          if (topSentinel) window.notesScrollObserver.observe(topSentinel);
          if (bottomSentinel) window.notesScrollObserver.observe(bottomSentinel);
          if (mobileFeed2) {
              const topSentinel2 = document.getElementById("notes-sentinel-top-2");
              const bottomSentinel2 = document.getElementById("notes-sentinel-bottom-2");
              if (topSentinel2) window.notesScrollObserver.observe(topSentinel2);
              if (bottomSentinel2) window.notesScrollObserver.observe(bottomSentinel2);
          }`;

const replaceObserver = `          if (!window.notesScrollObserver) {
             window.notesScrollObserver = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                   if (entry.isIntersecting) {
                      if (entry.target.id === 'notes-sentinel-bottom') {
                         loadNextChapterScroll();
                      } else if (entry.target.id === 'notes-sentinel-top') {
                         loadPrevChapterScroll();
                      }
                   }
                });
             }, { root: null, rootMargin: "200px", threshold: 0 });
          }
          window.notesScrollObserver.disconnect();
          if (topSentinel) window.notesScrollObserver.observe(topSentinel);
          if (bottomSentinel) window.notesScrollObserver.observe(bottomSentinel);`;

code = code.replace(targetObserver, replaceObserver);

const targetSplitInit = `      if (elBtnSplitNotes) {
        elBtnSplitNotes.addEventListener("click", () => {
           document.body.classList.add("is-split-notes-mode");
        });
      }`;

const replaceSplitInit = `      // Funções auxiliares para o painel secundário
      async function loadAndRenderSecondaryChapter(book, chapter) {
        const mobileFeed2 = document.getElementById("mobile-notes-feed-secondary");
        if (!mobileFeed2) return;
        
        mobileFeed2.innerHTML = '<div style="padding: 20px; text-align: center; color: var(--text-muted);">Carregando versículos...</div>';
        
        try {
          const verses = await loadChapterVerses(book, chapter, true);
          if (!verses || Object.keys(verses).length === 0) {
             mobileFeed2.innerHTML = '<div style="padding: 20px; text-align: center; color: var(--text-muted);">Sem versículos.</div>';
             return;
          }
          
          let html = '<div class="notes-chapter-wrapper">';
          Object.keys(verses).forEach(vNum => {
            const vText = verses[vNum];
            const vKey = \`\${book}_\${chapter}_\${vNum}\`;
            const vNote = userNotes[vKey] || getLocalNote(vKey) || "";
            
            html += \`
              <div class="mobile-feed-item" id="mobile-feed-item-sec-\${chapter}-\${vNum}">
                <div class="mobile-feed-header" data-chapter="\${chapter}" data-verse="\${vNum}">\${book} \${chapter}:\${vNum}</div>
                <div class="mobile-feed-text">\${escapeHtml(vText)}</div>
                <div class="mobile-feed-editor" contenteditable="\${isAdmin ? 'true' : 'false'}" data-chapter="\${chapter}" data-verse="\${vNum}" \${isAdmin ? 'data-placeholder="Escreva seu comentário ou cole sua análise..."' : ''}>\${vNote}</div>
              </div>
            \`;
          });
          html += '</div>';
          mobileFeed2.innerHTML = html;
          
          // Adicionar listeners
          const editors = mobileFeed2.querySelectorAll(".mobile-feed-editor");
          editors.forEach(editor => {
            const vNum = editor.dataset.verse;
            const vKey = \`\${book}_\${chapter}_\${vNum}\`;
            
            editor.addEventListener("paste", (e) => {
              const clipboardData = e.clipboardData || window.clipboardData;
              if (!clipboardData) return;
              const pastedText = clipboardData.getData("text/plain");
              if (!pastedText) return;
              e.preventDefault();
              if (typeof formatCommentToHtml === 'function') {
                const formattedHtml = formatCommentToHtml(pastedText);
                document.execCommand("insertHTML", false, formattedHtml);
              }
              editor.dispatchEvent(new Event('blur'));
            });
            
            editor.addEventListener("blur", (e) => {
               const noteHtml = editor.innerHTML.trim() === "<br>" ? "" : editor.innerHTML;
               if (noteHtml !== (userNotes[vKey] || "")) {
                 saveLocalNote(vKey, noteHtml);
                 userNotes[vKey] = noteHtml;
                 if (typeof updateVerseNoteIndicators === 'function') updateVerseNoteIndicators();
                 if (isAdmin && window.firebaseApp && noteHtml) {
                    const { db, doc, setDoc } = window.firebaseApp;
                    setDoc(doc(db, "comments", vKey), { text: noteHtml, updatedAt: Date.now() });
                 } else if (isAdmin && window.firebaseApp && !noteHtml) {
                    const { db, doc, deleteDoc } = window.firebaseApp;
                    deleteDoc(doc(db, "comments", vKey));
                 }
               }
            });
          });
        } catch (err) {
          mobileFeed2.innerHTML = '<div style="padding: 20px; text-align: center; color: #ef4444;">Erro ao carregar o capítulo.</div>';
        }
      }

      function updateSecChapterSelect(bookName, defaultChapter = 1) {
          const secChapSelect = document.getElementById("sec-chapter-select");
          if (!secChapSelect) return;
          
          const bookObj = getBookInfo(bookName);
          if (!bookObj) return;
          
          secChapSelect.innerHTML = "";
          for (let i = 1; i <= bookObj.chapters; i++) {
              const opt = document.createElement("option");
              opt.value = i;
              opt.textContent = "Cap. " + i;
              secChapSelect.appendChild(opt);
          }
          secChapSelect.value = defaultChapter;
          loadAndRenderSecondaryChapter(bookName, defaultChapter);
      }

      const secBookSelect = document.getElementById("sec-book-select");
      const secChapSelect = document.getElementById("sec-chapter-select");
      
      if (secBookSelect) {
          secBookSelect.addEventListener("change", (e) => {
              updateSecChapterSelect(e.target.value, 1);
          });
      }
      
      if (secChapSelect) {
          secChapSelect.addEventListener("change", (e) => {
              const bookName = secBookSelect.value;
              loadAndRenderSecondaryChapter(bookName, parseInt(e.target.value, 10));
          });
      }

      if (elBtnSplitNotes) {
        elBtnSplitNotes.addEventListener("click", () => {
           if (!document.body.classList.contains("is-split-notes-mode")) {
               document.body.classList.add("is-split-notes-mode");
               
               if (secBookSelect && secBookSelect.options.length === 0) {
                   BIBLE_BOOKS.forEach(b => {
                       const opt = document.createElement("option");
                       opt.value = b.name;
                       opt.textContent = b.name;
                       secBookSelect.appendChild(opt);
                   });
               }
               
               if (secBookSelect) {
                   const startBook = currentNoteContext ? currentNoteContext.book : state.currentBook;
                   const startChapter = currentNoteContext ? currentNoteContext.chapter : state.currentChapter;
                   secBookSelect.value = startBook;
                   updateSecChapterSelect(startBook, startChapter);
               }
           }
        });
      }`;

code = code.replace(targetSplitInit, replaceSplitInit);

fs.writeFileSync('index.html', code);
console.log("Success fix split independent chapters");
