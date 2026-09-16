const fs = require('fs');
let code = fs.readFileSync('index.html', 'utf8');

// Fix observer root
const obsTarget = `             notesScrollObserverSec = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                   if (entry.isIntersecting) {
                      if (entry.target.id === 'notes-sentinel-bottom-2') {
                         loadSecNextChapterScroll();
                      } else if (entry.target.id === 'notes-sentinel-top-2') {
                         loadSecPrevChapterScroll();
                      }
                   }
                });
             }, { root: mobileFeed2, rootMargin: "200px", threshold: 0 });`;
             
const obsReplace = `             notesScrollObserverSec = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                   if (entry.isIntersecting) {
                      if (entry.target.id === 'notes-sentinel-bottom-2') {
                         loadSecNextChapterScroll();
                      } else if (entry.target.id === 'notes-sentinel-top-2') {
                         loadSecPrevChapterScroll();
                      }
                   }
                });
             }, { root: null, rootMargin: "200px", threshold: 0 });`;

code = code.replace(obsTarget, obsReplace);

const loadTarget = `      async function loadSecNextChapterScroll() {
          if (isFetchingSecNext) return;
          const secBookSelect = document.getElementById("sec-book-select");
          if (!secBookSelect) return;
          
          const bookObj = getBookInfo(secBookSelect.value);
          if (!bookObj) return;
          
          const maxRendered = Math.max(...Array.from(loadedChaptersSec));
          if (maxRendered >= bookObj.chapters) return;
          
          const nextChap = maxRendered + 1;
          isFetchingSecNext = true;
          
          const wrap = await buildSecChapterBlock(bookObj.name, nextChap, false);
          if (wrap) {
              loadedChaptersSec.add(nextChap);
              const mobileFeed2 = document.getElementById("mobile-notes-feed-secondary");
              const bottomSentinel = document.getElementById("notes-sentinel-bottom-2");
              if (bottomSentinel) {
                  mobileFeed2.insertBefore(wrap, bottomSentinel);
              } else {
                  mobileFeed2.appendChild(wrap);
              }
              initSecScrollObserver();
          }
          isFetchingSecNext = false;
      }
      
      async function loadSecPrevChapterScroll() {
          if (isFetchingSecPrev) return;
          const secBookSelect = document.getElementById("sec-book-select");
          if (!secBookSelect) return;
          
          const bookObj = getBookInfo(secBookSelect.value);
          if (!bookObj) return;
          
          const minRendered = Math.min(...Array.from(loadedChaptersSec));
          if (minRendered <= 1) return;
          
          const prevChap = minRendered - 1;
          isFetchingSecPrev = true;
          
          const wrap = await buildSecChapterBlock(bookObj.name, prevChap, false);
          if (wrap) {
              loadedChaptersSec.add(prevChap);
              const mobileFeed2 = document.getElementById("mobile-notes-feed-secondary");
              
              const oldScrollHeight = mobileFeed2.scrollHeight;
              const oldScrollTop = mobileFeed2.scrollTop;
              
              const topSentinel = document.getElementById("notes-sentinel-top-2");
              if (topSentinel && topSentinel.nextSibling) {
                  mobileFeed2.insertBefore(wrap, topSentinel.nextSibling);
              } else {
                  mobileFeed2.prepend(wrap);
              }
              
              initSecScrollObserver();
              
              const newScrollHeight = mobileFeed2.scrollHeight;
              const diff = newScrollHeight - oldScrollHeight;
              mobileFeed2.scrollTo({ top: oldScrollTop + diff, behavior: 'instant' });
          }
          isFetchingSecPrev = false;
      }`;
      
const loadReplace = `      async function loadSecNextChapterScroll() {
          if (isFetchingSecNext) return;
          const secBookSelect = document.getElementById("sec-book-select");
          if (!secBookSelect) return;
          
          const bookObj = getBookInfo(secBookSelect.value);
          if (!bookObj) return;
          
          const maxRendered = Math.max(...Array.from(loadedChaptersSec));
          if (maxRendered >= bookObj.chapters) return;
          
          const nextChap = maxRendered + 1;
          isFetchingSecNext = true;
          
          try {
              const wrap = await buildSecChapterBlock(bookObj.name, nextChap, false);
              if (!wrap) {
                  setTimeout(() => {
                      isFetchingSecNext = false;
                      const bs = document.getElementById("notes-sentinel-bottom-2");
                      if (notesScrollObserverSec && bs) {
                          notesScrollObserverSec.unobserve(bs);
                          notesScrollObserverSec.observe(bs);
                      }
                  }, 2000);
                  return;
              }
              loadedChaptersSec.add(nextChap);
              const mobileFeed2 = document.getElementById("mobile-notes-feed-secondary");
              const bottomSentinel = document.getElementById("notes-sentinel-bottom-2");
              if (bottomSentinel) {
                  mobileFeed2.insertBefore(wrap, bottomSentinel);
              } else {
                  mobileFeed2.appendChild(wrap);
              }
              
              if (notesScrollObserverSec && bottomSentinel) {
                  notesScrollObserverSec.unobserve(bottomSentinel);
                  notesScrollObserverSec.observe(bottomSentinel);
              }
          } catch(e) {
              console.error(e);
          } finally {
              isFetchingSecNext = false;
          }
      }
      
      async function loadSecPrevChapterScroll() {
          if (isFetchingSecPrev) return;
          const secBookSelect = document.getElementById("sec-book-select");
          if (!secBookSelect) return;
          
          const bookObj = getBookInfo(secBookSelect.value);
          if (!bookObj) return;
          
          const minRendered = Math.min(...Array.from(loadedChaptersSec));
          if (minRendered <= 1) return;
          
          const prevChap = minRendered - 1;
          isFetchingSecPrev = true;
          
          try {
              const wrap = await buildSecChapterBlock(bookObj.name, prevChap, false);
              if (!wrap) {
                  setTimeout(() => {
                      isFetchingSecPrev = false;
                      const ts = document.getElementById("notes-sentinel-top-2");
                      if (notesScrollObserverSec && ts) {
                          notesScrollObserverSec.unobserve(ts);
                          notesScrollObserverSec.observe(ts);
                      }
                  }, 2000);
                  return;
              }
              
              loadedChaptersSec.add(prevChap);
              const mobileFeed2 = document.getElementById("mobile-notes-feed-secondary");
              
              const oldScrollHeight = mobileFeed2.scrollHeight;
              const oldScrollTop = mobileFeed2.scrollTop;
              
              const topSentinel = document.getElementById("notes-sentinel-top-2");
              if (topSentinel && topSentinel.nextSibling) {
                  mobileFeed2.insertBefore(wrap, topSentinel.nextSibling);
              } else {
                  mobileFeed2.prepend(wrap);
              }
              
              if (notesScrollObserverSec && topSentinel) {
                  notesScrollObserverSec.unobserve(topSentinel);
                  notesScrollObserverSec.observe(topSentinel);
              }
              
              const newScrollHeight = mobileFeed2.scrollHeight;
              const diff = newScrollHeight - oldScrollHeight;
              mobileFeed2.scrollTo({ top: oldScrollTop + diff, behavior: 'instant' });
          } catch(e) {
              console.error(e);
          } finally {
              isFetchingSecPrev = false;
          }
      }`;

code = code.replace(loadTarget, loadReplace);
fs.writeFileSync('index.html', code);
console.log("Success fix obs sec");
