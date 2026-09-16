const fs = require('fs');
let code = fs.readFileSync('index.html', 'utf8');

const target = `          if (!window.notesScrollObserver) {
             window.notesScrollObserver = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                   if (entry.isIntersecting) {
                      if (entry.target.id === 'notes-sentinel-bottom') {
                         loadNextChapterScroll();
                      } else if (entry.target.id === 'notes-sentinel-top') {
                         loadPrevChapterScroll();
                      }
                   }
                });
             }, { root: mobileFeed, rootMargin: "200px", threshold: 0 });
          }
          window.notesScrollObserver.disconnect();
          if (topSentinel) window.notesScrollObserver.observe(topSentinel);
          if (bottomSentinel) window.notesScrollObserver.observe(bottomSentinel);`;

const replace = `          if (!window.notesScrollObserver) {
             window.notesScrollObserver = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                   if (entry.isIntersecting) {
                      if (entry.target.id === 'notes-sentinel-bottom' || entry.target.id === 'notes-sentinel-bottom-2') {
                         loadNextChapterScroll();
                      } else if (entry.target.id === 'notes-sentinel-top' || entry.target.id === 'notes-sentinel-top-2') {
                         loadPrevChapterScroll();
                      }
                   }
                });
             }, { root: null, rootMargin: "200px", threshold: 0 }); // Use viewport for both feeds as a fallback, or we can just create a separate observer
          }
          window.notesScrollObserver.disconnect();
          if (topSentinel) window.notesScrollObserver.observe(topSentinel);
          if (bottomSentinel) window.notesScrollObserver.observe(bottomSentinel);
          if (mobileFeed2) {
              const topSentinel2 = document.getElementById("notes-sentinel-top-2");
              const bottomSentinel2 = document.getElementById("notes-sentinel-bottom-2");
              if (topSentinel2) window.notesScrollObserver.observe(topSentinel2);
              if (bottomSentinel2) window.notesScrollObserver.observe(bottomSentinel2);
          }`;

code = code.replace(target, replace);
fs.writeFileSync('index.html', code);
console.log("Success fix observer");
