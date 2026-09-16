const fs = require('fs');
let code = fs.readFileSync('index.html', 'utf8');

const oldLoop = `          let html = '<div class="notes-chapter-wrapper">';
          Object.keys(verses).forEach(vNum => {
            const vText = verses[vNum];
            const vKey = \`\${book}_\${chapter}_\${vNum}\`;`;

const newLoop = `          let html = '<div class="notes-chapter-wrapper">';
          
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
            }`;

code = code.replace(oldLoop, newLoop);

const oldHTML = `                            <select id="sec-chapter-select" style="background: var(--bg); border: 1px solid var(--border); color: var(--text-primary); border-radius: var(--radius-sm); padding: 4px; font-size: 0.75rem; font-weight: 600; outline: none; cursor: pointer;"></select>
                        </div>`;

const newHTML = `                            <select id="sec-chapter-select" style="background: var(--bg); border: 1px solid var(--border); color: var(--text-primary); border-radius: var(--radius-sm); padding: 4px; font-size: 0.75rem; font-weight: 600; outline: none; cursor: pointer;"></select>
                            <select id="sec-verse-select" style="background: var(--bg); border: 1px solid var(--border); color: var(--text-primary); border-radius: var(--radius-sm); padding: 4px; font-size: 0.75rem; font-weight: 600; outline: none; cursor: pointer; display: none;"></select>
                        </div>`;

code = code.replace(oldHTML, newHTML);


const jsTarget = `      if (secChapSelect) {
          secChapSelect.addEventListener("change", (e) => {
              const bookName = secBookSelect.value;
              loadAndRenderSecondaryChapter(bookName, parseInt(e.target.value, 10));
          });
      }`;

const jsReplace = `      if (secChapSelect) {
          secChapSelect.addEventListener("change", (e) => {
              const bookName = secBookSelect.value;
              loadAndRenderSecondaryChapter(bookName, parseInt(e.target.value, 10));
          });
      }
      
      const secVerseSelect = document.getElementById("sec-verse-select");
      if (secVerseSelect) {
          secVerseSelect.addEventListener("change", (e) => {
              const v = e.target.value;
              if (!v) return;
              const chapter = secChapSelect.value;
              const targetEl = document.getElementById(\`mobile-feed-item-sec-\${chapter}-\${v}\`);
              const container = document.getElementById("mobile-notes-feed-secondary");
              if (targetEl && container) {
                  const cRect = container.getBoundingClientRect();
                  const tRect = targetEl.getBoundingClientRect();
                  const offset = tRect.top - cRect.top + container.scrollTop;
                  container.scrollTo({ top: Math.max(0, offset - 20), behavior: "smooth" });
              }
          });
      }`;

if (!code.includes('secVerseSelect.addEventListener("change"')) {
    code = code.replace(jsTarget, jsReplace);
}

fs.writeFileSync('index.html', code);
console.log("Success fix verses loop completely");
