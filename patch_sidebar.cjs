const fs = require('fs');
let code = fs.readFileSync('index.html', 'utf8');

// 1. Add CSS
const cssTarget = `    .btn-close-notes:hover {`;
const cssInject = `    .btn-split-notes {
      position: absolute;
      top: 12px;
      right: 48px;
      z-index: 10;
      background: var(--bg-hover);
      border: 1px solid var(--border);
      color: var(--text-secondary);
      cursor: pointer;
      width: 28px;
      height: 28px;
      border-radius: var(--radius-sm);
      display: flex;
      align-items: center;
      justify-content: center;
      transition: background-color 0.2s, color 0.2s;
      opacity: 0.8;
    }
    .btn-split-notes:hover {
      background-color: var(--border);
      color: var(--text-primary);
      opacity: 1;
    }
    #notes-editors-container {
      display: flex;
      flex: 1;
      flex-direction: column;
      width: 100%;
      height: 100%;
      min-height: 0;
    }
    #notes-editors-container.split-view-row {
      flex-direction: row;
    }
    #notes-editors-container.split-view-row #note-editor {
      border-right: 1px solid var(--border);
      border-bottom: none;
    }
    #notes-editors-container.split-view-col #note-editor {
      border-bottom: 1px solid var(--border);
      border-right: none;
    }
    #note-editor-secondary-wrapper {
      display: none;
      flex-direction: column;
      flex: 1;
      min-width: 0;
      min-height: 0;
    }
    #notes-editors-container.split-view-row #note-editor-secondary-wrapper,
    #notes-editors-container.split-view-col #note-editor-secondary-wrapper {
      display: flex;
    }
    .btn-close-notes:hover {`;
code = code.replace(cssTarget, cssInject);

// 2. Add HTML
const htmlTarget = `<div class="notes-editor-wrapper">
            <div id="note-editor" 
                 class="notes-editor" 
                 contenteditable="true" 
                 role="textbox" 
                 aria-multiline="true" 
                 data-placeholder="Cole aqui seu comentário ou estudo, ex:&#10;[ Vinde ] → O Maior Convite (Ação de Fé)&#10;Ele será formatado automaticamente com itálico e negrito." 
                 spellcheck="false"></div>`;
const htmlInject = `<button class="btn-split-notes" id="btn-split-notes" aria-label="Dividir Janela" title="Abrir janela auxiliar (rascunho) lado a lado">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><line x1="12" y1="3" x2="12" y2="21"/></svg>
          </button>
          <div class="notes-editor-wrapper">
            <div id="notes-editors-container">
              <div id="note-editor" 
                   class="notes-editor" 
                   contenteditable="true" 
                   role="textbox" 
                   aria-multiline="true" 
                   data-placeholder="Cole aqui seu comentário ou estudo, ex:&#10;[ Vinde ] → O Maior Convite (Ação de Fé)&#10;Ele será formatado automaticamente com itálico e negrito." 
                   spellcheck="false"
                   style="flex: 1;"></div>
              
              <div id="note-editor-secondary-wrapper">
                  <div style="font-size: 0.7rem; font-weight: 600; color: var(--text-muted); padding: 4px 12px; background: var(--bg-hover); border-bottom: 1px solid var(--border); display: flex; justify-content: space-between; align-items: center;">
                      <span>RASCUNHO AUXILIAR</span>
                      <button id="btn-close-secondary" style="background:none; border:none; color:var(--text-muted); cursor:pointer; font-size:1.1rem; line-height: 1; padding: 0 4px;" title="Fechar rascunho">&times;</button>
                  </div>
                  <div id="note-editor-secondary" 
                       class="notes-editor" 
                       contenteditable="true" 
                       role="textbox" 
                       aria-multiline="true" 
                       data-placeholder="Janela auxiliar livre para rascunhos, cola de outros textos ou comparações..." 
                       spellcheck="false" 
                       style="flex: 1; border: none;"></div>
              </div>
            </div>`;
code = code.replace(htmlTarget, htmlInject);

// 3. Add JS Logic for the Secondary Editor
const jsTarget = `const elBtnCloseNotes = document.getElementById("btn-close-notes");`;
const jsInject = `const elBtnCloseNotes = document.getElementById("btn-close-notes");
      const elBtnSplitNotes = document.getElementById("btn-split-notes");
      const elBtnCloseSecondary = document.getElementById("btn-close-secondary");
      const elNotesEditorsContainer = document.getElementById("notes-editors-container");
      const elNoteEditorSecondary = document.getElementById("note-editor-secondary");
      
      // Carrega rascunho auxiliar salvo
      if (elNoteEditorSecondary) {
        elNoteEditorSecondary.innerHTML = localStorage.getItem("acf_aux_scratchpad") || "";
        elNoteEditorSecondary.addEventListener("input", () => {
           localStorage.setItem("acf_aux_scratchpad", elNoteEditorSecondary.innerHTML);
        });
        // Auto-formatação para o rascunho auxiliar também
        elNoteEditorSecondary.addEventListener("paste", (e) => {
           e.preventDefault();
           let pastedText = (e.originalEvent || e).clipboardData.getData("text/plain");
           if (typeof formatCommentToHtml === 'function') {
             const formattedHtml = formatCommentToHtml(pastedText);
             document.execCommand("insertHTML", false, formattedHtml);
           }
           localStorage.setItem("acf_aux_scratchpad", elNoteEditorSecondary.innerHTML);
        });
      }
      
      if (elBtnSplitNotes) {
        elBtnSplitNotes.addEventListener("click", () => {
           // Decide layout based on sidebar width
           const sidebarWidth = elNotesSidebar.offsetWidth;
           if (sidebarWidth > 550) {
              elNotesEditorsContainer.classList.add("split-view-row");
              elNotesEditorsContainer.classList.remove("split-view-col");
           } else {
              elNotesEditorsContainer.classList.add("split-view-col");
              elNotesEditorsContainer.classList.remove("split-view-row");
           }
           // Se a sidebar for pequena e estiver dividindo, vamos aumenta-la um pouco para caber lado a lado
           if (sidebarWidth < 600 && window.innerWidth > 800) {
              elNotesSidebar.style.setProperty("--notes-sidebar-width", "700px");
              elNotesEditorsContainer.classList.add("split-view-row");
              elNotesEditorsContainer.classList.remove("split-view-col");
           }
        });
      }
      if (elBtnCloseSecondary) {
        elBtnCloseSecondary.addEventListener("click", () => {
           elNotesEditorsContainer.classList.remove("split-view-row");
           elNotesEditorsContainer.classList.remove("split-view-col");
        });
      }`;
code = code.replace(jsTarget, jsInject);

fs.writeFileSync('index.html', code);
console.log("Success patch sidebar");
