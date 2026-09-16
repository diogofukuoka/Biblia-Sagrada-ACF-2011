const fs = require('fs');
let code = fs.readFileSync('index.html', 'utf8');

// Fix notesScrollObserver
const obs1Target = `             window.notesScrollObserver = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                   if (entry.isIntersecting) {
                      if (entry.target.id === 'notes-sentinel-bottom') {
                         loadNextChapterScroll();
                      } else if (entry.target.id === 'notes-sentinel-top') {
                         loadPrevChapterScroll();
                      }
                   }
                });
             }, { root: null, rootMargin: "200px", threshold: 0 });`;

const obs1Replace = `             window.notesScrollObserver = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                   if (entry.isIntersecting) {
                      if (entry.target.id === 'notes-sentinel-bottom') {
                         loadNextChapterScroll();
                      } else if (entry.target.id === 'notes-sentinel-top') {
                         loadPrevChapterScroll();
                      }
                   }
                });
             }, { root: document.getElementById('mobile-notes-feed'), rootMargin: "200px", threshold: 0 });`;

code = code.replace(obs1Target, obs1Replace);

// Fix notesScrollObserverSec
const obs2Target = `             notesScrollObserverSec = new IntersectionObserver((entries) => {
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

const obs2Replace = `             notesScrollObserverSec = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                   if (entry.isIntersecting) {
                      if (entry.target.id === 'notes-sentinel-bottom-2') {
                         loadSecNextChapterScroll();
                      } else if (entry.target.id === 'notes-sentinel-top-2') {
                         loadSecPrevChapterScroll();
                      }
                   }
                });
             }, { root: document.getElementById('mobile-notes-feed-secondary'), rootMargin: "200px", threshold: 0 });`;

code = code.replace(obs2Target, obs2Replace);

fs.writeFileSync('index.html', code);
console.log("Success fix roots");
