const fs = require('fs');
let code = fs.readFileSync('index.html', 'utf8');

const t = `           loadAndRenderSecondaryChapter(bookName, chapterNum).then(() => {
               const targetVEl = document.getElementById(\`mobile-feed-item-sec-\${chapterNum}-\${verseNum || 1}\`);
               if (targetVEl) {
                   setTimeout(() => {
                       targetVEl.scrollIntoView({ behavior: "smooth", block: "start" });
                       // Add a highlight flash effect
                       targetVEl.style.transition = "background-color 0.5s";
                       targetVEl.style.backgroundColor = "var(--accent-alpha)";
                       setTimeout(() => { targetVEl.style.backgroundColor = "transparent"; }, 1500);
                   }, 100);
               }
           });`;

const r = `           loadAndRenderSecondaryChapter(bookName, chapterNum).then(() => {
               const targetVEl = document.getElementById(\`mobile-feed-item-sec-\${chapterNum}-\${verseNum || 1}\`);
               const container = document.getElementById("mobile-notes-feed-secondary");
               if (targetVEl && container) {
                   setTimeout(() => {
                       const cRect = container.getBoundingClientRect();
                       const tRect = targetVEl.getBoundingClientRect();
                       const offset = tRect.top - cRect.top + container.scrollTop;
                       container.scrollTo({ top: Math.max(0, offset - 20), behavior: "smooth" });
                       
                       // Add a highlight flash effect
                       targetVEl.style.transition = "background-color 0.5s";
                       targetVEl.style.backgroundColor = "var(--accent-alpha)";
                       setTimeout(() => { targetVEl.style.backgroundColor = "transparent"; }, 1500);
                   }, 100);
               }
           });`;

code = code.replace(t, r);
fs.writeFileSync('index.html', code);
console.log("Fixed sec scroll calculation");
