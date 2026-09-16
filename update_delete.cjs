const fs = require('fs');
let code = fs.readFileSync('index.html', 'utf8');

const t = `      function deleteNote() {
        if (!currentNoteContext) return;
        const key = \`\${currentNoteContext.book}_\${currentNoteContext.chapter}_\${currentNoteContext.verse}\`;
        
        delete userNotes[key];
        removeLocalNote(key);
        updateVerseNoteIndicators();

        if (isAdmin && window.firebaseApp) {
          showToast("Apagando...");
          const { db, doc, deleteDoc } = window.firebaseApp;
          deleteDoc(doc(db, "comments", key)).then(() => {
            showToast("Anotação removida.");
            closeNotesSidebar();
          }).catch(err => {
            console.error("Delete error:", err);
            showToast("Erro ao remover no Firebase: " + err.message);
            closeNotesSidebar();
          });
        } else {
          showToast("Anotação removida.");
          closeNotesSidebar();
        }
      }`;

const r = `      function deleteNote() {
        if (!currentNoteContext) return;
        const key = \`\${currentNoteContext.book}_\${currentNoteContext.chapter}_\${currentNoteContext.verse}\`;
        
        delete userNotes[key];
        removeLocalNote(key);
        updateVerseNoteIndicators();
        
        document.querySelectorAll(\`.mobile-feed-editor[data-chapter="\${currentNoteContext.chapter}"][data-verse="\${currentNoteContext.verse}"]\`).forEach(ed => {
           ed.innerHTML = "";
        });

        if (isAdmin && window.firebaseApp) {
          showToast("Apagando...");
          const { db, doc, deleteDoc } = window.firebaseApp;
          deleteDoc(doc(db, "comments", key)).then(() => {
            showToast("Anotação removida.");
          }).catch(err => {
            console.error("Delete error:", err);
            showToast("Erro ao remover no Firebase: " + err.message);
          });
        } else {
          showToast("Anotação removida.");
        }
      }`;

code = code.replace(t, r);
fs.writeFileSync('index.html', code);
console.log("Success update delete");
