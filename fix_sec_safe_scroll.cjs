const fs = require('fs');
let code = fs.readFileSync('index.html', 'utf8');

const t = `               if (verseToScrollTo) {
                   setTimeout(() => {
                       const targetVEl = document.getElementById(\`mobile-feed-item-sec-\${chapter}-\${verseToScrollTo}\`);
                       if (targetVEl) {
                           targetVEl.scrollIntoView({ behavior: "smooth", block: "start" });
                           
                           targetVEl.style.transition = "background-color 0.5s";
                           targetVEl.style.backgroundColor = "var(--accent-alpha)";
                           setTimeout(() => { targetVEl.style.backgroundColor = "transparent"; }, 1500);
                       } else {
                           mobileFeed2.scrollTop = 0;
                       }
                   }, 400); 
               } else {`;

const r = `               if (verseToScrollTo) {
                   setTimeout(() => {
                       const targetVEl = document.getElementById(\`mobile-feed-item-sec-\${chapter}-\${verseToScrollTo}\`);
                       if (targetVEl) {
                           safeScrollTo(targetVEl, true, '#mobile-notes-feed-secondary', 10);
                           
                           targetVEl.style.transition = "background-color 0.5s";
                           targetVEl.style.backgroundColor = "var(--accent-alpha)";
                           setTimeout(() => { targetVEl.style.backgroundColor = "transparent"; }, 1500);
                       } else {
                           mobileFeed2.scrollTop = 0;
                       }
                   }, 500); 
               } else {`;

code = code.replace(t, r);
fs.writeFileSync('index.html', code);
console.log("Updated to safeScrollTo");
