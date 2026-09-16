const fs = require('fs');
let code = fs.readFileSync('index.html', 'utf8');

const target = `          let html = '<div class="notes-chapter-wrapper">';
          Object.keys(verses).forEach(vNum => {
            const vText = verses[vNum];
            const vKey = \\\`\\\${book}_\\\${chapter}_\\\${vNum}\\\`;`;

const replace = `          let html = '<div class="notes-chapter-wrapper">';
          verses.forEach((vText, index) => {
            const vNum = index + 1;
            const vKey = \\\`\\\${book}_\\\${chapter}_\\\${vNum}\\\`;`;

code = code.replace(target, replace);
fs.writeFileSync('index.html', code);
console.log("Success fix secondary verses loop");
