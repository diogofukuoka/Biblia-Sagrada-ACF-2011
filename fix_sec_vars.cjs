const fs = require('fs');
let code = fs.readFileSync('index.html', 'utf8');

const t = `      // Funções auxiliares para o painel secundário
      async function buildSecChapterBlock(book, chapter, updateSelect = false) {`;

const r = `      // Variáveis para a rolagem infinita do painel secundário
      let secChapterObserver = null;
      let notesScrollObserverSec = null;
      let loadedChaptersSec = new Set();
      let isFetchingSecNext = false;
      let isFetchingSecPrev = false;

      // Funções auxiliares para o painel secundário
      async function buildSecChapterBlock(book, chapter, updateSelect = false) {`;

code = code.replace(t, r);
fs.writeFileSync('index.html', code);
console.log("Fixed secondary vars");
