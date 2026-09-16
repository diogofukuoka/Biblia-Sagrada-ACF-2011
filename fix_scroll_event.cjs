const fs = require('fs');
let code = fs.readFileSync('index.html', 'utf8');

const t = `      function initSecScrollObserver() {
          const mobileFeed2 = document.getElementById("mobile-notes-feed-secondary");
          if (!notesScrollObserverSec && mobileFeed2) {
             notesScrollObserverSec = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                   if (entry.isIntersecting) {
                      if (entry.target.id === 'notes-sentinel-bottom-2') {
                         loadSecNextChapterScroll();
                      } else if (entry.target.id === 'notes-sentinel-top-2') {
                         loadSecPrevChapterScroll();
                      }
                   }
                });
             }, { root: document.getElementById('mobile-notes-feed-secondary'), rootMargin: "200px", threshold: 0 });
          }
          if (notesScrollObserverSec) {
              notesScrollObserverSec.disconnect();
              const ts = document.getElementById("notes-sentinel-top-2");
              const bs = document.getElementById("notes-sentinel-bottom-2");
              if (ts) notesScrollObserverSec.observe(ts);
              if (bs) notesScrollObserverSec.observe(bs);
          }
      }`;

const r = `      function initSecScrollObserver() {
          const mobileFeed2 = document.getElementById("mobile-notes-feed-secondary");
          if (!mobileFeed2) return;
          
          // Use onscroll for bulletproof detection in secondary panel
          mobileFeed2.onscroll = () => {
              if (mobileFeed2.scrollTop <= 50) {
                  loadSecPrevChapterScroll();
              }
              if (mobileFeed2.scrollTop + mobileFeed2.clientHeight >= mobileFeed2.scrollHeight - 100) {
                  loadSecNextChapterScroll();
              }
          };
      }`;

code = code.replace(t, r);
fs.writeFileSync('index.html', code);
console.log("Success fix onscroll");
