const fs = require('fs');
let code = fs.readFileSync('index.html', 'utf8');

const t = `           loadedChaptersSec.clear();
           loadedChaptersSec.add(chapter);
           
           initSecScrollObserver();
           
           // Scroll topo para resetar a posição
           mobileFeed2.scrollTop = 0;`;

const r = `           loadedChaptersSec.clear();
           loadedChaptersSec.add(chapter);
           
           setTimeout(() => {
               initSecScrollObserver();
               mobileFeed2.scrollTop = 0;
           }, 50);`;

code = code.replace(t, r);
fs.writeFileSync('index.html', code);
