const fs = require('fs');
let code = fs.readFileSync('index.html', 'utf8');

const htmlTarget = `                            <select id="sec-chapter-select" style="background: var(--bg); border: 1px solid var(--border); color: var(--text-primary); border-radius: var(--radius-sm); padding: 4px; font-size: 0.75rem; font-weight: 600; outline: none; cursor: pointer;"></select>
                        </div>`;
                        
const htmlReplace = `                            <select id="sec-chapter-select" style="background: var(--bg); border: 1px solid var(--border); color: var(--text-primary); border-radius: var(--radius-sm); padding: 4px; font-size: 0.75rem; font-weight: 600; outline: none; cursor: pointer;"></select>
                            <select id="sec-verse-select" style="background: var(--bg); border: 1px solid var(--border); color: var(--text-primary); border-radius: var(--radius-sm); padding: 4px; font-size: 0.75rem; font-weight: 600; outline: none; cursor: pointer; display: none;"></select>
                        </div>`;

code = code.replace(htmlTarget, htmlReplace);


const funcTarget = `          let html = '<div class="notes-chapter-wrapper">';
          Object.keys(verses).forEach(vNum => {
            const vText = verses[vNum];
            const vKey = \\\`\\\${book}_\\\${chapter}_\\\${vNum}\\\`;`;

const funcReplace = `          let html = '<div class="notes-chapter-wrapper">';
          
          const secVerseSelect = document.getElementById("sec-verse-select");
          if (secVerseSelect) {
             secVerseSelect.innerHTML = '<option value="">Versículo...</option>';
             secVerseSelect.style.display = "inline-block";
          }
          
          verses.forEach((vText, index) => {
            const vNum = index + 1;
            const vKey = \\\`\\\${book}_\\\${chapter}_\\\${vNum}\\\`;
            
            if (secVerseSelect) {
               const opt = document.createElement("option");
               opt.value = vNum;
               opt.textContent = "v. " + vNum;
               secVerseSelect.appendChild(opt);
            }`;

code = code.replace(funcTarget, funcReplace);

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

code = code.replace(jsTarget, jsReplace);

fs.writeFileSync('index.html', code);
console.log("Success fix verses index and select");
