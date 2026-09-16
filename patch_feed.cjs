const fs = require('fs');
let code = fs.readFileSync('index.html', 'utf8');

// 1. Rewrite HTML
const htmlTarget = `<div class="notes-editor-wrapper">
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
            </div>
            <textarea id="note-textarea" class="notes-textarea" placeholder="Escreva seu comentário ou estudo sobre este versículo..."></textarea>
            <div id="mobile-notes-feed" class="mobile-notes-feed"></div>
          </div>`;

const htmlInject = `<div class="notes-editor-wrapper">
            <div id="notes-split-container" style="display: flex; flex: 1; flex-direction: column; width: 100%; height: 100%; min-height: 0;">
                <div id="notes-primary-panel" style="flex: 1; display: flex; flex-direction: column; min-height: 0; min-width: 0; overflow: hidden; position: relative;">
                    <div id="note-editor" class="notes-editor" contenteditable="true" style="display:none;"></div>
                    <textarea id="note-textarea" class="notes-textarea" style="display:none;"></textarea>
                    <div id="mobile-notes-feed" class="mobile-notes-feed" style="display: block; width: 100%; height: 100%;"></div>
                </div>
                
                <div id="notes-secondary-panel" style="flex: 1; display: none; flex-direction: column; min-height: 0; min-width: 0; overflow: hidden; position: relative;">
                    <div style="font-size: 0.75rem; font-weight: 600; color: var(--text-muted); padding: 8px 16px; background: var(--ui-bg); border-bottom: 1px solid var(--border); display: flex; justify-content: space-between; align-items: center; z-index: 10;">
                        <span>VISUALIZAÇÃO PARALELA (Mesmo Capítulo)</span>
                        <button id="btn-close-secondary" style="background:none; border:none; color:var(--text-muted); cursor:pointer; font-size:1.2rem; line-height: 1; padding: 0 4px;" title="Fechar visão dupla">&times;</button>
                    </div>
                    <div id="mobile-notes-feed-secondary" class="mobile-notes-feed" style="display: block; width: 100%; height: 100%;"></div>
                </div>
            </div>
          </div>`;

code = code.replace(htmlTarget, htmlInject);

// 2. CSS Updates for body.is-split-notes-mode
const cssTarget = `    /* Quando o modo de divisão estiver ativo no body */
    body.is-split-notes-mode .reader-container {
      display: none !important;
    }
    body.is-split-notes-mode .notes-sidebar {
      width: 100% !important;
      max-width: 100% !important;
      flex: 1;
    }
    body.is-split-notes-mode .notes-resizer {
      display: none !important;
    }
    body.is-split-notes-mode #note-editor-secondary-wrapper {
      display: flex !important;
    }
    
    /* Desktop e Tablet (Landscape e Default) */
    @media (min-width: 769px) {
      body.is-split-notes-mode #notes-editors-container {
        flex-direction: row !important;
      }
      body.is-split-notes-mode #note-editor {
        border-right: 1px solid var(--border);
        border-bottom: none;
      }
    }
    
    /* Tablet (Portrait) */
    @media (min-width: 769px) and (max-width: 1024px) and (orientation: portrait) {
      body.is-split-notes-mode #notes-editors-container {
        flex-direction: column !important;
      }
      body.is-split-notes-mode #note-editor {
        border-right: none;
        border-bottom: 1px solid var(--border);
      }
    }
    
    /* Mobile (Celular) - Ocultar a funcionalidade e garantir 1 janela */
    @media (max-width: 768px) {
      .btn-split-notes {
        display: none !important;
      }
      body.is-split-notes-mode #note-editor-secondary-wrapper {
        display: none !important;
      }
      body.is-split-notes-mode .reader-container {
        display: flex !important; /* Volta a exibir se o body class ficou preso */
      }
    }`;

const cssInject = `    /* Quando o modo de divisão estiver ativo no body */
    body.is-split-notes-mode .reader-container {
      display: none !important;
    }
    body.is-split-notes-mode .notes-sidebar {
      width: 100% !important;
      max-width: 100% !important;
      flex: 1;
    }
    body.is-split-notes-mode .notes-resizer {
      display: none !important;
    }
    body.is-split-notes-mode #notes-secondary-panel {
      display: flex !important;
    }
    
    /* Desktop e Tablet (Landscape e Default) */
    @media (min-width: 769px) {
      body.is-split-notes-mode #notes-split-container {
        flex-direction: row !important;
      }
      body.is-split-notes-mode #notes-primary-panel {
        border-right: 1px solid var(--border);
        border-bottom: none;
      }
    }
    
    /* Tablet (Portrait) */
    @media (min-width: 769px) and (max-width: 1024px) and (orientation: portrait) {
      body.is-split-notes-mode #notes-split-container {
        flex-direction: column !important;
      }
      body.is-split-notes-mode #notes-primary-panel {
        border-right: none;
        border-bottom: 1px solid var(--border);
      }
    }
    
    /* Mobile (Celular) - Ocultar a funcionalidade e garantir 1 janela */
    @media (max-width: 768px) {
      .btn-split-notes {
        display: none !important;
      }
      body.is-split-notes-mode #notes-secondary-panel {
        display: none !important;
      }
      body.is-split-notes-mode .reader-container {
        display: flex !important;
      }
    }`;

code = code.replace(cssTarget, cssInject);

// 3. Update appendNotesChapterToFeed to support containerId
const jsTargetAppend = `      function appendNotesChapterToFeed(book, chapter, prepend = false) {
        const mobileFeed = document.getElementById("mobile-notes-feed");
        if (!mobileFeed) return;`;

const jsInjectAppend = `      function appendNotesChapterToFeed(book, chapter, prepend = false, containerId = "mobile-notes-feed") {
        const mobileFeed = document.getElementById(containerId);
        if (!mobileFeed) return;`;

code = code.replace(jsTargetAppend, jsInjectAppend);

// 4. Update openNotesSidebar to populate BOTH feeds
const jsTargetOpen = `        if (mobileFeed) {
          if (elNoteEditor) elNoteEditor.style.display = "none";
          if (elNoteTextarea) elNoteTextarea.style.display = "none";
          if (actionsBox) actionsBox.style.display = "none";
          mobileFeed.style.display = "block";
          
          mobileFeed.innerHTML = \`
            <div id="notes-sentinel-top" class="scroll-sentinel" style="height: 1px; width: 100%;"></div>
            <div id="notes-sentinel-bottom" class="scroll-sentinel" style="height: 1px; width: 100%;"></div>
          \`;
          
          const sortedChapters = Array.from(loadedChapters).sort((a,b)=>a-b);
          for(let chap of sortedChapters) {
             appendNotesChapterToFeed(book, chap, false);
          }`;

const jsInjectOpen = `        const mobileFeed2 = document.getElementById("mobile-notes-feed-secondary");
        if (mobileFeed) {
          if (elNoteEditor) elNoteEditor.style.display = "none";
          if (elNoteTextarea) elNoteTextarea.style.display = "none";
          if (actionsBox) actionsBox.style.display = "none";
          mobileFeed.style.display = "block";
          
          mobileFeed.innerHTML = \`
            <div id="notes-sentinel-top" class="scroll-sentinel" style="height: 1px; width: 100%;"></div>
            <div id="notes-sentinel-bottom" class="scroll-sentinel" style="height: 1px; width: 100%;"></div>
          \`;
          if (mobileFeed2) {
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

code = code.replace(jsTargetOpen, jsInjectOpen);

// 5. Update initialization of split notes logic
const jsTargetInit = `      if (elBtnCloseSecondary) {
        elBtnCloseSecondary.addEventListener("click", () => {
           document.body.classList.remove("is-split-notes-mode");
        });
      }`;

const jsInjectInit = `      // Re-assign button variables since DOM structure changed
      const btnCloseSec = document.getElementById("btn-close-secondary");
      if (btnCloseSec) {
        btnCloseSec.addEventListener("click", () => {
           document.body.classList.remove("is-split-notes-mode");
        });
      }`;

code = code.replace(jsTargetInit, jsInjectInit);

// 6. Delete old scratchpad initialization logic
const jsTargetScratchpad = `      // Carrega rascunho auxiliar salvo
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
      }`;

code = code.replace(jsTargetScratchpad, "");


fs.writeFileSync('index.html', code);
console.log("Success patch dual feed");
