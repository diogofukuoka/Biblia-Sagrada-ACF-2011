const fs = require('fs');
let code = fs.readFileSync('index.html', 'utf8');

const t = `      let isFetchingSecNext = false;
      let isFetchingSecPrev = false;
      let loadedChaptersSec = new Set();
      let notesScrollObserverSec = null;`;

const r = `      let isFetchingSecNext = false;
      let isFetchingSecPrev = false;
      let loadedChaptersSec = new Set();
      let notesScrollObserverSec = null;
      let secChapterObserver = null;`;

code = code.replace(t, r);

const t2 = `      function initSecScrollObserver() {
          const mobileFeed2 = document.getElementById("mobile-notes-feed-secondary");
          if (!mobileFeed2) return;
          
          mobileFeed2.onscroll = () => {
              if (mobileFeed2.scrollTop <= 50) {
                  loadSecPrevChapterScroll();
              }
              if (mobileFeed2.scrollTop + mobileFeed2.clientHeight >= mobileFeed2.scrollHeight - 100) {
                  loadSecNextChapterScroll();
              }
          };
      }`;

const r2 = `      function initSecScrollObserver() {
          const mobileFeed2 = document.getElementById("mobile-notes-feed-secondary");
          if (!mobileFeed2) return;
          
          mobileFeed2.onscroll = () => {
              if (mobileFeed2.scrollTop <= 50) {
                  loadSecPrevChapterScroll();
              }
              if (mobileFeed2.scrollTop + mobileFeed2.clientHeight >= mobileFeed2.scrollHeight - 100) {
                  loadSecNextChapterScroll();
              }
          };
          
          if (secChapterObserver) secChapterObserver.disconnect();
          secChapterObserver = new IntersectionObserver((entries) => {
              let visibleChapters = [];
              entries.forEach(entry => {
                 if (entry.isIntersecting) {
                    visibleChapters.push(entry);
                 }
              });
              
              if (visibleChapters.length > 0) {
                  const best = visibleChapters.reduce((prev, curr) => (curr.intersectionRatio > prev.intersectionRatio) ? curr : prev);
                  const chap = parseInt(best.target.dataset.chapter, 10);
                  const secChapSelect = document.getElementById("sec-chapter-select");
                  if (chap && secChapSelect && parseInt(secChapSelect.value, 10) !== chap) {
                      secChapSelect.value = chap;
                  }
              }
          }, { root: mobileFeed2, rootMargin: "-40% 0px -40% 0px", threshold: [0, 0.1, 0.5, 0.9, 1] });
      }`;

code = code.replace(t2, r2);
fs.writeFileSync('index.html', code);
console.log("Success update observer");
