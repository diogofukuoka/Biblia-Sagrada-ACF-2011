const fs = require('fs');
let code = fs.readFileSync('index.html', 'utf8');

const t = `           setTimeout(() => {
               initSecScrollObserver();
               if (verseToScrollTo) {
                   const targetVEl = document.getElementById(\`mobile-feed-item-sec-\${chapter}-\${verseToScrollTo}\`);
                   if (targetVEl) {
                       const cRect = mobileFeed2.getBoundingClientRect();
                       const tRect = targetVEl.getBoundingClientRect();
                       const offset = tRect.top - cRect.top + mobileFeed2.scrollTop;
                       mobileFeed2.scrollTo({ top: Math.max(0, offset - 20), behavior: "smooth" });
                       
                       targetVEl.style.transition = "background-color 0.5s";
                       targetVEl.style.backgroundColor = "var(--accent-alpha)";
                       setTimeout(() => { targetVEl.style.backgroundColor = "transparent"; }, 1500);
                   } else {
                       mobileFeed2.scrollTop = 0;
                   }
               } else {
                   mobileFeed2.scrollTop = 0;
               }
           }, 50);`;

const r = `           setTimeout(() => {
               initSecScrollObserver();
               if (verseToScrollTo) {
                   requestAnimationFrame(() => {
                       setTimeout(() => {
                           const targetVEl = document.getElementById(\`mobile-feed-item-sec-\${chapter}-\${verseToScrollTo}\`);
                           if (targetVEl) {
                               const cRect = mobileFeed2.getBoundingClientRect();
                               const tRect = targetVEl.getBoundingClientRect();
                               const offset = tRect.top - cRect.top + mobileFeed2.scrollTop;
                               mobileFeed2.scrollTo({ top: Math.max(0, offset - 20), behavior: "smooth" });
                               
                               targetVEl.style.transition = "background-color 0.5s";
                               targetVEl.style.backgroundColor = "var(--accent-alpha)";
                               setTimeout(() => { targetVEl.style.backgroundColor = "transparent"; }, 1500);
                           } else {
                               mobileFeed2.scrollTop = 0;
                           }
                       }, 300); // 300ms delay enables DOM layout to finish properly
                   });
               } else {
                   mobileFeed2.scrollTop = 0;
               }
           }, 50);`;

code = code.replace(t, r);
fs.writeFileSync('index.html', code);
console.log("Fixed delay");
