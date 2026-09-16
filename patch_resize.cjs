const fs = require('fs');
let code = fs.readFileSync('index.html', 'utf8');

const jsTarget = `        const onPointerMove = (e) => {
          if (!isDragging) return;
          const deltaX = startX - e.clientX;
          let newWidth = startWidth + deltaX;
          
          if (newWidth < 280) newWidth = 280;
          const maxWidth = window.innerWidth * 0.65;
          if (newWidth > maxWidth) newWidth = maxWidth;
          
          document.documentElement.style.setProperty("--notes-sidebar-width", \`\${newWidth}px\`);
        };`;

const jsInject = `        const onPointerMove = (e) => {
          if (!isDragging) return;
          const deltaX = startX - e.clientX;
          let newWidth = startWidth + deltaX;
          
          if (newWidth < 280) newWidth = 280;
          const maxWidth = window.innerWidth * 0.65;
          if (newWidth > maxWidth) newWidth = maxWidth;
          
          document.documentElement.style.setProperty("--notes-sidebar-width", \`\${newWidth}px\`);
          
          // Se estiver com o painel auxiliar aberto, atualiza a direção do flex container dinamicamente
          const elNotesEditorsContainer = document.getElementById("notes-editors-container");
          if (elNotesEditorsContainer && (elNotesEditorsContainer.classList.contains("split-view-row") || elNotesEditorsContainer.classList.contains("split-view-col"))) {
            if (newWidth > 550) {
              elNotesEditorsContainer.classList.add("split-view-row");
              elNotesEditorsContainer.classList.remove("split-view-col");
            } else {
              elNotesEditorsContainer.classList.add("split-view-col");
              elNotesEditorsContainer.classList.remove("split-view-row");
            }
          }
        };`;

code = code.replace(jsTarget, jsInject);
fs.writeFileSync('index.html', code);
console.log("Success patch resize");
