const fs = require('fs');
let code = fs.readFileSync('index.html', 'utf8');

const t = `                      if (entry.target.id === 'notes-sentinel-bottom-2') {
                         loadSecNextChapterScroll();
                      } else if (entry.target.id === 'notes-sentinel-top-2') {
                         loadSecPrevChapterScroll();
                      }`;
const r = `                      if (entry.target.id === 'notes-sentinel-bottom-2') {
                         console.log("SEC BOTTOM INTERSECT");
                         loadSecNextChapterScroll();
                      } else if (entry.target.id === 'notes-sentinel-top-2') {
                         console.log("SEC TOP INTERSECT");
                         loadSecPrevChapterScroll();
                      }`;
code = code.replace(t, r);
fs.writeFileSync('index.html', code);
