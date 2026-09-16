const fs = require('fs');
let code = fs.readFileSync('index.html', 'utf8');

code = code.replace(/mobileFeed2\.appendChild\(wrap\);\s*const bottomSent = document\.createElement/g, 
`mobileFeed2.appendChild(wrap);
           if (secChapterObserver) secChapterObserver.observe(wrap);
           
           const bottomSent = document.createElement`);

code = code.replace(/mobileFeed2\.insertBefore\(wrap, bottomSentinel\);\s*\}\s*else\s*\{\s*mobileFeed2\.appendChild\(wrap\);\s*\}/g,
`mobileFeed2.insertBefore(wrap, bottomSentinel);
              } else {
                  mobileFeed2.appendChild(wrap);
              }
              if (secChapterObserver) secChapterObserver.observe(wrap);`);
              
code = code.replace(/mobileFeed2\.insertBefore\(wrap, topSentinel\.nextSibling\);\s*\}\s*else\s*\{\s*mobileFeed2\.prepend\(wrap\);\s*\}/g,
`mobileFeed2.insertBefore(wrap, topSentinel.nextSibling);
              } else {
                  mobileFeed2.prepend(wrap);
              }
              if (secChapterObserver) secChapterObserver.observe(wrap);`);

fs.writeFileSync('index.html', code);
console.log("Success add observes");
