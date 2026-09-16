const fs = require('fs');
let code = fs.readFileSync('index.html', 'utf8');

// 1. Remove old split CSS logic and replace with new
const cssTarget = `    #notes-editors-container.split-view-row {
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
    }`;

const cssInject = `    #note-editor-secondary-wrapper {
      display: none;
      flex-direction: column;
      flex: 1;
      min-width: 0;
      min-height: 0;
    }
    
    /* Quando o modo de divisão estiver ativo no body */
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

code = code.replace(cssTarget, cssInject);


// 2. Replace the JS logic
const jsTarget = `      if (elBtnSplitNotes) {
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

const jsInject = `      if (elBtnSplitNotes) {
        elBtnSplitNotes.addEventListener("click", () => {
           document.body.classList.add("is-split-notes-mode");
        });
      }
      if (elBtnCloseSecondary) {
        elBtnCloseSecondary.addEventListener("click", () => {
           document.body.classList.remove("is-split-notes-mode");
        });
      }
      
      // Quando fechar a sidebar completamente, remover o modo split
      const originalCloseNotesClick = elBtnCloseNotes.onclick;
      elBtnCloseNotes.addEventListener("click", () => {
         document.body.classList.remove("is-split-notes-mode");
      });`;

code = code.replace(jsTarget, jsInject);

// Remove the onPointerMove logic that overrides split view
const resizeTarget = `          // Se estiver com o painel auxiliar aberto, atualiza a direção do flex container dinamicamente
          const elNotesEditorsContainer = document.getElementById("notes-editors-container");
          if (elNotesEditorsContainer && (elNotesEditorsContainer.classList.contains("split-view-row") || elNotesEditorsContainer.classList.contains("split-view-col"))) {
            if (newWidth > 550) {
              elNotesEditorsContainer.classList.add("split-view-row");
              elNotesEditorsContainer.classList.remove("split-view-col");
            } else {
              elNotesEditorsContainer.classList.add("split-view-col");
              elNotesEditorsContainer.classList.remove("split-view-row");
            }
          }`;

code = code.replace(resizeTarget, "");

fs.writeFileSync('index.html', code);
console.log("Success patch layout");
