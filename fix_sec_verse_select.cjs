const fs = require('fs');
let code = fs.readFileSync('index.html', 'utf8');

const t = `      if (secVerseSelect) {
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

const r = `      if (secVerseSelect) {
          secVerseSelect.addEventListener("change", (e) => {
              const v = e.target.value;
              if (!v) return;
              const chapter = secChapSelect.value;
              const targetEl = document.getElementById(\`mobile-feed-item-sec-\${chapter}-\${v}\`);
              if (targetEl) {
                  safeScrollTo(targetEl, true, '#mobile-notes-feed-secondary', 10);
                  targetEl.style.transition = "background-color 0.5s";
                  targetEl.style.backgroundColor = "var(--accent-alpha)";
                  setTimeout(() => { targetEl.style.backgroundColor = "transparent"; }, 1500);
              }
          });
      }`;

code = code.replace(t, r);
fs.writeFileSync('index.html', code);
console.log("Updated secVerseSelect to safeScrollTo");
