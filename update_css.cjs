const fs = require('fs');
let code = fs.readFileSync('index.html', 'utf8');

const t = `    /* Responsividade */
    @media (max-width: 768px) {`;

const r = `    body.is-split-notes-mode #header-janela-1 {
      display: flex !important;
    }

    /* Responsividade */
    @media (max-width: 768px) {`;

code = code.replace(t, r);
fs.writeFileSync('index.html', code);
console.log("Updated CSS");
