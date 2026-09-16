const fs = require('fs');
let code = fs.readFileSync('index.html', 'utf8');

const t = `    body.is-split-notes-mode #notes-secondary-panel {
      display: flex !important;
    }`;

const r = `    body.is-split-notes-mode #notes-secondary-panel {
      display: flex !important;
    }
    
    body.is-split-notes-mode #header-janela-1 {
      display: flex !important;
    }`;

code = code.replace(t, r);
fs.writeFileSync('index.html', code);
console.log("Fixed CSS");
