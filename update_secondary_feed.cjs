const fs = require('fs');
let code = fs.readFileSync('index.html', 'utf8');

const t = `            item.innerHTML = \`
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
            });`;

const r = `            item.innerHTML = \`
              <div class="mobile-feed-header" data-chapter="\${chapter}" data-scroll-to="\${vNum}" title="Rolar texto bíblico até este versículo">\${book} \${chapter}:\${vNum}</div>
              <div class="mobile-feed-text">\${escapeHtml(vText)}</div>
              <div class="mobile-feed-editor" contenteditable="\${isAdmin ? 'true' : 'false'}" data-chapter="\${chapter}" data-verse="\${vNum}" \${isAdmin ? 'data-placeholder="Escreva seu comentário ou cole sua análise..."' : ''}>\${vNote}</div>
            \`;
            
            // Evento clique no header
            item.querySelector(".mobile-feed-header").addEventListener("click", () => {
              const formattedBook = book.toLowerCase().replace(/\\s+/g, '-');
              
              // Se tiver na view normal, apenas scroll para o elemento da DOM se ele existir
              const targetVEl = document.getElementById(\`verse-\${formattedBook}-\${chapter}-\${vNum}\`);
              if (targetVEl && document.querySelector('main.reader-container').offsetParent !== null) {
                safeScrollTo(targetVEl, true);
                document.querySelectorAll('.active-note-verse').forEach(el => el.classList.remove('active-note-verse'));
                targetVEl.classList.add("active-note-verse");
                if (window.innerWidth <= 768) closeNotesSidebar();
              } else {
                // Se a janela principal de leitura tiver escondida, precisamos setar a aba principal 
                // para exibir esse livro/cap/verso ao voltar.
                const bookObj = getBookInfo(book);
                if (bookObj) {
                  state.targetVerse = parseInt(vNum, 10);
                  state.openNoteForTarget = true;
                  updateActiveChapterState(bookObj, parseInt(chapter, 10), parseInt(vNum, 10));
                  document.body.classList.remove("is-split-notes-mode");
                }
              }
            });

            const editor = item.querySelector(".mobile-feed-editor");
            editor.addEventListener("paste", (e) => {
              const clipboardData = e.clipboardData || window.clipboardData;
              if (!clipboardData) return;
              const pastedText = clipboardData.getData("text/plain");
              if (!pastedText) return;
              e.preventDefault();
              
              const isAllSelected = document.getSelection().toString() === editor.innerText;
              const currentText = editor.innerText;
              
              const formattedHtml = typeof formatCommentToHtml === 'function' ? formatCommentToHtml(pastedText) : pastedText.replace(/\\n/g, "<br>");
              
              if (!currentText || isAllSelected) {
                editor.innerHTML = formattedHtml;
              } else {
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
            
            editor.addEventListener("focus", () => {
               currentNoteContext = { book, chapter, verse: vNum, text: vText };
            });`;

code = code.replace(t, r);
fs.writeFileSync('index.html', code);
console.log("Success replace");
