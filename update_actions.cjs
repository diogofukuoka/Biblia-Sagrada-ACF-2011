const fs = require('fs');
let code = fs.readFileSync('index.html', 'utf8');

const t = `      const elBtnCopyNote = document.getElementById("btn-copy-note");
      if (elBtnCopyNote) {
        elBtnCopyNote.addEventListener("click", () => {
          let text = "";
          if (elNoteEditor && getComputedStyle(elNoteEditor).display !== "none") {
            text = elNoteEditor.innerText;
          } else if (elNoteTextarea) {
            text = elNoteTextarea.value;
          }
          if (!text || text.trim() === "") {
             showToast("Nada para copiar.");
             return;
          }`;

const r = `      const elBtnCopyNote = document.getElementById("btn-copy-note");
      if (elBtnCopyNote) {
        elBtnCopyNote.addEventListener("click", () => {
          let text = "";
          
          const book = currentNoteContext ? currentNoteContext.book : state.currentBook;
          const chapter = currentNoteContext ? currentNoteContext.chapter : state.currentChapter;
          
          // Pegar de todos os editores do capítulo ativo
          const editors = document.querySelectorAll(\`.mobile-feed-editor[data-chapter="\${chapter}"]\`);
          
          editors.forEach(ed => {
             const vNum = ed.dataset.verse;
             const content = (ed.innerText || "").trim();
             if (content && content !== "") {
                text += \`v.\${vNum}: \${content}\\n\\n\`;
             }
          });
          
          if (!text || text.trim() === "") {
             showToast("Nenhuma anotação para copiar neste capítulo.");
             return;
          }`;

code = code.replace(t, r);

const t2 = `      const elBtnExportDocs = document.getElementById("btn-export-docs");
      if (elBtnExportDocs) {
        elBtnExportDocs.addEventListener("click", () => {
          let htmlText = "";
          if (elNoteEditor && getComputedStyle(elNoteEditor).display !== "none") {
            htmlText = elNoteEditor.innerHTML;
          } else if (elNoteTextarea) {
            htmlText = elNoteTextarea.value;
          }
          
          if (!htmlText || htmlText.trim() === "") {
             showToast("Nada para exportar.");
             return;
          }`;

const r2 = `      const elBtnExportDocs = document.getElementById("btn-export-docs");
      if (elBtnExportDocs) {
        elBtnExportDocs.addEventListener("click", () => {
          let htmlText = "";
          
          const book = currentNoteContext ? currentNoteContext.book : state.currentBook;
          const chapter = currentNoteContext ? currentNoteContext.chapter : state.currentChapter;
          
          const editors = document.querySelectorAll(\`.mobile-feed-editor[data-chapter="\${chapter}"]\`);
          
          editors.forEach(ed => {
             const vNum = ed.dataset.verse;
             const content = ed.innerHTML.trim();
             if (content && content !== "<br>" && content !== "") {
                htmlText += \`<h3>v.\${vNum}</h3><div>\${content}</div><br/>\`;
             }
          });
          
          if (!htmlText || htmlText.trim() === "") {
             showToast("Nenhuma anotação para exportar neste capítulo.");
             return;
          }`;

code = code.replace(t2, r2);

const t3 = `      function saveCurrentNote() {
        if (!currentNoteContext) return;
        const key = \`\${currentNoteContext.book}_\${currentNoteContext.chapter}_\${currentNoteContext.verse}\`;
        const noteHtml = getNoteContent();
        
        if (!noteHtml) {
          deleteNote();
          return;
        }`;

const r3 = `      function saveCurrentNote() {
        showToast("As anotações são salvas automaticamente ao digitar!");
        return;
        if (!currentNoteContext) return;
        const key = \`\${currentNoteContext.book}_\${currentNoteContext.chapter}_\${currentNoteContext.verse}\`;
        const noteHtml = getNoteContent();
        
        if (!noteHtml) {
          deleteNote();
          return;
        }`;

code = code.replace(t3, r3);

fs.writeFileSync('index.html', code);
console.log("Success update actions");
