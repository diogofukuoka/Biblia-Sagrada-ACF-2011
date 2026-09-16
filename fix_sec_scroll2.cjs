const fs = require('fs');
let code = fs.readFileSync('index.html', 'utf8');

const jsTargetVars = `      const loadedChapters = new Set();
      
      let scrollObserver = null;
      let chapterObserver = null;`;

const jsReplaceVars = `      const loadedChapters = new Set();
      const loadedChaptersSec = new Set();
      
      let scrollObserver = null;
      let chapterObserver = null;
      let notesScrollObserverSec = null;
      let isFetchingSecNext = false;
      let isFetchingSecPrev = false;`;

code = code.replace(jsTargetVars, jsReplaceVars);

const funcTarget = `      // Funções auxiliares para o painel secundário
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
          
          const secVerseSelect = document.getElementById("sec-verse-select");
          if (secVerseSelect) {
             secVerseSelect.innerHTML = '<option value="">Versículo...</option>';
             secVerseSelect.style.display = "inline-block";
          }
          
          // Compatibilidade: Verses pode ser Array ou Object onde a key já é o numero do versículo real (se vier do firebase etc)
          // Vamos forçar a iteração pelo índice. Como a API e PRELOADED retornam Array, Object.values(verses) resolve isso.
          Object.values(verses).forEach((vText, index) => {
            const vNum = index + 1;
            const vKey = \`\${book}_\${chapter}_\${vNum}\`;
            
            if (secVerseSelect) {
               const opt = document.createElement("option");
               opt.value = vNum;
               opt.textContent = "v. " + vNum;
               secVerseSelect.appendChild(opt);
            }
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
      }`;

const funcReplace = `      // Funções auxiliares para o painel secundário
      async function buildSecChapterBlock(book, chapter, updateSelect = false) {
        try {
          const verses = await loadChapterVerses(book, chapter, true);
          if (!verses || Object.keys(verses).length === 0) return null;
          
          const wrap = document.createElement("div");
          wrap.className = "notes-chapter-wrapper";
          wrap.dataset.chapter = chapter;
          wrap.id = \`sec-chap-wrap-\${chapter}\`;
          
          const secVerseSelect = document.getElementById("sec-verse-select");
          if (updateSelect && secVerseSelect) {
             secVerseSelect.innerHTML = '<option value="">Versículo...</option>';
             secVerseSelect.style.display = "inline-block";
          }
          
          Object.values(verses).forEach((vText, index) => {
            const vNum = index + 1;
            const vKey = \`\${book}_\${chapter}_\${vNum}\`;
            
            if (updateSelect && secVerseSelect) {
               const opt = document.createElement("option");
               opt.value = vNum;
               opt.textContent = "v. " + vNum;
               secVerseSelect.appendChild(opt);
            }
            const vNote = userNotes[vKey] || getLocalNote(vKey) || "";
            
            const item = document.createElement("div");
            item.className = "mobile-feed-item";
            item.id = \`mobile-feed-item-sec-\${chapter}-\${vNum}\`;
            item.innerHTML = \`
                <div class="mobile-feed-header" data-chapter="\${chapter}" data-verse="\${vNum}">\${book} \${chapter}:\${vNum}</div>
                <div class="mobile-feed-text">\${escapeHtml(vText)}</div>
                <div class="mobile-feed-editor" contenteditable="\${isAdmin ? 'true' : 'false'}" data-chapter="\${chapter}" data-verse="\${vNum}" \${isAdmin ? 'data-placeholder="Escreva seu comentário ou cole sua análise..."' : ''}>\${vNote}</div>
            \`;
            
            const editor = item.querySelector(".mobile-feed-editor");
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
            
            wrap.appendChild(item);
          });
          
          return wrap;
        } catch(e) {
          console.error(e);
          return null;
        }
      }

      async function loadAndRenderSecondaryChapter(book, chapter) {
        const mobileFeed2 = document.getElementById("mobile-notes-feed-secondary");
        if (!mobileFeed2) return;
        
        mobileFeed2.innerHTML = '<div style="padding: 20px; text-align: center; color: var(--text-muted);">Carregando versículos...</div>';
        
        const wrap = await buildSecChapterBlock(book, chapter, true);
        if (wrap) {
           mobileFeed2.innerHTML = \`
              <div id="notes-sentinel-top-2" class="scroll-sentinel" style="height: 1px; width: 100%;"></div>
           \`;
           mobileFeed2.appendChild(wrap);
           
           const bottomSent = document.createElement("div");
           bottomSent.id = "notes-sentinel-bottom-2";
           bottomSent.className = "scroll-sentinel";
           bottomSent.style.cssText = "height: 1px; width: 100%;";
           mobileFeed2.appendChild(bottomSent);
           
           loadedChaptersSec.clear();
           loadedChaptersSec.add(chapter);
           
           initSecScrollObserver();
           
           // Scroll topo para resetar a posição
           mobileFeed2.scrollTop = 0;
        } else {
           mobileFeed2.innerHTML = '<div style="padding: 20px; text-align: center; color: var(--text-muted);">Sem versículos.</div>';
        }
      }
      
      function initSecScrollObserver() {
          const mobileFeed2 = document.getElementById("mobile-notes-feed-secondary");
          if (!notesScrollObserverSec && mobileFeed2) {
             notesScrollObserverSec = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                   if (entry.isIntersecting) {
                      if (entry.target.id === 'notes-sentinel-bottom-2') {
                         loadSecNextChapterScroll();
                      } else if (entry.target.id === 'notes-sentinel-top-2') {
                         loadSecPrevChapterScroll();
                      }
                   }
                });
             }, { root: mobileFeed2, rootMargin: "200px", threshold: 0 });
          }
          if (notesScrollObserverSec) {
              notesScrollObserverSec.disconnect();
              const ts = document.getElementById("notes-sentinel-top-2");
              const bs = document.getElementById("notes-sentinel-bottom-2");
              if (ts) notesScrollObserverSec.observe(ts);
              if (bs) notesScrollObserverSec.observe(bs);
          }
      }
      
      async function loadSecNextChapterScroll() {
          if (isFetchingSecNext) return;
          const secBookSelect = document.getElementById("sec-book-select");
          if (!secBookSelect) return;
          
          const bookObj = getBookInfo(secBookSelect.value);
          if (!bookObj) return;
          
          const maxRendered = Math.max(...Array.from(loadedChaptersSec));
          if (maxRendered >= bookObj.chapters) return;
          
          const nextChap = maxRendered + 1;
          isFetchingSecNext = true;
          
          const wrap = await buildSecChapterBlock(bookObj.name, nextChap, false);
          if (wrap) {
              loadedChaptersSec.add(nextChap);
              const mobileFeed2 = document.getElementById("mobile-notes-feed-secondary");
              const bottomSentinel = document.getElementById("notes-sentinel-bottom-2");
              if (bottomSentinel) {
                  mobileFeed2.insertBefore(wrap, bottomSentinel);
              } else {
                  mobileFeed2.appendChild(wrap);
              }
              initSecScrollObserver();
          }
          isFetchingSecNext = false;
      }
      
      async function loadSecPrevChapterScroll() {
          if (isFetchingSecPrev) return;
          const secBookSelect = document.getElementById("sec-book-select");
          if (!secBookSelect) return;
          
          const bookObj = getBookInfo(secBookSelect.value);
          if (!bookObj) return;
          
          const minRendered = Math.min(...Array.from(loadedChaptersSec));
          if (minRendered <= 1) return;
          
          const prevChap = minRendered - 1;
          isFetchingSecPrev = true;
          
          const wrap = await buildSecChapterBlock(bookObj.name, prevChap, false);
          if (wrap) {
              loadedChaptersSec.add(prevChap);
              const mobileFeed2 = document.getElementById("mobile-notes-feed-secondary");
              
              const oldScrollHeight = mobileFeed2.scrollHeight;
              const oldScrollTop = mobileFeed2.scrollTop;
              
              const topSentinel = document.getElementById("notes-sentinel-top-2");
              if (topSentinel && topSentinel.nextSibling) {
                  mobileFeed2.insertBefore(wrap, topSentinel.nextSibling);
              } else {
                  mobileFeed2.prepend(wrap);
              }
              
              initSecScrollObserver();
              
              const newScrollHeight = mobileFeed2.scrollHeight;
              const diff = newScrollHeight - oldScrollHeight;
              mobileFeed2.scrollTo({ top: oldScrollTop + diff, behavior: 'instant' });
          }
          isFetchingSecPrev = false;
      }`;

code = code.replace(funcTarget, funcReplace);
fs.writeFileSync('index.html', code);
console.log("Success fix sec scroll setup");
