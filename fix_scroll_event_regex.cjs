const fs = require('fs');
let code = fs.readFileSync('index.html', 'utf8');

const regex = /function initSecScrollObserver\(\) \{[\s\S]*?if \(bs\) notesScrollObserverSec\.observe\(bs\);\n          \}\n      \}/;
const replacement = `function initSecScrollObserver() {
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

if (regex.test(code)) {
    code = code.replace(regex, replacement);
    fs.writeFileSync('index.html', code);
    console.log("Success replacement");
} else {
    console.log("Failed to match regex");
}
